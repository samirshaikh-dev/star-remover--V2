// ==== Reads and writes the video in the browser (Mediabunny + the browser's own video parts) ====
const isAbortError = e => !!e && (e.name === "AbortError" || e.message === "aborted");
const throwAborted = signal => { if (signal && signal.aborted) { const e = new Error("aborted"); e.name = "AbortError"; throw e; } };
const LUMA_MATRIX = {
  bt709: [0.2126, 0.7152, 0.0722],
  bt470bg: [0.299, 0.587, 0.114],
  smpte170m: [0.299, 0.587, 0.114],
  "bt2020-ncl": [0.2627, 0.678, 0.0593],
};
// A frame for the engine: { x0, y0, w, h, Y, U, V }, tight planes, U and V at half size
async function readFrame(f){
  const r = f.visibleRect, w = even(r.width), h = even(r.height), opt = { rect: { x: r.x, y: r.y, width: w, height: h } }; let fmt = f.format; if (fmt !== "I420" && fmt !== "NV12") { fmt = "RGBA"; opt.format = "RGBA"; }
  const b = new Uint8Array(f.allocationSize(opt)), L = await f.copyTo(b, opt), n = w * h, buf = new Uint8Array(n * 1.5), F = { x0: 0, y0: 0, w, h, buf, Y: buf.subarray(0, n), U: buf.subarray(n, n * 1.25), V: buf.subarray(n * 1.25) }, W = w / 2, H = h / 2;
  const cs = f.colorSpace && f.colorSpace.toJSON ? f.colorSpace.toJSON() : {};
  const isHDR = cs.transfer === "pq" || cs.transfer === "hlg";
  if (fmt === "RGBA") { // rare kinds of video (10-bit, transparent): respect source colorspace when present
    const matrix = LUMA_MATRIX[cs.matrix] ? cs.matrix : "bt709";
    const [kr, kg, kb] = LUMA_MATRIX[matrix];
    const full = cs.fullRange === true;
    const yScale = full ? 1 : 219 / 255, yOff = full ? 0.5 : 16.5;
    const cScale = full ? 1 : 224 / 255;
    const ur = -0.5 * kr / (1 - kb) * cScale, ug = -0.5 * kg / (1 - kb) * cScale, ub = 0.5 * cScale;
    const vr = 0.5 * cScale, vg = -0.5 * kg / (1 - kr) * cScale, vb = -0.5 * kb / (1 - kr) * cScale;
    const { offset: o, stride: st } = L[0];
    for (let y = 0; y < h; y++) for (let x = 0, q = o + y * st, yi = y * w; x < w; x++, q += 4, yi++) F.Y[yi] = yOff + yScale * (kr * b[q] + kg * b[q + 1] + kb * b[q + 2]);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let R = 0, G = 0, B = 0;
      const base = o + 2 * y * st + 8 * x;
      for (const q of [0, 4, st, st + 4]) { const i = base + q; R += b[i]; G += b[i + 1]; B += b[i + 2]; }
      R *= 0.25; G *= 0.25; B *= 0.25;
      const idx = y * W + x;
      F.U[idx] = 128.5 + ur * R + ug * G + ub * B;
      F.V[idx] = 128.5 + vr * R + vg * G + vb * B;
    }
    F.color = { primaries: cs.primaries || "bt709", transfer: cs.transfer || "bt709", matrix, fullRange: full };
    F.white = full ? (STAR_WHITE - 16) * 255 / 219 : STAR_WHITE;
    F.isHDR = isHDR;
    return F;
  }
  for (let y = 0; y < h; y++) F.Y.set(b.subarray(L[0].offset + y * L[0].stride, L[0].offset + y * L[0].stride + w), y * w);
  if (fmt === "I420") for (const [A, p] of [[F.U, L[1]], [F.V, L[2]]]) for (let y = 0; y < H; y++) A.set(b.subarray(p.offset + y * p.stride, p.offset + y * p.stride + W), y * W);
  else {
    const uArr = F.U, vArr = F.V, off = L[1].offset, stride = L[1].stride;
    for (let y = 0; y < H; y++) { let q = off + y * stride, i = y * W; for (let x = 0; x < W; x++, q += 2, i++) { uArr[i] = b[q]; vArr[i] = b[q + 1]; } }
  }
  F.color = cs; F.white = cs.fullRange ? (STAR_WHITE - 16) * 255 / 219 : STAR_WHITE; F.isHDR = isHDR; return F;
}
const asFrame = (F, time, dur) => new VideoFrame(F.buf, { format: "I420", codedWidth: F.w, codedHeight: F.h, timestamp: time, duration: dur || undefined, colorSpace: F.color });
const copyFrame = F => { const buf = F.buf.slice(), n = F.w * F.h; return { ...F, buf, Y: buf.subarray(0, n), U: buf.subarray(n, n * 1.25), V: buf.subarray(n * 1.25) }; };

async function openVideo(file){
  const input = new MB.Input({ source: new MB.BlobSource(file), formats: [MB.MP4, MB.QTFF, MB.WEBM] }), v = await input.getPrimaryVideoTrack(), a = await input.getPrimaryAudioTrack();
  if (!v) throw new Error("novideo"); if (!(await v.canDecode())) throw new Error("codec");
  const st = await v.computePacketStats(), sink = new MB.VideoSampleSink(v), V = { input, v, a, n: Math.max(1, st.packetCount || 1), fps: clamp(st.averagePacketRate || 24, 5, 120), rate: Number.isFinite(st.averageBitrate) ? st.averageBitrate : 0, times: [], durs: [], kept: null, lru: null, lruCap: 0, timings: {}, job: jobs(), idle };
  let F0 = null; for await (const s of sink.samples()) { const f = s.toVideoFrame(); F0 = await readFrame(f); f.close(); s.close(); break; } if (!F0) throw new Error("codec");
  V.w = F0.w; V.h = F0.h; V.white = F0.white; V.first = F0;
  // Keep short videos fully in memory; keep a bounded LRU cache for longer/higher-res videos so slice reads avoid redundant decodes.
  const memBudget = Math.min(500, (navigator.deviceMemory || 4) * 64) * 1e6;
  if (F0.buf.length * V.n < memBudget) V.kept = [];
  else {
    V.lru = new Map();
    V.lruCap = Math.max(12, Math.min(96, Math.floor(Math.min(128e6, memBudget * 0.35) / Math.max(1, F0.buf.length))));
  }
  const lruGet = i => { if (!V.lru) return null; const F = V.lru.get(i); if (F) { V.lru.delete(i); V.lru.set(i, F); } return F || null; };
  const lruPut = (i, F) => { if (!V.lru) return; if (V.lru.has(i)) V.lru.delete(i); V.lru.set(i, F); while (V.lru.size > V.lruCap) V.lru.delete(V.lru.keys().next().value); };
  V.each = async (from, to, fn, signal) => {
    throwAborted(signal);
    if (V.done && V.kept) { for (let i = Math.max(0, from); i < Math.min(to, V.n); i++) { throwAborted(signal); await fn(V.kept[i], i); } return; }
    from = Math.max(0, from); if (V.done && from >= V.n) return;
    const end = V.done ? Math.min(to, V.n) : to;
    // Fast path: serve entire slice from LRU when all requested frames are cached.
    if (V.lru && V.done && end - from <= V.lruCap && end > from) {
      let allHit = true;
      for (let i = from; i < end; i++) if (!V.lru.has(i)) { allHit = false; break; }
      if (allHit) { for (let i = from; i < end; i++) { throwAborted(signal); await fn(lruGet(i), i); } return; }
    }
    let i = from;
    const startTs = from > 0 && V.times[from] != null ? V.times[from] : undefined;
    for await (const s of startTs !== undefined ? sink.samples(startTs) : sink.samples()) {
      if (signal && signal.aborted) { s.close(); throwAborted(signal); }
      if (i >= to) { s.close(); break; }
      const f = s.toVideoFrame();
      try {
        const F = await readFrame(f);
        if (F.w === V.w && F.h === V.h) {
          if (!V.done) { V.times[i] = s.timestamp; V.durs[i] = s.duration; if (V.kept) V.kept[i] = F; }
          lruPut(i, F);
          await fn(F, i++);
        }
      } finally { f.close(); s.close(); }
    }
    if (!V.done && from === 0 && to >= 1e9) { V.n = Math.max(1, i); V.done = true; }
  };
  return V;
}

// ---- Several helpers, so the page stays smooth and the work is quicker ----
let pool = null, waiting = [], busy = 0, freed = [];
function extractTransfers(args){
  const seen = new Set(), transfers = [];
  for (const arg of args) {
    if (arg && typeof arg === "object" && Array.isArray(arg._transfer)) {
      for (const buf of arg._transfer) if (buf instanceof ArrayBuffer && !seen.has(buf)) { seen.add(buf); transfers.push(buf); }
      delete arg._transfer;
    }
  }
  return transfers;
}
function jobs(){
  if (!pool) { pool = []; try { const n = clamp((navigator.hardwareConcurrency || 4) - 1, 1, 6); for (let i = 0; i < n; i++) { const w = new Worker("engine.js"); w.free = true; w.onmessage = e => { const j = w.now; w.now = null; w.free = true; busy--; e.data[2] ? j.no(new Error(e.data[2])) : j.ok(e.data[1]); next(); }; w.onerror = e => { e.preventDefault(); const j = w.now; w.now = null; const idx = pool.indexOf(w); if (idx !== -1) pool.splice(idx, 1); busy--; if (j) here(j); next(); }; pool.push(w); } } catch { pool = []; } }
  return (name, ...a) => new Promise((ok, no) => { waiting.push({ name, a, ok, no }); busy++; next(); });
}
function here(j){ try { j.ok(JOBS[j.name](...j.a)); } catch (e) { j.no(e); } }
function next(){
  while (waiting.length) {
    if (!pool.length) { busy--; here(waiting.shift()); continue; }
    const w = pool.find(w => w.free); if (!w) break;
    const j = waiting.shift(); w.free = false; w.now = j;
    const transfers = extractTransfers(j.a);
    w.postMessage([1, j.name, j.a], transfers);
  }
  if (waiting.length < 3) freed.splice(0).forEach(f => f());
}
const idle = () => waiting.length < 3 ? null : new Promise(r => freed.push(r)); // never more in the queue than needed

// ---- Writes the new video. The sound is copied as it is ----
async function writeClean(V, plan, showAt, onShow, tick, signal){
  const t0 = performance.now();
  const { w, h } = V;
  const rawRate = Number.isFinite(V.rate) && V.rate > 0 ? V.rate : 0;
  const bitrate = Math.round(Math.min(45e6, Math.max(rawRate * 1.35, w * h * V.fps * 0.22, 1.5e6)));
  let codec = null, hwPref = "no-preference";
  for (const c of ["avc", "hevc", "vp9", "av1"]) {
    if (await MB.canEncodeVideo(c, { width: w, height: h, bitrate, hardwareAcceleration: "prefer-hardware" })) { codec = c; hwPref = "prefer-hardware"; break; }
    if (await MB.canEncodeVideo(c, { width: w, height: h, bitrate })) { codec = c; hwPref = "no-preference"; break; }
  }
  if (!codec) throw new Error("enc");
  throwAborted(signal);
  const target = new MB.BufferTarget(), format = new MB.Mp4OutputFormat({ fastStart: "in-memory" }), out = new MB.Output({ format, target }), src = new MB.VideoSampleSource({ codec, bitrate, hardwareAcceleration: hwPref, keyFrameInterval: 2, latencyMode: "quality" });
  out.addVideoTrack(src, { rotation: await turnOf(V.v) });
  const ac = V.a ? await codecOf(V.a) : null; let au = null;
  if (ac && format.getSupportedAudioCodecs().includes(ac)) { au = new MB.EncodedAudioPacketSource(ac); out.addAudioTrack(au); }
  await out.start();
  const sound = (async () => { if (!au) return; const meta = { decoderConfig: await V.a.getDecoderConfig() }; for await (const p of new MB.EncodedPacketSink(V.a).packets()) { if (signal && signal.aborted) break; if (p.timestamp >= 0) await au.add(p, meta); } au.close(); })();
  try {
    await V.each(0, 1e9, async (F, i) => {
      throwAborted(signal);
      const time = Math.round((V.times[i] || 0) * 1e6), dur = Math.round((V.durs[i] || 0) * 1e6), has = plan.stamps.some(t => t.on[i]) || plan.fix.has(i); let G = F;
      if (i === showAt) { const f = asFrame(F, time, dur); onShow(f, true); f.close(); } if (has) { G = copyFrame(F); cleanFrame(G, i, plan, V.white); }
      const g = asFrame(G, time, dur); if (i === showAt) onShow(g, false); const s = new MB.VideoSample(g); await src.add(s); s.close(); g.close(); tick(clamp((i + 1) / Math.max(1, V.n), 0, 1));
    }, signal);
    src.close(); await sound; await out.finalize();
  } catch (err) {
    await out.cancel().catch(() => {});
    throw err;
  }
  V.timings.encodeMs = Math.round(performance.now() - t0);
  V.timings.totalMs = (V.timings.planMs || 0) + V.timings.encodeMs;
  return { blob: new Blob([target.buffer], { type: "video/mp4" }), soundLost: !!V.a && !au, sound: !!au, codec, bitrate, hwPref };
}
const codecOf = t => t.getCodec ? t.getCodec() : t.codec, turnOf = t => t.getRotation ? t.getRotation() : t.rotation;

const $ = id => document.getElementById(id), list = $("list"), queue = $("queue"), videoCount = $("video-count"), clearDone = $("clear-done"), workflow = $("workflow"), uploadError = $("upload-error"), items = [];
const scrollBehavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
const demoPreview = $("demo-preview"), demoRange = $("demo-range");
demoRange.addEventListener("input", () => {
  demoPreview.style.setProperty("--split", demoRange.value + "%");
  demoRange.setAttribute("aria-valuetext", `Before ${demoRange.value} percent, after ${100 - Number(demoRange.value)} percent`);
});
if (/Instagram|FBAN|FBAV|FB_IAB/i.test(navigator.userAgent)) $("inapp").hidden = false;
const canWork = "VideoDecoder" in window && "VideoEncoder" in window;
if (!canWork) $("old").hidden = false;

$("file").addEventListener("change", e => { const f = [...e.target.files]; e.target.value = ""; addAll(f); });
const drop = $("drop");
let dragDepth = 0;
document.addEventListener("dragenter", e => { e.preventDefault(); dragDepth++; drop.classList.add("over"); });
document.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("over"); });
document.addEventListener("dragleave", e => { e.preventDefault(); dragDepth = Math.max(0, dragDepth - 1); if (dragDepth === 0) drop.classList.remove("over"); });
document.addEventListener("drop", e => { e.preventDefault(); dragDepth = 0; drop.classList.remove("over"); addAll([...e.dataTransfer.files]); });

let line = Promise.resolve(); // one video after the other
function addAll(files){
  let n = 0, invalid = 0;
  for (const f of files) {
    if (f.type.startsWith("video/") || /\.(mp4|mov|m4v|webm)$/i.test(f.name)) {
      const it = addCard(f), first = n++ === 0;
      line = line.then(() => it.cancelled ? undefined : work(it, null, first));
      if (first) it.li.scrollIntoView({ block: "center", behavior: scrollBehavior });
    } else invalid++;
  }
  if (invalid) {
    uploadError.textContent = invalid === 1
      ? "Unsupported file. Choose an MP4, MOV, M4V, or WEBM video."
      : `${invalid} unsupported files. Choose MP4, MOV, M4V, or WEBM videos.`;
    uploadError.hidden = false;
  } else if (n) uploadError.hidden = true;
}
function addCard(file){
  const li = document.createElement("li");
  li.innerHTML = `<div class="stage" hidden><canvas aria-hidden="true"></canvas><video class="after" playsinline muted loop hidden></video><video class="before" playsinline muted loop preload="metadata" hidden></video><span class="tag" hidden></span></div>
    <div class="meta"><div class="card-top"><div class="file-heading"><span class="file-mark" aria-hidden="true"></span><canvas class="thumbnail" width="108" height="84" aria-hidden="true" hidden></canvas><div class="file-copy"><h3 class="name"></h3><div class="file-hint">MP4 output</div></div></div><button type="button" class="cancel">Cancel</button></div>
    <div class="progress-wrap"><div class="track" role="progressbar" aria-label="Video processing progress" aria-valuemin="0" aria-valuemax="100"><i></i></div><span class="eta">In queue</span></div>
    <p class="result-summary" hidden></p>
    <p class="status" role="status" aria-live="polite">Waiting…</p>
    <div class="seg" role="group" aria-label="Preview" hidden><button type="button" data-view="before" aria-pressed="false">Before</button><button type="button" data-view="after" aria-pressed="true">After</button></div>
    <div class="actions" hidden><button type="button" class="primary save">Download MP4</button><button type="button" class="ghost again">Play again</button><button type="button" class="ghost sound" hidden>Sound on</button></div>
    <div class="retry-row" hidden><button type="button" class="ghost deep-scan">Try deep scan</button></div>
    <button type="button" class="remove" hidden>Remove</button></div>`;
  li.querySelector(".name").textContent = file.name;
  li.querySelector(".file-mark").textContent = (file.name.split(".").pop() || "VID").slice(0, 4).toUpperCase();
  list.appendChild(li); queue.hidden = false;
  const total = items.length + 1; videoCount.textContent = total + (total === 1 ? " video" : " videos");
  const it = { file, li, name: file.name.replace(/\.[^.]+$/, "") + "-no-star.mp4", q: c => li.querySelector(c), abort: new AbortController() };
  it.url = URL.createObjectURL(file);
  const thumbVideo = it.q(".before");
  thumbVideo.src = it.url;
  thumbVideo.addEventListener("loadeddata", () => {
    const canvas = it.q(".thumbnail"), context = canvas.getContext("2d");
    if (!it.cancelled && context && thumbVideo.videoWidth && thumbVideo.videoHeight) {
      context.drawImage(thumbVideo, 0, 0, canvas.width, canvas.height);
      canvas.hidden = false; it.q(".file-mark").hidden = true;
    }
  }, { once: true });
  items.push(it); wire(it); updateWorkflow(); return it;
}
function say(it, text, cls){
  const e = it.q(".status"); e.textContent = text; e.className = "status " + (cls || "");
}
function bar(it, p){
  const track = it.q(".track"), value = p == null ? null : clamp(Math.round(p * 100), 0, 100);
  track.hidden = value == null;
  if (value == null) track.removeAttribute("aria-valuenow"); else track.setAttribute("aria-valuenow", value);
  it.q(".track i").style.width = (value || 0) + "%";
  const eta = it.q(".eta");
  if (value == null) eta.textContent = it.done ? "Ready to download" : it.error ? "Needs attention" : "In queue";
  else if (!value || !it.startedAt || performance.now() - it.startedAt < 1200) eta.textContent = `${value}% · Estimating…`;
  else {
    const seconds = Math.max(1, Math.ceil((performance.now() - it.startedAt) / 1000 * (100 - value) / value));
    eta.textContent = seconds < 60 ? `${value}% · About ${seconds}s left` : `${value}% · About ${Math.ceil(seconds / 60)}m left`;
  }
}
function setCompare(it, value){
  const normalized = Math.max(0, Math.min(100, Number(value)));
  it.q(".stage").style.setProperty("--compare-split", normalized + "%");
}
function updateWorkflow(){
  const step = items.some(it => it.busy || !it.cancelled && !it.finished) ? 2 : items.some(it => it.done) ? 3 : 1;
  for (const el of workflow.querySelectorAll(".workflow-step")) {
    const index = Number(el.dataset.step);
    el.classList.toggle("done", index < step);
    if (index === step) el.setAttribute("aria-current", "step");
    else el.removeAttribute("aria-current");
  }
  clearDone.hidden = !items.some(it => it.finished && !it.busy);
}
function removeItem(it){
  cancelAnimationFrame(it.raf);
  it.cancelled = true;
  if (it.abort) it.abort.abort();
  if (it.V) { it.V.kept = null; if (it.V.lru) it.V.lru.clear(); it.V = null; }
  if (it.url) URL.revokeObjectURL(it.url);
  const afterSrc = it.q(".after").src;
  if (afterSrc && afterSrc.startsWith("blob:")) URL.revokeObjectURL(afterSrc);
  const focusTarget = it.li.nextElementSibling?.querySelector(".remove, .cancel") || it.li.previousElementSibling?.querySelector(".remove, .cancel") || $("file");
  it.li.remove();
  const idx = items.indexOf(it);
  if (idx !== -1) items.splice(idx, 1);
  const total = items.length;
  videoCount.textContent = total + (total === 1 ? " video" : " videos");
  queue.hidden = total === 0;
  updateWorkflow();
  return focusTarget;
}
clearDone.addEventListener("click", () => {
  for (const it of [...items]) if (it.finished && !it.busy) removeItem(it);
  $("file").focus();
});
const copyOf = (src, w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(src, 0, 0, w, h); return c; };

const count = P => P.stamps.length + P.stars.filter((T, n) => !T.seed.dir && !(T.tr.size === 0 && P.stars.some((o, m) => m !== n && [...T.all].some(([i, p]) => { const q = o.all.get(i); return q && Math.hypot(q.cx - p.cx, q.cy - p.cy) < 30 * q.k + 12; })))).length; // pieces of one star count once
async function work(it, hint, play, opts){
  const signal = it.abort ? it.abort.signal : undefined;
  const deepScan = !!(opts && opts.deepScan);
  it.busy = true; it.finished = false; it.startedAt = performance.now(); it.pick = false;
  it.li.setAttribute("aria-busy", "true");
  it.li.classList.remove("is-done");
  it.q(".card-top").hidden = false; it.q(".status").hidden = false; it.q(".result-summary").hidden = true;
  it.q(".seg").hidden = true; it.q(".remove").hidden = true; it.q(".retry-row").hidden = true;
  it.q(".cancel").textContent = "Cancel";
  it.q(".cancel").hidden = false;
  it.q(".stage").classList.remove("pick"); bar(it, 0); updateWorkflow();
  try {
    if (!canWork) throw new Error("enc");
    say(it, deepScan ? "Deep scanning every frame for stars…" : hint ? "Looking at that place…" : "Looking for every star…"); let last = 0;
    const V = it.V || (it.V = await openVideo(it.file)), breathe = () => performance.now() - last > 40 ? new Promise(r => setTimeout(() => { last = performance.now(); r(); })) : null;
    throwAborted(signal);
    if (!it.w) { it.w = V.w; it.h = V.h; const v = it.q(".before"); if (!v.src) v.src = it.url;
      const st = it.q(".stage"); st.hidden = false; st.style.aspectRatio = it.w + "/" + it.h; st.style.width = `min(100%, calc(64vh * ${(it.w / it.h).toFixed(4)}))`; it.q(".file-hint").textContent = `${it.w} × ${it.h} · MP4 output`; const f = asFrame(V.first, 0, 0); it.A = it.B = copyOf(f, it.w, it.h);
      const tc = it.q(".thumbnail"), tx = tc.getContext("2d"); if (tx && tc.hidden) { tx.drawImage(f, 0, 0, tc.width, tc.height); tc.hidden = false; it.q(".file-mark").hidden = true; }
      f.close(); fit(it); draw(it, full(it), true); if (play) it.li.scrollIntoView({ block: "center", behavior: scrollBehavior }); }
    if (hint) { cancelAnimationFrame(it.raf); it.raf = 0; it.q(".after").pause(); it.q(".before").pause(); }
    const was = V.plan ? count(V.plan) : 0, P = await makePlan(V, p => { bar(it, p * 0.6); return breathe(); }, hint, { deepScan, signal }), n = count(P); it.plan = P;
    if (!n || (hint && n === was)) { bar(it, null);
      if (n) { say(it, "No star found at that spot. Pause on the visible star and tap its center to check again.", "warn"); it.q(".eta").textContent = "Ready to download"; it.q(".cancel").hidden = true; it.busy = false; it.finished = true; playBoth(it); updateWorkflow(); return; }
      it.B = it.A; videos(it, false); fit(it); draw(it, full(it), true); it.pick = true; it.q(".stage").classList.add("pick"); tag(it, "Tap the star");
      it.q(".retry-row").hidden = deepScan;
      say(it, deepScan ? "Deep scan found no visible Gemini star. Tap directly on the center of a star if one remains." : hint ? "No visible star found there. Tap directly on the center of the star and try again." : "No visible Gemini star found. Tap its center in the preview, or try deep scan.", "warn"); it.q(".eta").textContent = "No changes"; it.q(".cancel").textContent = "Remove"; it.q(".cancel").hidden = false; it.busy = false; it.finished = true; updateWorkflow(); return;
    }
    // which moment to show: the frame with the most stars, and the biggest of them
    const at = i => [...P.stamps.filter(t => t.on[i]).map(t => ({ cx: t.cx, cy: t.cy, k: t.k, s: t.mult * 0.3 })), ...P.stars.map(T => T.tr.get(i) || T.dots.get(i)).filter(p => p && p.cx < it.w && p.cy < it.h)]; let best = -1; it.showAt = 0;
    for (let i = 0; i < V.n; i++) { const v = at(i).reduce((a, p) => a + (p.s > 0.12 ? 1 + p.s * p.k : 0), 0); if (v > best + 0.05) { best = v; it.showAt = i; } }
    it.views = at(it.showAt).filter(p => p.s > 0.12 || !p.s).map(p => ({ x: p.cx, y: p.cy, size: 48 * p.k })); if (!it.views.length) it.views = [{ x: it.w / 2, y: it.h / 2, size: 48 }];
    const xs = it.views.flatMap(v => [v.x - v.size, v.x + v.size]), ys = it.views.flatMap(v => [v.y - v.size, v.y + v.size]), x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys); it.view = { x: (x1 + x2) / 2, y: (y1 + y2) / 2, size: Math.max(x2 - x1, y2 - y1) * 1.7 };
    say(it, `Taking off ${n === 1 ? "the star" : n + " stars"}… keep this page open.`);
    it.out = await writeClean(V, P, it.showAt, (f, before) => { it[before ? "A" : "B"] = copyOf(f, it.w, it.h); if (before) { fit(it); videos(it, false); draw(it, full(it), true); tag(it, "Before"); } }, p => bar(it, 0.6 + p * 0.4), signal);
    it.timings = V.timings;
    try { if (localStorage.getItem("starRemoverDebug") === "1" || location.search.includes("debug=1")) console.debug("[StarRemover timings]", it.file.name, it.timings, { codec: it.out.codec, hwPref: it.out.hwPref, bitrate: it.out.bitrate }); } catch {}
    bar(it, null); it.q(".actions").hidden = false; it.q(".sound").hidden = !it.out.sound; it.good = n === 1 ? "1 star removed" : n + " stars removed";
    it.q(".card-top").hidden = true; it.q(".cancel").hidden = true; it.q(".retry-row").hidden = true;
    const summary = it.q(".result-summary");
    summary.textContent = `${it.good} · ${it.out.sound ? "Sound kept" : it.out.soundLost ? "Sound unavailable" : "No sound"}`;
    summary.hidden = false;
    if (it.out.soundLost) say(it, "This video's sound could not be copied.", "warn");
    else { say(it, ""); it.q(".status").hidden = true; }
    const v = it.q(".after"); if (v.src) URL.revokeObjectURL(v.src); v.src = URL.createObjectURL(it.out.blob); it.done = true; it.finished = true; it.li.classList.add("is-done"); it.q(".eta").textContent = "Ready to download"; setCompare(it, 0);
    it.q(".seg").hidden = false; it.q(".remove").hidden = false;
    it.q('.seg button[data-view="before"]').setAttribute("aria-pressed", "false");
    it.q('.seg button[data-view="after"]').setAttribute("aria-pressed", "true");
    if (play) boom(it); else { draw(it, full(it), false); tag(it, it.good, true); playBoth(it); }
  } catch (e) {
    if (isAbortError(e) || it.cancelled) { it.busy = false; return; }
    bar(it, null); it.error = e;
    say(it, it.w && e.message !== "enc" ? "Something went wrong while making the video. Reload this page and try again, or try a shorter video." : e.message === "enc" ? "This browser can't make videos. Open this page in Chrome on a computer." : e.message === "codec" ? "This browser can't open this kind of video. Try Chrome on a computer." : "This file could not be read as a video. Download it again and try once more.", "warn");
    it.q(".eta").textContent = "Needs attention"; it.q(".cancel").textContent = "Remove"; it.q(".cancel").hidden = false; it.finished = true;
  }
  it.busy = false;
  it.li.setAttribute("aria-busy", "false");
  updateWorkflow();
}

// ---- What you see: the frame, a zoom to the star, the burst, then the clean video plays ----
const easeIO = t => t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
const full = it => ({ x: 0, y: 0, w: it.w, h: it.h });
function near(it, cx, cy, size){ // a part of the frame in the frame's own shape, kept inside it
  const k = Math.min(1, size / Math.min(it.w, it.h)), vw = it.w * k, vh = it.h * k;
  return { x: Math.max(0, Math.min(it.w - vw, cx - vw / 2)), y: Math.max(0, Math.min(it.h - vh, cy - vh / 2)), w: vw, h: vh };
}
function fit(it){ // as many pixels as the screen shows
  const c = it.q(".stage canvas"), b = c.parentElement.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
  const W = Math.max(1, Math.round(b.width * d)), H = Math.max(1, Math.round(b.width * d * it.h / it.w)); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
}
function draw(it, v, before){
  const c = it.q(".stage canvas"), g = c.getContext("2d"), src = before ? it.A : it.B; if (!src) return;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(src, v.x, v.y, v.w, v.h, 0, 0, c.width, c.height); it.v = v;
}
function tag(it, text, good){ const t = it.q(".tag"); t.hidden = !text; t.textContent = text || ""; t.classList.toggle("good", !!good); }
function starPath(g, x, y, r){ // the Gemini star's shape
  const c = r * 0.25; g.beginPath(); g.moveTo(x, y - r);
  g.quadraticCurveTo(x + c, y - c, x + r, y); g.quadraticCurveTo(x + c, y + c, x, y + r);
  g.quadraticCurveTo(x - c, y + c, x - r, y); g.quadraticCurveTo(x - c, y - c, x, y - r); g.closePath();
}
function videos(it, on){ const a = it.q(".after"), b = it.q(".before"); a.hidden = !on; b.hidden = !on || !it.done; if (!on) { a.pause(); b.pause(); } }
function playBoth(it){ // the clean video, with the first one running under it for "before"
  const a = it.q(".after"), b = it.q(".before"); videos(it, true); a.currentTime = 0; b.currentTime = 0; a.play().catch(() => {}); b.play().catch(() => {});
}
function boom(it){
  cancelAnimationFrame(it.raf); it.raf = 0; videos(it, false);
  const A = full(it), st = it.view, B = near(it, st.x, st.y, st.size), done = () => { it.raf = 0; tag(it, it.good, true); playBoth(it); };
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) { draw(it, A, false); done(); return; }
  fit(it); draw(it, A, true); tag(it, "Before");
  const zoomed = 1400, burst = 2100, burstEnd = 2800, back = 3700, end = 4500, t0 = performance.now();
  const sparks = Array.from({ length: 18 }, (_, i) => ({ a: i / 18 * Math.PI * 2 + (i % 3) * 0.09, d: 0.75 + (i * 7 % 5) * 0.13, r: 0.15 + (i * 5 % 4) * 0.05 })); let gone = false;
  const frame = now => {
    const t = Math.max(0, now - t0), g = it.q(".stage canvas").getContext("2d");
    const m = t < 600 ? 0 : t < zoomed ? easeIO((t - 600) / (zoomed - 600)) : t < back ? 1 : 1 - easeIO(Math.min(1, (t - back) / (end - back)));
    const vw = A.w * (B.w / A.w) ** m, q = A.w === B.w ? 0 : (A.w - vw) / (A.w - B.w); // zooms at an even speed
    draw(it, { x: B.x * q, y: B.y * q, w: vw, h: vw * it.h / it.w }, t < burst);
    const k = g.canvas.width / vw; g.save(); g.strokeStyle = g.fillStyle = "#F2C94C";
    for (const s of it.views) { const X = (s.x - it.v.x) * k, Y = (s.y - it.v.y) * k, R = s.size / 2 * k;
      if (t >= zoomed && t < burst) { // the stars light up
        const u = (t - zoomed) / (burst - zoomed); g.globalAlpha = Math.min(1, u * 3); g.shadowColor = "#F2C94C"; g.shadowBlur = R * 0.7 * u;
        g.lineWidth = Math.max(2, R * 0.06); starPath(g, X, Y, R * (1.03 + 0.06 * Math.sin(u * Math.PI * 3))); g.stroke();
      } else if (t >= burst && t < burstEnd) { // and burst
        const u = (t - burst) / (burstEnd - burst), e = 1 - (1 - u) ** 3; g.globalAlpha = 1 - u;
        g.lineWidth = Math.max(1, R * 0.14 * (1 - u)); g.beginPath(); g.arc(X, Y, R * (0.5 + 1.3 * e), 0, 7); g.stroke();
        for (const s of sparks) { starPath(g, X + Math.cos(s.a) * R * s.d * 2 * e, Y + Math.sin(s.a) * R * s.d * 2 * e, R * s.r * (1 - u * 0.6)); g.fill(); }
      } }
    g.restore();
    if (t >= burst && !gone) { gone = true; tag(it, it.good, true); }
    if (t < end) it.raf = requestAnimationFrame(frame); else { draw(it, A, false); done(); }
  };
  it.raf = requestAnimationFrame(frame);
}

function wire(it){
  const st = it.q(".stage"), a = it.q(".after"), b = it.q(".before"); let held = false, timer = 0, downAt = 0, down = null;
  st.tabIndex = 0;
  st.setAttribute("role", "button");
  st.setAttribute("aria-label", "Video preview. Press Enter to check the center of the preview for a star.");
  const spot = e => { const rc = st.getBoundingClientRect(), v = it.done ? full(it) : it.v; return { cx: v.x + (e.clientX - rc.left) / rc.width * v.w, cy: v.y + (e.clientY - rc.top) / rc.height * v.h }; };
  const point = hint => { it.busy = true; it.q(".cancel").hidden = true; updateWorkflow(); line = line.then(() => it.cancelled ? undefined : work(it, hint, false)); };
  it.q(".cancel").addEventListener("click", () => {
    if (it.done) return;
    removeItem(it).focus();
  });
  it.q(".deep-scan").addEventListener("click", () => {
    if (it.busy || it.done || it.cancelled) return;
    it.q(".retry-row").hidden = true;
    line = line.then(() => it.cancelled ? undefined : work(it, null, true, { deepScan: true }));
  });
  it.q(".remove").addEventListener("click", () => {
    if (it.busy) return;
    removeItem(it).focus();
  });
  const segBtns = it.li.querySelectorAll(".seg button");
  segBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      if (!it.done || it.busy || it.raf) return;
      const showBefore = i === 0;
      segBtns.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      b.currentTime = a.currentTime;
      b.hidden = !showBefore;
      setCompare(it, showBefore ? 100 : 0);
      tag(it, showBefore ? "Before" : it.good, !showBefore);
    });
  });
  st.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    if (it.busy || it.raf) return;
    const v = it.done ? full(it) : it.v;
    if (!v) return;
    point({ cx: v.x + v.w / 2, cy: v.y + v.h / 2, i: 0 });
  });
  st.addEventListener("pointerdown", e => {
    if (it.busy || it.raf) return;
    if (it.pick) { point({ ...spot(e), i: 0 }); return; }
    if (it.done) { a.pause(); b.pause(); b.currentTime = a.currentTime; down = spot(e); downAt = performance.now(); timer = setTimeout(() => { held = true; b.hidden = false; setCompare(it, 100); tag(it, "Before"); }, 220); } // hold: before. a short tap: there is still a star here
  });
  const release = e => { if (!down) return; clearTimeout(timer); const p = down; down = null; if (held) { held = false; setCompare(it, 0); tag(it, it.good, true); a.play().catch(() => {}); b.play().catch(() => {}); } else if (e.type === "pointerup") { const T = it.V.times, now = a.currentTime + T[0]; let i = 0; while (i < T.length - 1 && T[i + 1] <= now + 0.001) i++; point({ ...p, i }); } else a.play().catch(() => {}); };
  ["pointerup", "pointerleave", "pointercancel"].forEach(t => st.addEventListener(t, release));
  st.addEventListener("contextmenu", e => e.preventDefault());
  it.q(".save").addEventListener("click", () => {
    const l = document.createElement("a"); l.href = URL.createObjectURL(it.out.blob); l.download = it.name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 60000);
    const saveBtn = it.q(".save");
    saveBtn.textContent = "Saved ✓";
    saveBtn.classList.add("saved");
    clearTimeout(it.savedTimer);
    it.savedTimer = setTimeout(() => { saveBtn.textContent = "Download MP4"; saveBtn.classList.remove("saved"); }, 2000);
  });
  it.q(".again").addEventListener("click", () => { it.li.scrollIntoView({ block: "center", behavior: scrollBehavior }); boom(it); });
  it.q(".sound").addEventListener("click", () => { a.muted = !a.muted; it.q(".sound").textContent = a.muted ? "Sound on" : "Sound off"; if (!a.muted) for (const o of items) if (o !== it) { o.q(".after").muted = true; o.q(".sound").textContent = "Sound on"; } });
  new ResizeObserver(() => { if (it.v && !it.raf) { fit(it); draw(it, it.v, !it.done); } }).observe(st);
}
window.addEventListener("beforeunload", e => { if (items.some(i => i.busy)) e.preventDefault(); });
