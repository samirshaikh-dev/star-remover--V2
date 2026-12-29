const STAR_B64 = "+fn5+fn5+fj5+vv5+/j2+Pn29vr1+fveAAD5+fj5+fn4+Pj5+fj5+Pf5+/j8+uGKOQAAAPj4+Pj4+Pj3+Pf3+Pn59/n5+ak8AAAAAAAA+Pj4+Pj4+Pf3+Pj3+vj5+5wcAAAAAAAAAAD5+Pj5+fj4+Pn7+Pz4+cwpAAAAAAAAAAAAAPr5+fn5+fn5+f34/PZwAAAAAAAAAAAAAAAA+vr6+vr6+vr8/vbeIwAAAAAAAAAAAAAAAAD6+fn5+/v5+vz8wxYAAAAAAAAAAAAAAAAAAPn5+vv7+fn4/58AAAAAAAAAAAAAAAAAAAAA+vn5+f3++v+dAAAAAAAAAAAAAAAAAAAAAAD7+vj6+Pj0xgAAAAAAAAAAAAAAAAAAAAAAAPr6+/z6+tsVAAAAAAAAAAAAAAAAAAAAAAAA+vr7+vz0JQAAAAAAAAAAAAAAAAAAAAAAAAD4+fn7/HMAAAAAAAAAAAAAAAAAAAAAAAAAAPj5+PnPAAAAAAAAAAAAAAAAAAAAAAAAAAAA+fr7+ysEAAAAAAAAAAAAAAAAAAAAAAAAAAD4+/mXAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPf7/B8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA9/quAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/T0DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPfmAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+o8AAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAD9PQQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAQDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==", STAR_TOP = 0.30895, STAR_WHITE = 233.77;
const SHARP_B64 = "t7e3t7e3t7e3t7e3t7e3t7e3t7e3tbS2tbi3sLC2u8jS2uW7Q0VGR0dJSUm3t7e3t7e3t7e3t7e3t7e3t7e3t7a1tLW0tLO2uMre2bWNdk9ERUZHSUlJSbe3t7e3t7e3t7e3t7e3t7e3t7e2trWzs7W1wc/nzYFALS05RUZGR0lJSUlJt7e3t7e3t7e3t7e3t7e3t7e3t7e3tLOztb3Tzn85MkFHS0pIR0dJSUlJSUm3t7e3t7e3t7e3t7e3t7e3uLe3uLi4ucHNw3AyP0dISEhISEhISUlJSUlJSbe3t7e3t7e3t7e3t7e3t7e3tri4uMrPyn0wMElIR0hISEhISElJSUlJSUlJt7e3t7e3t7e3t7e3t7e2uLe2ub7Gzpc7JEFJSklISElJSEhJSUlJSUlJSUm3t7e3t7e3t7e3t7e3tra5tba+yLhWID1JSElJSEhISUlJSUlJSUlJSUlJSbe3t7e3t7e3t7e3t7a1trazxs6MNzhCR0lISElJSUlJSUlJSUlJSUlJSUlJt7e3t7e3t7e3t7e2tbSzuNLHZig8REdISUlJSUlJSUlJSUlJSUlJSUlJSUm3t7e3t7e3t7e3tba2trjUt0YqSEhHSEhJSUlJSUlJSUlJSUlJSUlJSUlJSbe3t7e3t7e3t7W2tra3zagyNkJJSUhJSUlJSUlJSUlJSUlJSUlJSUlJSUlJt7e3t7e3t7e3t7i1utOXLj9ERkhISUlJSUlJSUlJSUlJSUlJSUlJSUlJSUm3t7e3t7e3trW1tbvVji8yRUZHSElJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSbe3t7e3t7a2s7a8yZcvM0hHRklJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJt7e3t7e2tra1ucunMjVDRUdJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUm3t7e3t7W2trLPtDU8QUVFSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSbe3t7a2trW4wMNSNkJFRklJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJt7e3tre1uL3UdSZFRkZGSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUm3t7a3tra7y5QlQUVHR0lJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSbe3t7e2tsi6MzhJR0dJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJubi3t7jBzl0wRUZHSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUm7uLe2vNCZJUJHSUZJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSbm3trbExkA4RkhHSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJubi2u9SHIEVGR0ZJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUm2t7jHyT43R0dHSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSba3vteHLEhISEdJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJt7fG2UBASkhISUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUm2ueiSO0hJSEhJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSbS/50JCSUlISUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJs9CpJkhISUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUm22GU2SEhJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJScLTQj1ISElJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJy70rRUhJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUnxnCtGSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSdJROElJSklJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJQURGSElJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlFRkdISUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUZHR0lJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJRkdJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlHSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSQ==", SHARP_SOFT = 2.60;
// ==== Finds and removes every Gemini star in a video, and leaves the picture's own stars alone ====
// A Gemini star is a see-through white layer with one exact shape. Measured on our own videos:
//  - "stamp": Google lays it on the finished video. It never moves. 48 px in a 720p video, 30 % strong.
//  - "drawn": the video was started from a Gemini picture that still had its star. The video model drew that star into
//    the scene, so it drifts, grows, shrinks to a dot or fades, mostly in the first half second of a shot.
// A star of the picture itself is solid (85-100 % strong) or has a colour of its own (cream, gold), so it does not pass.
// Stamps are taken off by undoing the layer: real = (shown - a * WHITE) / (1 - a), so the true picture comes back.
// Drawn stars: the same place is taken from the frames just after the star is gone, moved along with the scene;
// where that does not fit, the layer is undone with the strength measured in that frame.
const STAR_CFG = {
  baseRes: 720,
  baseSize: 48,
  sq: 26,
  flat: 0.3016,
  top: STAR_TOP,
  white: STAR_WHITE,
  sharpSoft: SHARP_SOFT,
  stampCorner: [120, 120],
  drawnCorner: [91, 85],
};
const STAR = Float32Array.from(atob(STAR_B64), c => c.charCodeAt(0) / 255 * STAR_CFG.top), SQ = STAR_CFG.sq, FLAT = STAR_CFG.flat; // a quarter of the star, mirrored
const starAt = (x, y) => { // strength at a place counted from the star's middle, in 720p pixels
  x = Math.abs(x) - 0.5; y = Math.abs(y) - 0.5; const x0 = Math.floor(x), y0 = Math.floor(y), u = x - x0, v = y - y0;
  const g = (i, j) => { i = i < 0 ? -1 - i : i; j = j < 0 ? -1 - j : j; return i >= SQ || j >= SQ ? 0 : STAR[j * SQ + i]; };
  return (g(x0, y0) * (1 - u) + g(x0 + 1, y0) * u) * (1 - v) + (g(x0, y0 + 1) * (1 - u) + g(x0 + 1, y0 + 1) * u) * v;
};
// The star in Google's 1080p videos: made from the 720p one with sharpening, so it has a bright rim and a dark line around it
const SHARP = Float32Array.from(atob(SHARP_B64), c => c.charCodeAt(0) / 255 * 0.7 - 0.2), sharpAt = (x, y) => { // also in 720p pixels
  x = Math.abs(x) * 1.5 - 0.5; y = Math.abs(y) * 1.5 - 0.5; const x0 = Math.floor(x), y0 = Math.floor(y), u = x - x0, v = y - y0, g = (i, j) => { i = i < 0 ? -1 - i : i; j = j < 0 ? -1 - j : j; const s = i >= 44 || j >= 44 ? 0 : SHARP[j * 44 + i]; return Math.abs(s) < 0.0015 ? 0 : s; };
  return (g(x0, y0) * (1 - u) + g(x0 + 1, y0) * u) * (1 - v) + (g(x0, y0 + 1) * (1 - u) + g(x0 + 1, y0 + 1) * u) * v;
};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, even = v => Math.floor(v / 2) * 2;
const throwIfAborted = signal => { if (signal && signal.aborted) { const e = new Error("aborted"); e.name = "AbortError"; throw e; } };

// ---- Lightweight scratch buffer pools to reduce GC churn in pyramid/shrink/trail/maskOf ----
const _f32Pool = new Map();
function getF32(len){
  const list = _f32Pool.get(len);
  return list && list.length ? list.pop() : new Float32Array(len);
}
function freeF32(arr){
  if (!arr || arr.length > 2_000_000) return;
  let list = _f32Pool.get(arr.length);
  if (!list) { list = []; _f32Pool.set(arr.length, list); }
  if (list.length < 8) list.push(arr);
}
let _visitMark = new Uint32Array(0), _visitGen = 0, _floodStack = new Int32Array(1024);
function nextVisit(size){
  if (_visitMark.length < size) { _visitMark = new Uint32Array(Math.max(size, _visitMark.length * 2)); _visitGen = 0; }
  if (++_visitGen >= 0xffffffff) { _visitMark.fill(0); _visitGen = 1; }
  return _visitGen;
}
function pushStack(len, val){
  if (len >= _floodStack.length) { const n = new Int32Array(_floodStack.length * 2); n.set(_floodStack); _floodStack = n; }
  _floodStack[len] = val;
  return len + 1;
}

// ---- The star's outline: pairs of places just inside and just outside it ----
const RIM = (() => {
  const half = []; for (let j = 0; j < SQ; j++) { let s = 0; for (let i = 0; i < SQ; i++) s += STAR[j * SQ + i]; half.push(s / FLAT); }
  const hw = y => { const j = clamp(y - 0.5, 0, SQ - 2), a = Math.floor(j); return half[a] + (half[a + 1] - half[a]) * (j - a); }, out = [];
  for (let y = 5; y <= 21; y += 1.6) { const x = hw(y); if (x > y || x < 0.8) continue;
    const pts = [Math.max(0, x - 2.2), x + 2.2, Math.max(0, x - 5), x + 5]; // in, out, deeper in, further out
    for (const sx of [1, -1]) for (const sy of [1, -1]) for (const turn of [0, 1]) { const o = []; for (const p of pts) o.push(turn ? sy * y : sx * p, turn ? sx * p : sy * y); o.push(pts[2] < pts[0] - 1 ? 1 : 0); out.push(o); } }
  return out;
})();
const NR = RIM.length, VI = new Float64Array(NR), VO = new Float64Array(NR), VJ = new Float64Array(NR), VQ = new Float64Array(NR), OK = new Uint8Array(NR);
function pix(A, w, h, x, y){ // the value between pixels; x, y count from the picture part's corner
  x -= 0.5; y -= 0.5; if (x < 0) x = 0; if (y < 0) y = 0; if (x > w - 1.001) x = w - 1.001; if (y > h - 1.001) y = h - 1.001;
  const a = x | 0, b = y | 0, u = x - a, v = y - b, i = b * w + a; return (A[i] * (1 - u) + A[i + 1] * u) * (1 - v) + (A[i + w] * (1 - u) + A[i + w + 1] * u) * v;
}
// How well does a star of size k fit at (cx, cy)? s: its strength, c: how clean the match is (1 = perfect), step: how many levels it adds
function fitAt(A, w, h, cx, cy, k, white, least = 0.4){
  const R = 27 * k, all = cx > R && cy > R && cx < w - R && cy < h - R; if (cx < -12 * k || cy < -12 * k || cx > w + 12 * k || cy > h + 12 * k) return null;
  let gx = 0, gy = 0, xx = 0, yy = 0, m = 0, N = 0; OK.fill(1);
  for (let i = 0; i < NR; i++) { const r = RIM[i];
    if (!all) { let out = false; for (let j = 0; j < 8; j += 2) { const X = cx + r[j] * k, Y = cy + r[j + 1] * k; if (X < 0.5 || Y < 0.5 || X > w - 0.5 || Y > h - 0.5) { out = true; break; } } if (out) { OK[i] = 0; continue; } } // that part of the star is outside the picture
    N++; VI[i] = pix(A, w, h, cx + r[0] * k, cy + r[1] * k); VO[i] = pix(A, w, h, cx + r[2] * k, cy + r[3] * k); VJ[i] = pix(A, w, h, cx + r[4] * k, cy + r[5] * k); VQ[i] = pix(A, w, h, cx + r[6] * k, cy + r[7] * k);
    gx += r[2] * VO[i]; gy += r[3] * VO[i]; xx += r[2] * r[2]; yy += r[3] * r[3]; m += VO[i]; }
  if (N < NR * least) return null; if (N === NR) { gx /= xx; gy /= yy; } else gx = gy = 0; let de = 0, ee = 0, dd = 0; // gx, gy: the scene's own light slope, taken out
  for (let i = 0; i < NR; i++) { if (!OK[i]) continue; const r = RIM[i], sl = (a, b) => gx * (r[a] - r[b]) + gy * (r[a + 1] - r[b + 1]), d = VI[i] - VO[i] - sl(0, 2), e = Math.max(1, white - VO[i]), z = VO[i] - VQ[i] - sl(2, 6), y = r[8] ? VJ[i] - VI[i] - sl(4, 0) : 0;
    de += d * e; ee += e * e; dd += d * d + 0.5 * z * z + 0.5 * y * y; }
  const s = de / ee; return { s, c: de / Math.sqrt(ee * dd + 1e-6), step: s * Math.sqrt(ee / N), part: N / NR, cx, cy, k, de, ee, dd };
}
// Moves and resizes the fit until it is best
function climb(A, w, h, b, white, steps, kMove = 1, least = 0.4){
  if (!b) return null;
  for (const q of steps) for (let n = 0; n < 8; n++) { let top = b;
    for (const [dx, dy, dk] of [[q, 0, 0], [-q, 0, 0], [0, q, 0], [0, -q, 0], [q, q, 0], [-q, -q, 0], [q, -q, 0], [-q, q, 0], [0, 0, q], [0, 0, -q]]) { if (dk && !kMove) continue;
      const t = fitAt(A, w, h, b.cx + dx, b.cy + dy, b.k * (1 + dk * 0.03 * kMove), white, least); if (t && t.s > 0 && t.c > top.c) top = t; }
    if (top === b) break; b = top; }
  return b;
}
// The star's own colour, worked out from what it adds: white gives 128, 128
function tint(F, f){
  const o = []; for (const A of [F.U, F.V]) { let d = 0, m = 0, n = 0; for (const r of RIM) { if ([0, 2, 4, 6].some(j => f.cx + r[j] * f.k < 1 || f.cy + r[j + 1] * f.k < 1 || f.cx + r[j] * f.k > F.w - 1 || f.cy + r[j + 1] * f.k > F.h - 1)) continue; n++; const O = pix(A, F.w / 2, F.h / 2, (f.cx + r[6] * f.k) / 2, (f.cy + r[7] * f.k) / 2); d += pix(A, F.w / 2, F.h / 2, (f.cx + r[4] * f.k) / 2, (f.cy + r[5] * f.k) / 2) - O; m += O; } n = n || 1; o.push(m / n + d / n / Math.max(0.05, f.s * 0.97)); }
  return Math.max(Math.abs(o[0] - 128), Math.abs(o[1] - 128));
}
const inCorner = (f, w, h) => { const m = Math.min(w, h), x = (w - f.cx) / m, y = (h - f.cy) / m; return x > 0.03 && x < 0.21 && y > 0.03 && y < 0.21; };

// ---- Looks for stars everywhere in one picture ----
const COARSE = (l => [...l.filter((_, i) => i % 2 === 0), ...l.filter((_, i) => i % 2)])(RIM.filter((_, i) => i % 3 === 0 || RIM[i][1] === 0));
function halves(A, w, h){ // the picture at 1, 1/2, 1/4 ... of its size (pooled intermediate levels)
  const L = [[A, w, h, false]]; for (let q = 0; q < 3; q++) { const [B, W, H] = L[q], w2 = W >> 1, h2 = H >> 1; if (w2 < 2 || h2 < 2) break; const C = getF32(w2 * h2); for (let y = 0; y < h2; y++) { let i = 2 * y * W, o = y * w2; for (let x = 0; x < w2; x++, i += 2, o++) C[o] = (B[i] + B[i + 1] + B[i + W] + B[i + W + 1]) * 0.25; } L.push([C, w2, h2, true]); }
  return L;
}
function freeHalves(L){ for (let q = 1; q < L.length; q++) if (L[q][3]) freeF32(L[q][0]); }
const PAD = 7;
function shrink(L, f){ // a smaller copy with a border, so stars at the edge are found too
  let q = 0; while (f <= 0.5 && q < L.length - 1) { q++; f *= 2; } const [B, W, H] = L[q], w3 = Math.max(1, Math.floor(W * f)), h3 = Math.max(1, Math.floor(H * f)), w = w3 + 2 * PAD, h = h3 + 2 * PAD, D = getF32(w * h), xa = new Int32Array(w), xu = new Float32Array(w);
  for (let x = 0; x < w; x++) { const v = clamp((clamp(x - PAD, 0, w3 - 1) + 0.5) / f - 0.5, 0, W - 1.001); xa[x] = v | 0; xu[x] = v - xa[x]; }
  for (let y = 0; y < h; y++) { const v = clamp((clamp(y - PAD, 0, h3 - 1) + 0.5) / f - 0.5, 0, H - 1.001), b = v | 0, e = v - b, r = b * W, o = y * w; for (let x = 0; x < w; x++) { const i = r + xa[x], u = xu[x]; D[o + x] = (B[i] * (1 - u) + B[i + 1] * u) * (1 - e) + (B[i + W] * (1 - u) + B[i + W + 1] * u) * e; } }
  return [D, w, h];
}
const misfit = f => 1 / (f.c * f.c) - 1; // 0 = exactly this shape
// area: only this part of the picture ({x0, y0, x1, y1}); loose: also doubtful ones
function lookEverywhere(F, white, loose, area, from = 0.0265){
  const { w, h, Y } = F, S = Math.min(F.fw || w, F.fh || h), found = [];
  // When searching a small ROI, build the pyramid on a padded crop instead of the entire frame.
  let pY = Y, pw = w, ph = h, ox = 0, oy = 0, pArea = area, ownPY = false;
  if (area) {
    const pad = Math.ceil(S * 0.15) + 4;
    const x0 = clamp(even(area.x0 - pad), 0, Math.max(0, w - 2)), y0 = clamp(even(area.y0 - pad), 0, Math.max(0, h - 2));
    const x1 = clamp(Math.ceil((area.x1 + pad) / 2) * 2, x0 + 2, w), y1 = clamp(Math.ceil((area.y1 + pad) / 2) * 2, y0 + 2, h);
    const cw = x1 - x0, ch = y1 - y0;
    if (cw * ch < w * h * 0.65 && cw >= 16 && ch >= 16) {
      pY = getF32(cw * ch); ownPY = true;
      for (let y = 0; y < ch; y++) pY.set(Y.subarray((y0 + y) * w + x0, (y0 + y) * w + x0 + cw), y * cw);
      pw = cw; ph = ch; ox = x0; oy = y0;
      pArea = { x0: area.x0 - x0, y0: area.y0 - y0, x1: area.x1 - x0, y1: area.y1 - y0 };
    }
  }
  const L = halves(pY, pw, ph);
  try {
    for (let size = S * (area ? 0.03 : from); size < S * 0.135; size *= from > 0.03 ? 1.2 : 1.15) {
      const f = 14 / size, kk = 14 / 48, [D, W, H] = shrink(L, f);
      try {
        const off = COARSE.map(r => [0, 2, 4, 6].map(j => Math.round(r[j + 1] * kk) * W + Math.round(r[j] * kk))), n = off.length, dg = Math.round(9.5 * kk + 1), hits = [], [o0, o1, o2, o3] = [0, 1, 2, 3].map(j => Int32Array.from(off, o => o[j])), arm = 4, half = n >> 1;
        const cX = PAD + (w - 0.21 * S - ox) * f, cY = PAD + (h - 0.21 * S - oy) * f, corner = !F.x0 && !F.fw, w3 = W - 2 * PAD, h3 = H - 2 * PAD, B = 9;
        const ex = from > 0.03 ? 3 : 0, xa = pArea ? clamp(pArea.x0 * f + PAD | 0, PAD, W - PAD) : PAD - ex, xb = pArea ? clamp(pArea.x1 * f + PAD, PAD, W - PAD) : W - PAD + ex, ya = pArea ? clamp(pArea.y0 * f + PAD | 0, PAD, H - PAD) : PAD - ex, yb = pArea ? clamp(pArea.y1 * f + PAD, PAD, H - PAD) : H - PAD + ex; // ex: also stars whose middle is just outside
        const far = COARSE.map(r => { const l = [0, 2, 4, 6]; return [Math.min(...l.map(j => Math.round(r[j] * kk))), Math.max(...l.map(j => Math.round(r[j] * kk))), Math.min(...l.map(j => Math.round(r[j + 1] * kk))), Math.max(...l.map(j => Math.round(r[j + 1] * kk)))]; });
        for (let y = ya; y < yb; y++) { let i = y * W + xa; for (let x = xa; x < xb; x++, i++) {
          const v = D[i], a = D[i - dg * W - dg], b = D[i - dg * W + dg], c0 = D[i + dg * W - dg], d0 = D[i + dg * W + dg], m = (a + b + c0 + d0) * 0.25, l = v - m, q = white - m, near = loose || (corner && x > cX && y > cY);
          if (!near && (l < 0.13 * q || l < 1.5 || l > 0.85 * q || (a > v) + (b > v) + (c0 > v) + (d0 > v) > 1)) continue; if (near && l < 0.05 * q) continue; // most places stop here
          if (!near && (D[i - arm] + D[i + arm] + D[i - arm * W] + D[i + arm * W]) * 0.25 - m < 0.32 * l) continue; // no arms
          const edge = x < PAD + B || y < PAD + B || x >= W - PAD - B || y >= H - PAD - B; let de = 0, ee = 0, dd = 0, c1 = 0;
          for (let j = 0; j < n; j++) { if (j === half && !edge && de < (near ? 0.2 : 0.5) * Math.sqrt(ee * dd)) { c1 = 0; break; } if (edge) { const r = far[j]; if (x + r[0] < PAD || x + r[1] >= PAD + w3 || y + r[2] < PAD || y + r[3] >= PAD + h3) continue; } c1++; // only what is inside the picture counts
            const I = D[i + o0[j]], O = D[i + o1[j]], g = I - O, e = white > O + 1 ? white - O : 1, z = O - D[i + o3[j]], u = D[i + o2[j]] - I; de += g * e; ee += e * e; dd += g * g + 0.4 * z * z + 0.4 * u * u; }
          if (c1 < n * (ex ? 0.22 : 0.4)) continue; const c = de / Math.sqrt(ee * dd + 1e-6), s = de / ee; if (c > (near ? 0.4 : 0.68) && s > 0.12 && s < 0.8) hits.push([c, (x - PAD + 0.5) / f + ox, (y - PAD + 0.5) / f + oy, near]); } }
        hits.sort((a, b) => b[0] - a[0]); const keep = []; let n1 = 0, n2 = 0; for (const t of hits) { if (t[3] ? n1 > 5 : n2 > 9) continue; if (!keep.some(p => Math.hypot(p[1] - t[1], p[2] - t[2]) < size * 0.3)) { keep.push(t); t[3] ? n1++ : n2++; } }
        for (const t of keep) found.push({ c: t[0], cx: t[1], cy: t[2], k: size / 48, near: t[3] });
      } finally { freeF32(D); }
    }
  } finally { freeHalves(L); if (ownPY) freeF32(pY); }
  found.sort((a, b) => b.c - a.c); const out = [], least = from > 0.03 ? 0.2 : 0.4; let tried = 0;
  let tried2 = 0; for (const p of found) { if (p.near ? tried2 > 24 : tried > 40) continue; const same = out.find(o => Math.hypot(o.cx - p.cx, o.cy - p.cy) < Math.max(o.k, p.k) * 14); if (same && same.c > 0.985) continue; p.near ? tried2++ : tried++;
    let b = null; for (const u of [0.93, 1, 1.07]) { const t = fitAt(Y, w, h, p.cx, p.cy, p.k * u, white, least); if (t && (!b || t.c > b.c)) b = t; }
    b = climb(Y, w, h, b, white, [1.5, 0.5], 1, least); if (!b || b.c < 0.45) continue; if (b.c > 0.8) b = climb(Y, w, h, b, white, [0.25], 1, least);
    b.corner = inCorner({ cx: b.cx + (F.x0 || 0), cy: b.cy + (F.y0 || 0) }, F.fw || w, F.fh || h); b.tint = tint(F, b); const o = out.findIndex(o => Math.hypot(o.cx - b.cx, o.cy - b.cy) < Math.max(o.k, b.k) * 14); if (o < 0) out.push(b); else if (b.c > out[o].c) out[o] = b; }
  return out;
}
// Is it Gemini's? See-through, white, the right size. Outside the usual corner the proof must be stronger.
const isWhite = f => f.tint < 12 + 3 / Math.max(0.2, f.s) + 12 / Math.max(2, f.step), see = f => f.s > 0.2 && f.s < 0.68;
// how: "corner" at the start of a shot, "copy" once the clip is known to have a star drawn into it, "strict" otherwise
const LIMIT = { place: [0.35, 12], corner: [0.1, 6], copy: [0.075, 5], strict: [0.045, 3] };
function isGemini(f, S, how){ const [a, b] = LIMIT[how], z = f.k * STAR_CFG.baseSize / S; return f.s > 0.2 && f.s < (how === "copy" ? 0.78 : 0.68) && isWhite(f) && z > (how === "copy" ? 0.02 : 0.032) && z < (how === "corner" || how === "place" ? 0.1 : 0.14) && f.step > 1.5 && misfit(f) < a + b / (f.step * f.step) && (f.part > 0.99 || (how === "copy" && (f.part > 0.4 || (misfit(f) < 0.06 && f.step > 5)))); }
// the exact place of the star in a Gemini picture that became a video (91 and 85 px from the corner at 720p), and of the stamp (120, 120)
const usualPlace = (f, w, h) => { const b = Math.min(w, h) / STAR_CFG.baseRes, x = (w - f.cx) / b, y = (h - f.cy) / b, z = f.k / b * STAR_CFG.baseSize, [dx, dy] = STAR_CFG.drawnCorner, [sx, sy] = STAR_CFG.stampCorner; return z > 34 && z < 58 && (Math.hypot(x - dx, y - dy) < 6 || Math.hypot(x - sx, y - sy) < 3) ? "place" : "corner"; };

// ---- The layer itself ----
const mCache = new Map();
function starMap(k, cx, cy, sharp){ // strengths for Y, and at half size for U and V; a: 0.30 where the star is full
  const z = sharp ? 29 : 25, x0 = even(cx - z * k), y0 = even(cy - z * k), n = Math.ceil((2 * z * k + 2) / 2) * 2, key = [sharp ? 1 : 0, k.toFixed(4), (cx - x0).toFixed(3), (cy - y0).toFixed(3)].join(); let t = mCache.get(key);
  if (!t) { const a = new Float32Array(n * n), at = sharp ? sharpAt : starAt, S = k === (sharp ? 1.5 : 1) && Number.isInteger(cx) && Number.isInteger(cy) ? 1 : 3;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let s = 0; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) s += at((x + (i + 0.5) / S - (cx - x0)) / k, (y + (j + 0.5) / S - (cy - y0)) / k); a[y * n + x] = s / (S * S); }
    const h = n / 2, c = new Float32Array(h * h); for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) { const i = 2 * y * n + 2 * x; c[y * h + x] = (a[i] + a[i + 1] + a[i + n] + a[i + n + 1]) / 4; }
    if (sharp) { const o = SHARP_SOFT * k / 1.5, r = Math.ceil(2.5 * o), g = new Float32Array(2 * r + 1); let m = 0; for (let j = -r; j <= r; j++) m += g[j + r] = Math.exp(-j * j / 2 / o / o); // the colour is softer
      let b = Float32Array.from(a, v => v > 0.1 ? FLAT : 0); for (const st of [1, n]) { const d = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let s = 0; for (let j = -r; j <= r; j++) { const q = (st === 1 ? x : y) + j; if (q >= 0 && q < n) s += g[j + r] * b[y * n + x + j * st]; } d[y * n + x] = s / m; } b = d; }
      for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) { const i = 2 * y * n + 2 * x; c[y * h + x] = (b[i] + b[i + 1] + b[i + n] + b[i + n + 1]) / 4; } }
    const E = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x; for (const j of [x + 2 < n ? i + 2 : -1, y + 2 < n ? i + 2 * n : -1]) if (j >= 0 && Math.abs(a[j] - a[i]) > 0.1) E.push(i, j); }
    t = { a, c, n, E: Int32Array.from(E), rim: rimOf(a, n, k < 1.3 ? 1 : 2), like: sharp ? 500 : 288, reach: sharp ? 5 : 3, rimC: rimOf(c, h, 1) }; if (mCache.size > 800) mCache.clear(); mCache.set(key, t); }
  return { ...t, x0, y0 };
}
function rimOf(a, n, r){ const o = []; for (let y = r; y < n - r; y++) for (let x = r; x < n - r; x++) { let lo = 1, hi = 0; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const v = a[(y + j) * n + x + i]; if (v < lo) lo = v; if (v > hi) hi = v; } if (hi - lo > 0.06) o.push(y * n + x); } return Int32Array.from(o); }
// Does the picture step up where this star would make it? [sum d*e, sum e*e, sum d*d]
function edges(F, t, mult, white){
  const x0 = t.x0 - F.x0, y0 = t.y0 - F.y0, n = t.n, w = F.w, Y = F.Y; let de = 0, ee = 0, dd = 0, c = 0; const { E, a } = t;
  for (let m = 0; m < E.length; m += 2) { const i = E[m], j = E[m + 1], xi = x0 + i % n, yi = y0 + (i / n | 0), xj = x0 + j % n, yj = y0 + (j / n | 0); if (xi < 0 || yi < 0 || xj >= w || yj >= F.h) continue;
    const I = Y[yi * w + xi], J = Y[yj * w + xj], ai = a[i] * mult, aj = a[j] * mult, r = ((I - ai * white) / (1 - ai) + (J - aj * white) / (1 - aj)) / 2, e = (aj - ai) * (white - r), d = J - I; de += d * e; ee += e * e; dd += d * d; c++; }
  c = c || 1; return [de / c, ee / c, dd / c];
}
function undo(F, t, mult, white, bare){ // takes one stamp off, in place
  const near = t.like || 288, go = (B, w, h, a, n, x0, y0, rim, W) => {
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const s = a[y * n + x] * mult, X = x0 + x, Yy = y0 + y; if (Math.abs(s) < 0.004 || X < 0 || Yy < 0 || X >= w || Yy >= h) continue; const q = Yy * w + X, r = (B[q] - s * W) / (1 - s); B[q] = r < 0 ? 0 : r > 255 ? 255 : B instanceof Uint8Array ? Math.round(r) : r; }
    // the hair-thin rim, which video compression damages: each pixel takes the clean pixels around it that look like it
    if (bare) return;
    const on = rim.on || (rim.on = new Set(rim)), put = [], R = t.reach || 3, wide = R > 3 ? 8 : 5, self = R > 3 ? 0.01 : 0.05;
    for (const i of rim) { const x = i % n, y = i / n | 0, X = x0 + x, Yy = y0 + y; if (X < 0 || Yy < 0 || X >= w || Yy >= h) { put.push(0); continue; } const v = B[Yy * w + X];
      // Adaptive range variance: tighten on sharp textured edges, keep standard smoothing on flat skies.
      let mSum = 0, mSq = 0, mN = 0;
      for (let j = -R; j <= R; j++) for (let l = -R; l <= R; l++) { const xx = x + l, yy = y + j; if (X + l < 0 || Yy + j < 0 || X + l >= w || Yy + j >= h || (xx >= 0 && yy >= 0 && xx < n && yy < n && on.has(yy * n + xx))) continue; const u = B[(Yy + j) * w + X + l]; mSum += u; mSq += u * u; mN++; }
      let nearEff = near;
      if (mN >= 4) { const mean = mSum / mN, variance = Math.max(0, mSq / mN - mean * mean); nearEff = clamp(near * (variance > 160 ? 0.45 : variance > 64 ? 0.72 : 1.05), near * 0.45, near * 1.15); }
      let sum = v * self, ws = self;
      for (let j = -R; j <= R; j++) for (let l = -R; l <= R; l++) { const xx = x + l, yy = y + j; if (X + l < 0 || Yy + j < 0 || X + l >= w || Yy + j >= h || (xx >= 0 && yy >= 0 && xx < n && yy < n && on.has(yy * n + xx))) continue; const u = B[(Yy + j) * w + X + l], d = u - v, g = Math.exp(-(j * j + l * l) / wide - d * d / nearEff); sum += u * g; ws += g; }
      put.push(sum / ws); }
    rim.forEach((i, m) => { const X = x0 + i % n, Yy = y0 + (i / n | 0); if (X >= 0 && Yy >= 0 && X < w && Yy < h) B[Yy * w + X] = B instanceof Uint8Array ? Math.round(put[m]) : put[m]; });
  };
  const x0 = t.x0 - F.x0, y0 = t.y0 - F.y0; go(F.Y, F.w, F.h, t.a, t.n, x0, y0, t.rim, white); for (const C of [F.U, F.V]) go(C, F.w / 2, F.h / 2, t.c, t.n / 2, x0 / 2, y0 / 2, t.rimC, 128);
}
function cut(F, x0, y0, w, h, Out = Uint8Array){ // a part of a frame (even numbers, kept inside it)
  x0 = clamp(even(x0), 0, F.w - 2); y0 = clamp(even(y0), 0, F.h - 2); w = Math.min(even(w), F.w - x0); h = Math.min(even(h), F.h - y0);
  const g = (A, W, x, y, a, b) => { const o = new Out(a * b); for (let j = 0; j < b; j++) o.set(A.subarray((y + j) * W + x, (y + j) * W + x + a), j * a); return o; };
  return { x0: x0 + (F.x0 || 0), y0: y0 + (F.y0 || 0), w, h, Y: g(F.Y, F.w, x0, y0, w, h), U: g(F.U, F.w / 2, x0 / 2, y0 / 2, w / 2, h / 2), V: g(F.V, F.w / 2, x0 / 2, y0 / 2, w / 2, h / 2) };
}

// ---- Pass 1: watch the whole video once. Average pictures of every half second (a moving scene blurs away in them,
// a stamp stays sharp), single frames around every cut, and where the cuts are ----
class Watcher {
  constructor(fps, white, job){ this.job = job; this.wait = []; this.per = Math.max(4, Math.round(fps / 2)); this.white = white; this.i = 0; this.cuts = [0]; this.win = []; this.shots = []; this.M = null; this.n = 0; this.last = null; this.avg = 4; this.th = null; this.thPrev = null; this.flashHold = 0; }
  frame(F){
    const i = this.i++, w = F.w, h = F.h, S = Math.min(w, h), st = Math.max(4, Math.round(S / 60)), cols = Math.ceil((w - (st >> 1)) / st), rows = Math.ceil((h - (st >> 1)) / st), tLen = cols * rows;
    this.w = w; this.h = h; this.S = S;
    if (!this.th || this.th.length !== tLen) { this.th = new Float32Array(tLen); this.thPrev = null; }
    let tIdx = 0;
    for (let y = st >> 1; y < h; y += st) { const row = y * w; for (let x = st >> 1; x < w; x += st) this.th[tIdx++] = F.Y[row + x]; }
    let cutHere = false;
    if (this.thPrev) {
      let d = 0, hi = 0;
      for (let j = 0; j < tLen; j++) { const diff = Math.abs(this.th[j] - this.thPrev[j]); d += diff; if (diff > 18) hi++; }
      d /= tLen;
      const hiFrac = hi / tLen;
      // Require broad spatial change so localized flashes or fast subjects don't split a shot.
      const bigChange = d > 14 && d > 3.5 * this.avg && hiFrac > 0.25;
      if (bigChange) {
        if (this.flashHold === 0) { this.cuts.push(i); cutHere = true; }
        this.avg = 4;
        this.flashHold = 1;
      } else {
        this.flashHold = 0;
        this.avg = this.avg * 0.8 + Math.max(1, d) * 0.2;
      }
    } else {
      this.thPrev = new Float32Array(tLen);
    }
    this.thPrev.set(this.th);
    if (cutHere) { if (this.last) this.single(this.last, i - 1); this.close(i); }
    const since = i - this.cuts[this.cuts.length - 1]; if (since < 2 || since % 3 === 0) this.single(F, i);
    if (!this.M) this.M = { x0: 0, y0: 0, w, h, Y: new Float32Array(F.Y.length), U: new Float32Array(F.U.length), V: new Float32Array(F.V.length) };
    const mY = this.M.Y, fY = F.Y, mU = this.M.U, fU = F.U, mV = this.M.V, fV = F.V;
    for (let q = 0; q < mY.length; q++) mY[q] += fY[q];
    for (let q = 0; q < mU.length; q++) { mU[q] += fU[q]; mV[q] += fV[q]; }
    this.n++; this.last = F;
    if (this.n === this.per) this.close(i + 1);
  }
  close(end){ // one half second is full
    if (this.M && this.n >= 3) {
      const inv = 1 / this.n, mY = this.M.Y, mU = this.M.U, mV = this.M.V;
      for (let q = 0; q < mY.length; q++) mY[q] *= inv;
      for (let q = 0; q < mU.length; q++) { mU[q] *= inv; mV[q] *= inv; }
      const o = { from: end - this.n, to: end, hits: [] }; this.win.push(o);
      const payload = this.M; payload._transfer = [mY.buffer, mU.buffer, mV.buffer]; this.M = null;
      this.wait.push(this.job("scanMean", payload, this.white).then(h => { o.hits = h; }));
    } else if (this.M) { this.M = null; }
    this.n = 0;
  }
  single(F, i){
    const o = { i, hits: [] }; this.shots.push(o);
    const isFirst = i === this.cuts[this.cuts.length - 1];
    const buf = F.buf ? F.buf.slice() : null, n = F.w * F.h;
    const copy = buf ? { x0: 0, y0: 0, w: F.w, h: F.h, Y: buf.subarray(0, n), U: buf.subarray(n, n * 1.25), V: buf.subarray(n * 1.25), _transfer: [buf.buffer] } : F;
    this.wait.push(this.job("scanOne", copy, this.white, isFirst).then(h => { o.hits = h; }));
  }
  async end(){ if (this.last) this.single(this.last, this.i - 1); this.close(this.i); this.last = null; await Promise.all(this.wait); this.job = this.wait = null; return this; }
}
const small = (F, S) => ({ x0: F.w - 0.21 * S, y0: F.h - 0.21 * S, x1: F.w, y1: F.h });
const JOBS = {
  scanOne(F, white, first){ const S = Math.min(F.w, F.h); return lookEverywhere(F, white, !first, first ? null : small(F, S)).filter(f => misfit(f) < (f.corner ? 1 : 0.35)); },
  scanCopy(F, white){ const S = Math.min(F.w, F.h); return lookEverywhere(F, white, false, null, 0.04).filter(f => isGemini(f, S, "copy")); },
  scanMean(M, white){ const S = Math.min(M.w, M.h), hits = [], add = l => { for (const f of l) if (misfit(f) < 1.2 && !hits.some(o => Math.hypot(o.cx - f.cx, o.cy - f.cy) < 3 && Math.abs(o.k / f.k - 1) < 0.2)) { const r = Math.ceil(34 * f.k) + 4; f.part2 = cut(M, f.cx - r, f.cy - r, 2 * r, 2 * r, Float32Array); hits.push(f); } };
    let over = lookEverywhere(M, white); add(over); over = over.filter(f => isGemini(f, S, f.corner ? usualPlace(f, M.w, M.h) : "strict"));
    for (let turn = 0; over.length && turn < 3; turn++) { const next = []; for (const f of over) undo(M, starMap(f.k, f.cx, f.cy), clamp(f.s / FLAT, 0.3, 2.3), white); // look again under the ones found: stars can lie on each other
      for (const f of over) { const r = 60 * f.k, l = lookEverywhere(M, white, true, { x0: f.cx - r, y0: f.cy - r, x1: f.cx + r, y1: f.cy + r }).filter(o => isGemini(o, S, "strict") && !hits.some(p => Math.hypot(o.cx - p.cx, o.cy - p.cy) < 3)); add(l); next.push(...l); } over = next; }
    return hits; },
  follow(parts, seed, lo, hi, white, W, H){ // one star through its shot, down to its last dot
    const get = i => parts.get(i), base = Math.min(W, H) / 720; let T = seed.k ? follow(get, seed, lo, hi, white, W, H) : null; const dots = new Map();
    if (!T) { if (!seed.tap) return null; const p = { cx: seed.cx, cy: seed.cy, k: 0.5, W, H }, o = { x: 0, y: 0 }; for (const d of [1, -1]) for (const [i, q] of trail(get, { ...p, i: seed.i - (d > 0 ? 1 : 0) }, o, d, lo, hi, white, base)) dots.set(i, q); return dots.size ? { tr: new Map(), dots, from: seed.i, to: seed.i } : null; }
    const p1 = T.tr.get(T.to), p0 = T.tr.get(T.from), sp = (a, b) => T.to - T.from > 3 ? { x: (T.tr.get(a).cx - T.tr.get(b).cx) / 3, y: (T.tr.get(a).cy - T.tr.get(b).cy) / 3 } : { x: 0, y: 0 };
    if (T.more == null && p1.k < 0.75 * base) for (const [i, p] of trail(get, { ...p1, i: T.to, W, H }, sp(T.to, T.to - 3), 1, lo, hi, white, base)) dots.set(i, p); if (T.before == null && p0.k < 0.75 * base) for (const [i, p] of trail(get, { ...p0, i: T.from, W, H }, sp(T.from + 3, T.from), -1, lo, hi, white, base)) dots.set(i, p);
    T.dots = dots; return T; },
  // Nearly white behind it, the star that came with the picture is too faint for one frame. The proof of five frames is added up along its way
  faint(parts, lo, hi, white, W, H){ const base = Math.min(W, H) / 720, path = (i, p) => { let de = 0, ee = 0, dd = 0, n = 0; for (let j = -2; j <= 2; j++) { const F = parts.get(i + j); if (!F) continue; const f = fitAt(F.Y, F.w, F.h, p.cx + p.vx * j - F.x0, p.cy + p.vy * j - F.y0, p.k, white); if (f) { de += f.de; ee += f.ee; dd += f.dd; n++; } } return n < 3 ? null : { ...p, c: de / Math.sqrt(ee * dd + 1e-6), s: de / (ee + 1e-6), step: de / Math.sqrt((ee + 1e-6) * NR * n) }; };
    const up = (i, p, far) => { let b = path(i, p); if (!b) return null; const o = b; for (const q of [2, 1, 0.5]) for (let r = 0; r < 6; r++) { let z = b; for (const [a, d] of [["cx", q], ["cx", -q], ["cy", q], ["cy", -q], ["vx", q / 2], ["vx", -q / 2], ["vy", q / 2], ["vy", -q / 2], ["k", 0.03 * q * base], ["k", -0.03 * q * base]]) { const y = { ...b, [a]: b[a] + d }; if (Math.hypot(y.cx - o.cx, y.cy - o.cy) > far * base) continue; const e = path(i, y); if (e && e.c > z.c + 1e-4) z = e; } if (z === b) break; b = z; } return b; };
    let p = up(lo, { cx: W - 91 * base, cy: H - 85 * base, k: base * 45 / 48, vx: 0, vy: 0 }, 3); if (!p || p.c < 0.62 || p.s < 0.1 || p.s > 0.68 || p.k > 1.25 * base || p.k < 0.75 * base) return p && { no: p };
    const tr = new Map([[lo, p]]), first = p; let miss = 0; for (let i = lo + 1; i < hi; i++) { const q = up(i, { ...p, cx: p.cx + p.vx, cy: p.cy + p.vy }, 4); if (!q || q.c < 0.56 || q.s < 0.05 || q.s > 2.2 * first.s + 0.1 || q.step > 5 || q.k > 1.6 * base || q.k < 0.25 * base) { if (!q || ++miss > 1) break; p = { ...p, cx: p.cx + p.vx, cy: p.cy + p.vy }; } else { miss = 0; p = q; } tr.set(i, p); }
    return { tr, dots: new Map(), from: lo, to: Math.max(...tr.keys()), more: null, before: null, first }; },
  repair(parts, T, lo, hi, white, fps, others){ return repair(i => parts.get(i), T, lo, hi, white, fps, others); },
};

// Google's sharpened 1080p star or the plain one? Pick the one that leaves less rim energy behind.
function detectSharp(P, useFrames, white){
  if (!(P.k > 1.2) || !useFrames.length) return false;
  const rim = starMap(P.k, P.cx, P.cy, true), mu = P.mult != null ? P.mult : 1;
  const left = [false, true].map(z => {
    const t = starMap(P.k, P.cx, P.cy, z); let e = 0;
    for (const part of useFrames) {
      const p = { ...part, Y: part.Y.slice(), U: part.U.slice(), V: part.V.slice() };
      undo(p, t, Math.abs(mu - 1) < 0.16 ? 1 : mu, white, true);
      for (const i of rim.rim) {
        const x = rim.x0 - p.x0 + i % rim.n, y = rim.y0 - p.y0 + (i / rim.n | 0);
        if (x < 3 || y < 3 || x > p.w - 4 || y > p.h - 4) continue;
        let s = 0; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) s += p.Y[(y + a) * p.w + x + b];
        const d = p.Y[y * p.w + x] - s / 49; e += d * d;
      }
    }
    return e;
  });
  return left[1] < left[0] * 0.95;
}
// ---- What is a stamp? The same place and size in several half seconds ----
function stamps(W){
  const G = [], S = W.S, base = S / STAR_CFG.baseRes;
  for (const v of W.win) for (const f of v.hits) { let g = G.find(g => Math.hypot(g.cx - f.cx, g.cy - f.cy) < 1.1 * Math.max(1, base) && Math.abs(g.k / f.k - 1) < 0.07); if (!g) { g = { cx: f.cx, cy: f.cy, k: f.k, all: [] }; G.push(g); } g.all.push({ f, v }); const best = g.all.reduce((a, b) => b.f.c > a.f.c ? b : a).f; g.cx = best.cx; g.cy = best.cy; g.k = best.k; }
  const out = [];
  for (const g of G) { const ok = g.all.filter(o => isGemini(o.f, S, inCorner(o.f, W.w, W.h) ? usualPlace(o.f, W.w, W.h) : "strict")), top = g.all.reduce((a, b) => b.f.c > a.f.c ? b : a).f, corner = inCorner(g, W.w, W.h); if (!ok.length) continue;
    // solid or coloured in the half seconds where it shows best: the picture's own star
    const strong = g.all.filter(o => o.f.c > 0.8 && o.f.step > 5), own = strong.filter(o => !see(o.f) || !isWhite(o.f)); if (own.length > strong.length * 0.4) continue;
    const need = W.win.length < 3 ? 1 : 2, bestOk = ok.reduce((a, b) => b.f.c > a.f.c ? b : a).f;
    if (!(corner ? bestOk.c > 0.6 && (ok.length >= need || (bestOk.c > 0.9 && Math.hypot(W.w - g.cx - 120 * base, W.h - g.cy - 120 * base) < 2 * base)) : bestOk.c > 0.86 && ok.length >= need)) continue;
    // exact place, size and strength from the clearest half seconds
    const use = ok.map(o => o.f).sort((a, b) => b.c * Math.min(b.step, 12) - a.c * Math.min(a.step, 12)).slice(0, 6), med = l => l.sort((a, b) => a - b)[l.length >> 1]; let s = med(use.map(f => f.s)), P = { k: top.k, cx: top.cx, cy: top.cy };
    const val = (k, cx, cy, mu) => { const t = starMap(k, cx, cy); let a = [0, 0, 0]; for (const f of use) { const e = edges(f.part2, t, mu, W.white), n = Math.max(20, e[2]); for (let j = 0; j < 3; j++) a[j] += e[j] / n; } return a[0] / Math.sqrt(a[1] * a[2] + 1e-9); };
    const mu = clamp(s / FLAT, 0.4, 2.2), usual = { k: base, cx: W.w - 120 * base, cy: W.h - 120 * base }; let bestV = val(P.k, P.cx, P.cy, mu);
    for (const q of [1, 0.5, 0.25]) for (let r = 0; r < 4; r++) { let top2 = null; for (const dk of [-1, 0, 1]) for (const dy of [-q, 0, q]) for (const dx of [-q, 0, q]) { const k = P.k * (1 + dk * q * 0.012), v = val(k, P.cx + dx, P.cy + dy, mu); if (v > bestV + 1e-5) { bestV = v; top2 = { k, cx: P.cx + dx, cy: P.cy + dy }; } } if (!top2) break; P = top2; }
    if (Math.hypot(P.cx - usual.cx, P.cy - usual.cy) < 1.5 * base && Math.abs(P.k / base - 1) < 0.04 && val(usual.k, usual.cx, usual.cy, mu) > bestV - 0.03) P = usual; // Google's own place, to the pixel
    const sharp = detectSharp({ ...P, mult: mu }, use.map(f => f.part2), W.white);
    out.push({ ...P, sharp, mult: Math.abs(mu - 1) < 0.16 ? 1 : mu, c: bestOk.c, s, seen: ok.length }); }
  out.sort((a, b) => b.seen * b.c - a.seen * a.c); return out.filter((a, i) => !out.slice(0, i).some(b => Math.hypot(a.cx - b.cx, a.cy - b.cy) < 6 * Math.max(a.k, b.k) && Math.abs(a.k / b.k - 1) < 0.3));
}
// In which frames is this stamp there? (a video joined from several clips has it only in some)
function starFrames(S, fps){
  const N = S.length, r = Math.max(2, Math.round(fps * 0.17)), say = (de, ee) => ee < 30 || (de / ee > 0.3 && de / ee < 0.5) ? null : de / ee >= 0.5; // null: too bright behind it to tell
  let on = S.map((_, i) => { let d = 0, e = 0, n = 0; for (let j = Math.max(0, i - r); j <= Math.min(N - 1, i + r); j++) { d += S[j][0]; e += S[j][1]; n++; } return say(d / n, e / n); });
  for (let i = 1; i < N; i++) if (on[i] === null) on[i] = on[i - 1]; for (let i = N - 2; i >= 0; i--) if (on[i] === null) on[i] = on[i + 1];
  const one = S.map(s => say(s[0], s[1])), first = on.slice(); // the exact frame of a change
  for (let i = 1; i < N; i++) if (first[i] !== first[i - 1]) { const A = first[i - 1], B = first[i], lo = Math.max(0, i - r - 1), hi = Math.min(N, i + r + 1); let at = i, cost = 1e9;
    for (let c = lo; c <= hi; c++) { let q = Math.abs(c - i) * 0.01; for (let j = lo; j < hi; j++) if (one[j] !== null && one[j] !== (j < c ? A : B)) q++; if (q < cost) { cost = q; at = c; } } for (let j = lo; j < hi; j++) on[j] = j < at ? A : B; }
  const out = on.map(v => v !== false);
  // Detect genuine partial-opacity fade transitions near edges while keeping steady stamps at exact 1.0.
  let hasFade = false;
  const fade = new Float32Array(N); fade.fill(1);
  for (let i = 0; i < N; i++) {
    const [de, ee] = S[i];
    if (ee < 45) continue;
    const ratio = de / ee;
    if (ratio > 0.15 && ratio < 0.85) {
      const nearEdge = (i > 0 && !out[i - 1]) || (i + 1 < N && !out[i + 1]) || (i > 1 && !out[i - 2]) || (i + 2 < N && !out[i + 2]);
      if (nearEdge) {
        out[i] = true;
        fade[i] = clamp(ratio, 0.2, 1);
        hasFade = true;
      }
    }
  }
  out.fade = hasFade ? fade : null;
  return out;
}

// ---- Drawn stars: found in single frames, then followed forwards and backwards through their shot ----
const isStamp = (st, i, f) => st.some(t => t.on[i] && Math.hypot(t.cx - f.cx, t.cy - f.cy) < 6 * Math.max(1, t.k) && Math.abs(t.k / f.k - 1) < 0.3), rank = f => misfit(f) + 1 / f.step + (1 - f.part) * 0.5, best = l => l.sort((a, b) => rank(a) - rank(b));
function seeds(W, st){ // the star that came with the start picture: in the usual corner, or a perfect one in a shot's first picture
  const sure = [], S = W.S;
  for (const s of W.shots) for (const f of s.hits) { if (isStamp(st, s.i, f)) continue; const [a, b] = shotOf(W, s.i);
    if (f.corner ? isGemini(f, S, s.i - a < 4 || s.i === b - 1 ? usualPlace(f, W.w, W.h) : "strict") : s.i === a && f.s < 0.6 && isGemini(f, S, "strict")) sure.push({ ...f, i: s.i, sure: 1 }); }
  return best(sure);
}
const shotOf = (W, i) => { let a = 0, b = W.i; for (const c of W.cuts) { if (c <= i) a = c; else { b = Math.min(b, c); } } return [a, b]; };
// Follows one star. get(i): the part of frame i with the stamps already off. Returns { frame: {cx, cy, k, s} }
function follow(get, seed, lo, hi, white, W, H){
  const tr = new Map(), walk = dir => { let b = { ...seed }, vx = 0, vy = 0, vk = 1, miss = 0;
    for (let i = seed.i + (dir > 0 ? 0 : -1); i >= lo && i < hi; i += dir) { const F = get(i); if (!F) return i; const e = 25 * b.k + 8, X = b.cx - F.x0, Y = b.cy - F.y0; if (tr.size > 2 && ((X < e && F.x0 > 0) || (Y < e && F.y0 > 0) || (X > F.w - e && F.x0 + F.w < even(W)) || (Y > F.h - e && F.y0 + F.h < even(H)))) return i; // it walks out of this part of the picture: go on with a new part
      const at = { cx: b.cx + vx - F.x0, cy: b.cy + vy - F.y0, k: clamp(b.k * vk, 0.12, 3) }; let t = null;
      for (const m of [1, 1 / vk, 0.86, 1.14]) { const p = fitAt(F.Y, F.w, F.h, at.cx, at.cy, at.k * m, white, 0.2); if (p && p.s > 0) { const q = climb(F.Y, F.w, F.h, p, white, [1, 0.5, 0.25], 1.5, 0.2); if (q && (!t || q.c > t.c)) t = q; } }
      const far = t && (Math.hypot(t.cx - at.cx, t.cy - at.cy) > 4 + 5 * b.k || Math.abs(Math.log(t.k / b.k)) > 0.5);
      if (!t || far || t.c < 0.42 || t.s < 0.035 || t.step < 0.9 || t.k * 48 < 9) { if (t && t.k * 48 < 9) { b.k = 0.2; } if (++miss > 1) break; b = { ...b, cx: b.cx + vx, cy: b.cy + vy }; continue; }
      const n = { cx: t.cx + F.x0, cy: t.cy + F.y0, k: t.k, s: t.s, c: t.c, step: t.step }; if (tr.size > 1) { vx = vx * 0.5 + (n.cx - b.cx) * 0.5 / (miss + 1); vy = vy * 0.5 + (n.cy - b.cy) * 0.5 / (miss + 1); vk = clamp(Math.sqrt(vk * (n.k / b.k) ** (1 / (miss + 1))), 0.7, 1.35); } miss = 0; b = n; tr.set(i, n); }
    return null; };
  const more = walk(1), before = walk(-1); if (!tr.size) return null;
  const ks = [...tr.keys()].sort((a, b) => a - b); for (let i = ks[0]; i < ks[ks.length - 1]; i++) if (!tr.has(i)) { const p = tr.get(i - 1); tr.set(i, { ...p }); } // bridge a missed frame
  return { tr, from: ks[0], to: ks[ks.length - 1], more, before };
}
// When a star has become too small (or too bent) to have its shape, the white dot that is left is followed: any lone white
// spot that carries on from where the star was. Returns { frame: {cx, cy, k, dot: its pixels} }
function trail(get, p, v, dir, lo, hi, white, base){
  const out = new Map(); let { cx, cy } = p, vx = clamp(v.x, -5, 5) * dir, vy = clamp(v.y, -5, 5) * dir, area = 0;
  for (let i = p.i + dir; i >= lo && i < hi; i += dir) { const F = get(i); if (!F) break; const w = F.w, h = F.h, X = cx + vx - F.x0, Y = cy + vy - F.y0; let got = null;
    for (const R of [14 * base, 24 * base, 36 * base]) { const x1 = Math.max(0, X - R | 0), x2 = Math.min(w - 1, X + R | 0), y1 = Math.max(0, Y - R | 0), y2 = Math.min(h - 1, Y + R | 0); if (x2 - x1 < 6 || y2 - y1 < 3) break;
      const ring = []; for (let x = x1; x <= x2; x++) { ring.push(F.Y[y1 * w + x]); if (F.y0 + y2 < p.H - 1) ring.push(F.Y[y2 * w + x]); } for (let y = y1; y <= y2; y++) { ring.push(F.Y[y * w + x1]); ring.push(F.Y[y * w + x2]); } ring.sort((a, b) => a - b); const m = ring[ring.length >> 1];
      let pk = -1, at = 0; const near = 6 * base + 1.5 * Math.hypot(vx, vy); for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) if (Math.hypot(x + 0.5 - X, y + 0.5 - Y) < near && F.Y[y * w + x] - m > pk) { pk = F.Y[y * w + x] - m; at = y * w + x; }
      if (pk < Math.max(5, 0.1 * (white - m)) || ring[ring.length * 0.9 | 0] - m > pk * 0.5) break;
      const gen = nextVisit(w * h); _visitMark[at] = gen; let sp = pushStack(0, at), countDot = 0; let out1 = false, sx = 0, sy = 0, sw = 0;
      for (let cursor = 0; cursor < sp; cursor++) { const q = _floodStack[cursor], x = q % w, y = q / w | 0, d = F.Y[q] - m; countDot++; sx += (x + 0.5) * d; sy += (y + 0.5) * d; sw += d; if ((x === x1 && x1 + F.x0 > 0) || (x === x2 && x2 + F.x0 < p.W - 1) || (y === y1 && y1 + F.y0 > 0) || (y === y2 && y2 + F.y0 < p.H - 1)) { out1 = true; break; }
        const thr = Math.max(3, 0.3 * pk);
        if (x + 1 < w) { const z = q + 1; if (_visitMark[z] !== gen && F.Y[z] - m > thr) { _visitMark[z] = gen; sp = pushStack(sp, z); } }
        if (x > 0) { const z = q - 1; if (_visitMark[z] !== gen && F.Y[z] - m > thr) { _visitMark[z] = gen; sp = pushStack(sp, z); } }
        if (y + 1 < h) { const z = q + w; if (_visitMark[z] !== gen && F.Y[z] - m > thr) { _visitMark[z] = gen; sp = pushStack(sp, z); } }
        if (y > 0) { const z = q - w; if (_visitMark[z] !== gen && F.Y[z] - m > thr) { _visitMark[z] = gen; sp = pushStack(sp, z); } } }
      if (out1) continue; const c = (at / w >> 1) * (w >> 1) + (at % w >> 1), o = (y1 >> 1) * (w >> 1) + (x1 >> 1), white2 = [F.U, F.V].every(A => Math.abs(A[c] - 128) < Math.abs(A[o] - 128) + 6); if (white2) got = { n: countDot, dot: _floodStack.slice(0, sp), cx: sx / sw + F.x0, cy: sy / sw + F.y0 }; break; }
    if (!got || (area && got.n > area * 2.6 + 12 * base * base) || got.n > 900 * base * base) break; const f = out.size ? 0.5 : 0.3; vx = vx * (1 - f) + (got.cx - cx) * f; vy = vy * (1 - f) + (got.cy - cy) * f; area = got.n; cx = got.cx; cy = got.cy; out.set(i, { cx, cy, k: Math.max(0.3, Math.sqrt(got.n) / 26), s: 0, dot: got.dot, tail: 1 }); }
  return out;
}
// A star's life while it is near its full size: a Gemini star keeps its exact shape all the time, a chance look-alike does not
function life(T){
  const l = [...T.tr.values()], top = Math.max(...l.map(p => p.k)), big = l.filter(p => p.k > top * 0.6 && p.s > 0.1), md = q => q.length ? q.sort((a, b) => a - b)[q.length >> 1] : 9;
  return { n: big.length, low: big.map(p => p.c || 0).sort((a, b) => a - b)[Math.floor(big.length * 0.25)] || 0, best: Math.max(...l.map(p => p.c || 0)), off: md(big.map(p => 1 / Math.max(0.05, p.c || 0) ** 2 - 1)), s: md(big.map(p => p.s)), step: md(big.map(p => p.step || 0)) };
}
// Where the star was, a little wider than it: 1 = replace, falling to 0 at the edge (O(pixels) Chamfer distance)
function maskOf(F, p, grow){
  const w = F.w, h = F.h, m = new Float32Array(w * h), k = p.dot ? p.k + 0.35 : p.k, cx = p.cx - F.x0, cy = p.cy - F.y0, R = 25 * k + grow + 3, big = new Uint8Array(w * h);
  const y0 = Math.max(0, Math.floor(cy - R)), y1 = Math.min(h - 1, Math.ceil(cy + R)), x0 = Math.max(0, Math.floor(cx - R)), x1 = Math.min(w - 1, Math.ceil(cx + R));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (starAt((x + 0.5 - cx) / k, (y + 0.5 - cy) / k) > 0.03) big[y * w + x] = 1;
  if (p.dot) for (const q of p.dot) big[q] = 1;
  const INF = 999, bw = x1 - x0 + 1, bh = y1 - y0 + 1;
  if (bw <= 0 || bh <= 0) return m;
  const dist = getF32(bw * bh);
  for (let by = 0; by < bh; by++) { const r = (y0 + by) * w + x0, bo = by * bw; for (let bx = 0; bx < bw; bx++) dist[bo + bx] = big[r + bx] ? 0 : INF; }
  const D2 = Math.SQRT2;
  for (let by = 0; by < bh; by++) { const bo = by * bw; for (let bx = 0; bx < bw; bx++) { let d = dist[bo + bx]; if (d === 0) continue; if (bx > 0) d = Math.min(d, dist[bo + bx - 1] + 1); if (by > 0) { const up = bo - bw + bx; d = Math.min(d, dist[up] + 1); if (bx > 0) d = Math.min(d, dist[up - 1] + D2); if (bx + 1 < bw) d = Math.min(d, dist[up + 1] + D2); } dist[bo + bx] = d; } }
  for (let by = bh - 1; by >= 0; by--) { const bo = by * bw; for (let bx = bw - 1; bx >= 0; bx--) { let d = dist[bo + bx]; if (d === 0) continue; if (bx + 1 < bw) d = Math.min(d, dist[bo + bx + 1] + 1); if (by + 1 < bh) { const dn = bo + bw + bx; d = Math.min(d, dist[dn] + 1); if (bx > 0) d = Math.min(d, dist[dn - 1] + D2); if (bx + 1 < bw) d = Math.min(d, dist[dn + 1] + D2); } dist[bo + bx] = d; } }
  for (let by = 0; by < bh; by++) { const r = (y0 + by) * w + x0, bo = by * bw; for (let bx = 0; bx < bw; bx++) { const d = dist[bo + bx]; m[r + bx] = d <= grow ? 1 : clamp(1 - (d - grow) / 2, 0, 1); } }
  freeF32(dist);
  return m;
}
// Fills a hole smoothly from its edge (used for light differences, and for tiny dots)
function smoothIn(V, m, w, h){ // V: values; m > 0: unknown
  let cnt = 0; for (let i = 0; i < V.length; i++) if (m[i] > 0) cnt++;
  if (!cnt) return V;
  const idx = new Int32Array(cnt); let k = 0; for (let i = 0; i < V.length; i++) if (m[i] > 0) idx[k++] = i;
  let a = 0, n = 0; for (let p = 0; p < cnt; p++) { const i = idx[p]; for (const j of [i - 1, i + 1, i - w, i + w]) if (j >= 0 && j < V.length && !(m[j] > 0)) { a += V[j]; n++; } } a = n ? a / n : 0; for (let p = 0; p < cnt; p++) V[idx[p]] = a;
  for (let q = 0; q < 220; q++) { let ch = 0; for (let p = 0; p < cnt; p++) { const i = idx[p], x = i % w; let s = 0, c = 0; if (x > 0) { s += V[i - 1]; c++; } if (x < w - 1) { s += V[i + 1]; c++; } if (i >= w) { s += V[i - w]; c++; } if (i < V.length - w) { s += V[i + w]; c++; } const v = V[i] + 1.7 * (s / c - V[i]); const d = Math.abs(v - V[i]); if (d > ch) ch = d; V[i] = v; } if (ch < 0.06) break; }
  return V;
}
// How has the scene moved from frame A to frame B (B holds no star)? Looked at around the star, never on it
function moveOf(A, B, m, p, g){
  const w = A.w, h = A.h, R = 25 * p.k + 26, cx = p.cx - A.x0, cy = p.cy - A.y0, pts = [], x1 = Math.max(1, cx - R | 0), x2 = Math.min(w - 2, cx + R | 0), y1 = Math.max(1, cy - R | 0), y2 = Math.min(h - 2, cy + R | 0), st = Math.max(1, Math.round((x2 - x1) / 44));
  for (let y = y1; y <= y2; y += st) for (let x = x1; x <= x2; x += st) if (!(m[y * w + x] > 0)) pts.push(x, y);
  const err = (dx, dy, step, sc = 1) => { let s = 0, o = 0, n = 0; for (let i = 0; i < pts.length; i += 2 * step) { const px = pts[i], py = pts[i + 1], X = sc === 1 ? px + dx : cx + (px - cx) * sc + dx, Y = sc === 1 ? py + dy : cy + (py - cy) * sc + dy; if (X < 0 || Y < 0 || X > w - 1 || Y > h - 1) continue; const d = A.Y[py * w + px] - pix(B.Y, B.w, B.h, X + 0.5, Y + 0.5); s += d * d; o += d; n++; } return n < pts.length / step / 2 * 0.7 ? 1e9 : Math.sqrt(Math.max(0, s / n - (o / n) ** 2)); };
  const G = g || { dx: 0, dy: 0 }, z = g ? 4 : 20, u0 = Math.round(G.dx), v0 = Math.round(G.dy); let b = [1e9, u0, v0, 1]; for (let dy = v0 - z; dy <= v0 + z; dy += 2) for (let dx = u0 - z; dx <= u0 + z; dx += 2) { const e = err(dx, dy, 3) + Math.hypot(dx - G.dx, dy - G.dy) * 0.004; if (e < b[0]) b = [e, dx, dy, 1]; }
  b[0] = err(b[1], b[2], 1); for (const q of [1, 0.5, 0.25]) for (let r = 0; r < 4; r++) { let t = b; for (const [i, j] of [[q, 0], [-q, 0], [0, q], [0, -q], [q, q], [-q, -q], [q, -q], [-q, q]]) { const e = err(b[1] + i, b[2] + j, 1); if (e < t[0] - 0.01) t = [e, b[1] + i, b[2] + j, 1]; } if (t === b) break; b = t; }
  // Coarse scale refinement for zooming shots when pure translation leaves noticeable residual error.
  if (b[0] > 4.0 && b[0] < 18) {
    let bestS = b;
    for (const sc of [0.95, 0.975, 1.025, 1.05]) {
      const e = err(b[1], b[2], 2, sc);
      if (e < bestS[0] - 0.35) bestS = [err(b[1], b[2], 1, sc), b[1], b[2], sc];
    }
    if (bestS[3] !== 1) b = bestS;
  }
  return { err: b[0], dx: b[1], dy: b[2], sc: b[3] };
}
// All frames of a star: its shape, then its dot, then a few frames more at the same place (the last faint trace)
function whole(T, lo, hi, fps){
  const P = new Map(T.tr), tail = Math.max(4, Math.round(fps / 5)); for (const [i, p] of T.dots) P.set(i, p); const ks = [...P.keys()].sort((a, b) => a - b), first = ks[0], last = ks[ks.length - 1];
  const go = (a, b) => ks.length > 3 ? { x: (P.get(a).cx - P.get(b).cx) / 3, y: (P.get(a).cy - P.get(b).cy) / 3, k: (P.get(a).k - P.get(b).k) / 3 } : { x: 0, y: 0, k: 0 }, g1 = go(last, ks[ks.length - 4]), g0 = go(first, ks[3]), on = (p, g, j) => ({ cx: p.cx + clamp(g.x, -4, 4) * j, cy: p.cy + clamp(g.y, -4, 4) * j, s: 0, k: Math.max(0.2, p.k + Math.min(0, g.k) * j / 2), tail: 1 });
  for (let j = 1; j <= tail; j++) { if (last + j < hi && !T.more) P.set(last + j, on(P.get(last), g1, j)); if (first - j >= lo && !T.before) P.set(first - j, on(P.get(first), g0, j)); }
  return P;
}
// Repairs every frame of one drawn star. Returns { frame: part of the frame, ready to put back }
function repair(get, T, lo, hi, white, fps, others){
  const out = new Map(), P = whole(T, lo, hi, fps), ks = [...P.keys()].sort((a, b) => a - b), J = [], M = new Map(), best = new Map();
  for (const j of [1, 2, 4, 7, 11, 16, 22, 30]) { const a = ks[ks.length - 1] + j, b = ks[0] - j; if (a < hi && !T.more) J.push(a); if (b >= lo && !T.before) J.push(b); }
  for (const i of ks) { const A = get(i), p = P.get(i); if (A) M.set(i, maskOf(A, p, p.tail ? 3 : 2.5 + 1.2 * Math.max(1, p.k))); }
  for (const j of J) { const B = get(j); if (!B) continue; let g = null; const rest = others.map(o => o.get(j)).filter(Boolean);
    for (const i of [...ks].sort((a, b) => Math.abs(a - j) - Math.abs(b - j))) { const A = get(i), p = P.get(i), m = M.get(i); if (!A || B.x0 !== A.x0 || B.y0 !== A.y0) continue; const v = moveOf(A, B, m, p, g); if (v.err > 12) break; g = v; v.B = B; v.score = v.err + 0.01 * Math.abs(i - j);
      const r = 25 * p.k + 5; if (rest.some(o => Math.abs(o.cx - p.cx - v.dx) < r + 25 * o.k + 4 && Math.abs(o.cy - p.cy - v.dy) < r + 25 * o.k + 4)) continue; // another star is there
      let bad = 0; for (let y = 0; y < A.h; y++) { const Yy = y + v.dy; for (let x = 0; x < A.w; x++) if (m[y * A.w + x] > 0 && (x + v.dx < 0 || Yy < 0 || x + v.dx > A.w - 1 || Yy > A.h - 1)) bad++; } if (bad > 3) continue; // outside what we have
      if (!best.has(i) || v.score < best.get(i).score - 0.1) best.set(i, v); } }
  for (const i of ks) { const A = get(i), p = P.get(i); if (!A || (T.faint && p.tail)) continue; const m = M.get(i), F = { ...A, Y: Float32Array.from(A.Y), U: Float32Array.from(A.U), V: Float32Array.from(A.V) }, w = A.w, h = A.h, mc = new Float32Array(w * h / 4), b1 = best.get(i);
    for (let y = 0; y < h / 2; y++) for (let x = 0; x < w / 2; x++) { const q = 2 * y * w + 2 * x; mc[y * w / 2 + x] = Math.max(m[q], m[q + 1], m[q + w], m[q + w + 1]); }
    const big = p.k * 48 > 15, ok = b1 && b1.err < (p.s > 0.45 ? 7 : 4.2), plain = T.faint && !m.some((v, q) => v > 0 && A.Y[q] < white - 40), how = T.faint ? (plain ? "near" : "undo") : ok ? "after" : p.tail || !big || !(p.s < 0.75) ? "near" : "undo";
    for (const [c, W, H, M, d] of [["Y", w, h, m, 1], ["U", w / 2, h / 2, mc, 2], ["V", w / 2, h / 2, mc, 2]]) { const X = F[c], N = new Float32Array(X.length);
      if (how === "after") { const B = b1.B[c], sc = b1.sc || 1, cx = (p.cx - A.x0) / d, cy = (p.cy - A.y0) / d; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const sx = sc === 1 ? x + 0.5 + b1.dx / d : cx + (x + 0.5 - cx) * sc + b1.dx / d, sy = sc === 1 ? y + 0.5 + b1.dy / d : cy + (y + 0.5 - cy) * sc + b1.dy / d; N[y * W + x] = pix(B, W, H, sx, sy); } }
      else if (how === "undo") { const s0 = p.s, wt = c === "Y" ? white : 128; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let a = 0; const px = (d * (x + 0.5) - (p.cx - A.x0)) / p.k, py = (d * (y + 0.5) - (p.cy - A.y0)) / p.k; if (Math.abs(px) < 27 && Math.abs(py) < 27) { const u = 0.6 * d / p.k; a = (starAt(px, py) * 2 + starAt(px + u, py) + starAt(px - u, py) + starAt(px, py + u) + starAt(px, py - u)) / 6 / FLAT * s0; if (T.faint) a *= clamp((A.Y[d * y * w + d * x] - white + 45) / 20, 0, 1); } N[y * W + x] = (X[y * W + x] - a * wt) / (1 - a); }
        // the edge is where a drawn star differs most from the exact shape: fill it from both sides
        const E = new Float32Array(N.length); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const px = (d * (x + 0.5) - (p.cx - A.x0)) / p.k, py = (d * (y + 0.5) - (p.cy - A.y0)) / p.k; if (Math.abs(px) > 28 || Math.abs(py) > 28) continue; const r = 2 * Math.max(1, 1 / p.k); let lo2 = 1, hi2 = 0; for (const [i2, j2] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) { const v = starAt(px + i2, py + j2); if (v < lo2) lo2 = v; if (v > hi2) hi2 = v; } if (hi2 - lo2 > 0.05) E[y * W + x] = 1; } if (!T.faint) smoothIn(N, E, W, H); }
      if (how !== "near") { const D = new Float32Array(X.length); for (let q = 0; q < D.length; q++) D[q] = X[q] - N[q]; smoothIn(D, M, W, H); for (let q = 0; q < D.length; q++) if (M[q] > 0) N[q] += how === "undo" ? 0 : D[q]; } // the same light as around it
      else { N.set(X); smoothIn(N, M, W, H); let g = 0, n = 0; for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) if (!(M[y * W + x] > 0)) { const v = X[y * W + x] - (X[y * W + x - 2] + X[y * W + x + 2]) / 2; g += v * v; n++; } g = Math.min(3, Math.sqrt(g / Math.max(1, n)) * 0.7); let sd = (i * 7919 + 13) >>> 0; for (let q = 0; q < N.length; q++) if (M[q] > 0) { sd = (sd * 1664525 + 1013904223) >>> 0; N[q] += (sd / 4294967296 - 0.5) * 2.4 * g; } } // with the picture's own grain
      for (let q = 0; q < X.length; q++) if (M[q] > 0) X[q] = X[q] + (N[q] - X[q]) * M[q]; }
    out.set(i, { x0: A.x0, y0: A.y0, w, h, Y: Uint8Array.from(F.Y, v => clamp(Math.round(v), 0, 255)), U: Uint8Array.from(F.U, v => clamp(Math.round(v), 0, 255)), V: Uint8Array.from(F.V, v => clamp(Math.round(v), 0, 255)), m, mc, how, err: b1 && b1.err, p }); }
  return out;
}
function putBack(F, R){ // only the star's own place, never the whole part
  for (const [c, M, d] of [["Y", R.m, 1], ["U", R.mc, 2], ["V", R.mc, 2]]) { const W = R.w / d, H = R.h / d, X = R.x0 / d, Y = R.y0 / d, fw = F.w / d; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (M[y * W + x] > 0) F[c][(Y + y) * fw + X + x] = R[c][y * W + x]; }
}

// ---- The whole plan for one video. V.each(from, to, fn) gives the frames in order as { w, h, Y, U, V } ----
async function makePlan(V, tick, tap, opts){
  const nowMs = () => typeof performance !== "undefined" ? performance.now() : Date.now(), tStart = nowMs();
  const timings = V.timings || (V.timings = {}), deepScan = !!(opts && opts.deepScan), signal = opts && opts.signal;
  const denom = Math.max(1, V.n || 1);
  const { fps, white } = V, job = V.job || ((name, ...a) => Promise.resolve(JOBS[name](...a))), room = async () => { throwIfAborted(signal); if (V.idle) await V.idle(); }; let W = V.watch;
  throwIfAborted(signal);
  if (!W) { const t0 = nowMs(); W = new Watcher(fps, white, job); await V.each(0, 1e9, async (F, i) => { throwIfAborted(signal); W.frame(F); await room(); await tick(clamp(0.5 * i / denom, 0, 0.5)); }); V.watch = await W.end(); timings.pass1Ms = Math.round(nowMs() - t0); }
  const tSt = nowMs();
  const st = tap && V.plan ? V.plan.stamps : stamps(W); let sd = tap ? [tap] : null;
  // which frames each stamp is in
  if (!tap || !V.plan) { const S = st.map(() => []), maps = st.map(t => ({ ...t, map: starMap(t.k, t.cx, t.cy, t.sharp) })); st.forEach((t, i) => { t.map = maps[i].map; });
    if (st.length) await V.each(0, 1e9, async (F, i) => { throwIfAborted(signal); st.forEach((t, j) => S[j].push(edges(F, t.map, t.mult, white))); if (i % 8 === 0) await tick(clamp(0.5 + 0.1 * i / denom, 0.5, 0.6)); });
    st.forEach((t, j) => { t.on = starFrames(S[j], fps); let top = -1; S[j].forEach((s, i) => { const v = s[0]; if (t.on[i] && v > top) { top = v; t.show = i; } }); }); }
  timings.stampsMs = Math.round(nowMs() - tSt);
  const stars = tap && V.plan ? V.plan.stars : [], R = tap && V.plan ? V.plan.fix : new Map();
  // a drawn star is followed through its shot (a long one in pieces) and repaired; ask(T) can still say no
  const tStars = nowMs();
  const todo = [], base = W.S / STAR_CFG.baseRes, at = (T, i) => T.tr.get(i) || T.dots.get(i);
  const run = async (sd, ask) => { for (let round = 0; sd.length && round < 600; round++) { throwIfAborted(signal); const s = sd.shift(); if (stars.some(T => { const p = at(T, s.i); return p && Math.hypot(p.cx - s.cx, p.cy - s.cy) < 8 + 14 * p.k; }) && !s.tap) continue;
    const [a, b] = shotOf(W, s.i), span = Math.round(fps * 2), lo = Math.max(a, s.i - span), hi = Math.min(b, s.i + span + 12), r = Math.ceil(62 * Math.max(s.k || 0, 0.6 * base)) + 40, parts = new Map();
    const x0 = clamp(even(s.cx - r), 0, Math.max(0, W.w - 2)), y0 = clamp(even(s.cy - r), 0, Math.max(0, W.h - 2));
    await V.each(lo, hi, async (F, i) => { throwIfAborted(signal); const p = cut(F, x0, y0, s.cx + r - x0, s.cy + r - y0); for (const t of st) if (t.on[i]) undo(p, t.map, t.on.fade ? t.mult * t.on.fade[i] : t.mult, white); parts.set(i, p); });
    const T = await job("follow", parts, s, s.dir > 0 ? s.i : lo, s.dir < 0 ? s.i + 1 : hi, white, W.w, W.h); if (!T) continue; T.seed = s; T.sure = s.sure; if (s.over ? !(life(T).off < 0.05) : ask && !s.more && !ask(T, a, b)) { V.no = (V.no || 0) + 1; continue; }
    const goOn = T.tr.size > 0 && ((T.more != null && T.to < b - 1) || (!(s.dir < 0) && T.to >= hi - 2 && hi < b)), goBack = T.tr.size > 0 && ((T.before != null && T.from > a) || (!(s.dir > 0) && T.from <= lo + 1 && lo > a)); T.more = goOn || s.dir < 0; T.before = goBack || s.dir > 0; // a side where another piece of the same star follows
    T.all = whole(T, lo, hi, fps); const ks = [...T.all.keys()], k0 = Math.min(...ks) - 22, k1 = Math.max(...ks) + 22; for (const i of parts.keys()) if (i < k0 || i > k1) parts.delete(i);
    stars.push(T); todo.push({ T, parts, lo, hi });
    if (goOn) sd.unshift({ ...T.tr.get(T.to), i: T.to + 1, sure: s.sure, more: 1, dir: 1 }); if (goBack) sd.unshift({ ...T.tr.get(T.from), i: T.from - 1, sure: s.sure, more: 1, dir: -1 });
    if (!tap && T.tr.size && !(s.dir > 0) && T.from === a && a > 0) sd.unshift({ ...T.tr.get(a), i: a - 1, sure: s.sure, over: 1, dir: -1 }); if (!tap && T.tr.size && !(s.dir < 0) && T.to === b - 1 && b < W.i) sd.unshift({ ...T.tr.get(b - 1), i: b, sure: s.sure, over: 1, dir: 1 }); // the same star on the other side of a cut
    await tick(0.8 + 0.1 * Math.min(1, round / 20)); } };
  if (tap) { // somebody pointed at a star that is left: {i, cx, cy}
    let G = null; await V.each(tap.i, tap.i + 1, async F => { G = { ...F, Y: F.Y.slice(), U: F.U.slice(), V: F.V.slice() }; for (const t of st) if (t.on[tap.i]) undo(G, t.map, t.on.fade ? t.mult * t.on.fade[tap.i] : t.mult, white); for (const z of R.get(tap.i) || []) putBack(G, z); });
    const r = 45 * base, near = lookEverywhere(G, white, true, { x0: tap.cx - r, y0: tap.cy - r, x1: tap.cx + r, y1: tap.cy + r }).filter(f => f.c > 0.9 && f.s > 0.08 && f.step > 2 && Math.hypot(f.cx - tap.cx, f.cy - tap.cy) < 14 * base + 20 * f.k).sort((a, b) => b.c - a.c)[0]; let done = false;
    // does a star stay at that place? Google's own place is tried first. Then it is taken off like a stamp
    const own = { cx: W.w - 120 * base, cy: W.h - 120 * base, k: base, s: FLAT, c: 1, own: 1 }, tries = []; if (Math.hypot(own.cx - tap.cx, own.cy - tap.cy) < 30 * base) tries.push(own); if (near && near.s < 0.68) tries.push(near);
    for (const q of tries) { if (done || st.some(t => t.on[tap.i] && Math.hypot(t.cx - q.cx, t.cy - q.cy) < 4 * base)) continue;
      const mult = clamp(q.s / FLAT, 0.3, 2.6), rad = Math.ceil(34 * q.k) + 4, qSharp = q.k > 1.2 ? detectSharp({ k: q.k, cx: q.cx, cy: q.cy, mult }, [cut(G, q.cx - rad, q.cy - rad, 2 * rad, 2 * rad, Float32Array)], white) : false;
      const t = { cx: q.cx, cy: q.cy, k: q.k, sharp: qSharp, mult, c: q.c, s: q.s, map: starMap(q.k, q.cx, q.cy, qSharp), show: tap.i }, S = []; await V.each(0, 1e9, async (F, i) => { throwIfAborted(signal); S.push(edges(F, t.map, t.mult, white)); });
      const on = starFrames(S, fps); let a = tap.i, b = tap.i; while (a > 0 && on[a - 1]) a--; while (b < on.length - 1 && on[b + 1]) b++; const z = S.slice(a, b + 1).reduce((o, s) => [o[0] + s[0], o[1] + s[1], o[2] + s[2]], [0, 0, 0]), size = z[0] / (z[1] + 1e-6), fit = z[0] / Math.sqrt(z[1] * z[2] + 1e-6);
      if (on[tap.i] && (b - a > fps * 1.5 || b - a > on.length * 0.8) && size > 0.65 && size < 1.5 && fit > (q.own ? 0.35 : 0.6)) { t.on = on; st.push(t); done = true; } }
    if (!done && near) await run([{ ...near, i: tap.i, tap: 1 }], T => { const e = life(T); return e.best > 0.96 && e.low > 0.85; }); // a careless tap on something else changes nothing
    if (!done && !near && stars.length) await run([{ cx: tap.cx, cy: tap.cy, i: tap.i, tap: 1 }]); } // a last dot of a drawn star
  else { await run(seeds(W, st), T => T.seed.corner && usualPlace(T.seed, W.w, W.h) === "place" || life(T).off < 0.12 + 6 / life(T).step ** 2);
    const own = st.find(t => Math.hypot(W.w - t.cx - 120 * base, W.h - t.cy - 120 * base) < 3 * base); // only a video with Google's own stamp can have the next one
    for (let z = 0; (own || deepScan) && z < W.cuts.length; z++) { const lo = W.cuts[z], hi = Math.min(shotOf(W, lo)[1], lo + Math.round(fps * 2)), cx = W.w - 91 * base, cy = W.h - 85 * base, r = 150 * base; if ((own && !own.on[lo]) || hi - lo < 6 || stars.some(T => [0, 1, 2, 3, 4].some(j => { const p = at(T, lo + j); return p && Math.hypot(p.cx - cx, p.cy - cy) < 20 * base; }))) continue;
      const x0 = even(cx - r), y0 = even(cy - r), parts = new Map(); await V.each(lo, hi, async (F, i) => { throwIfAborted(signal); const p = cut(F, x0, y0, W.w - x0, W.h - y0); for (const t of st) if (t.on[i]) undo(p, t.map, t.on.fade ? t.mult * t.on.fade[i] : t.mult, white); parts.set(i, p); });
      const T = await job("faint", parts, lo, hi, white, W.w, W.h); if (V.say3) V.say3(T); if (!T || T.no) continue; T.seed = { ...T.first, i: lo, faint: 1 }; T.sure = 1; T.all = whole(T, lo, hi, fps); stars.push(T); todo.push({ T, parts, lo, hi }); }
    if (stars.length || deepScan) { // the video model has seen a star here (or deepScan requested), look for twinkling copies anywhere
      const tCopy = nowMs();
      const like = stars.length ? stars.map(T => T.seed.faint ? 0.35 : life(T).s) : [FLAT], more = [];
      const wait = []; await V.each(0, 1e9, async (F, i) => { throwIfAborted(signal); if (i % 3) return; const buf = F.buf ? F.buf.slice() : null, n = F.w * F.h; const G = buf ? { x0: 0, y0: 0, w: F.w, h: F.h, Y: buf.subarray(0, n), U: buf.subarray(n, n * 1.25), V: buf.subarray(n * 1.25), _transfer: [buf.buffer] } : { ...F, Y: F.Y.slice(), U: F.U.slice(), V: F.V.slice() }; for (const t of st) if (t.on[i]) undo(G, t.map, t.on.fade ? t.mult * t.on.fade[i] : t.mult, white);
        wait.push(job("scanCopy", G, white).then(l => { for (const f of l) more.push({ ...f, i }); })); await room(); await tick(clamp(0.6 + 0.2 * i / denom, 0.6, 0.8)); }); await Promise.all(wait); V.more = more.length; timings.scanCopyMs = Math.round(nowMs() - tCopy);
      const close = (f, d) => like.some(v => Math.abs(v - f.s) < d), full = more.filter(f => f.part >= 0.4 && close(f, 0.25)), tips = more.filter(f => f.part < 0.4 && close(f, 0.17) && f.k * 48 < 0.1 * W.S);
      await run(best(full), T => { if (V.say) V.say(T, like); const e = life(T); return e.best > 0.985 && e.off < (e.low > 0.94 ? 0.052 : 0.034) + 3 / e.step ** 2 && e.n >= 2 && like.some(v => Math.abs(v - e.s) < 0.17); });
      // only a tip is seen, the rest is outside the picture: a lone white spot at the edge that comes and goes within a second or so
      if (stars.length) await run(best(tips).map(f => ({ cx: clamp(f.cx, 4 * base, W.w - 4 * base), cy: clamp(f.cy, 4 * base, W.h - 4 * base), i: f.i, tap: 1, s: f.s })), (T, a, b) => { const ks = [...T.dots.keys()], p = Math.min(...ks), q = Math.max(...ks); if (V.say2) V.say2(T, p, q); return ks.length > 4 && q - p < fps * 1.4 && (p > a || a === 0) && q < b - 1; }); } }
  timings.starsMs = Math.round(nowMs() - tStars);
  const tRep = nowMs();
  for (const { T, parts, lo, hi } of todo) { throwIfAborted(signal); for (const o of stars) if (o !== T && o.fix) for (const [i, z] of o.fix) { const p = parts.get(i); if (p && z.x0 < p.x0 + p.w && z.y0 < p.y0 + p.h && z.x0 + z.w > p.x0 && z.y0 + z.h > p.y0) overlay(p, z); }
    T.fix = await job("repair", parts, { tr: T.tr, dots: T.dots, more: T.more, before: T.before, from: T.from, to: T.to, faint: T.seed.faint }, lo, hi, white, fps, stars.filter(o => o !== T && !o.fix).map(o => o.all)); for (const [i, z] of T.fix) { z.owner = T; if (!R.has(i)) R.set(i, []); R.get(i).push(z); } await tick(0.9 + 0.1 * stars.indexOf(T) / Math.max(1, stars.length)); }
  timings.repairMs = Math.round(nowMs() - tRep);
  timings.planMs = Math.round(nowMs() - tStart);
  return V.plan = { stamps: st, stars, fix: R, cuts: W.cuts };
}
function overlay(p, z){ for (const [c, M, d] of [["Y", z.m, 1], ["U", z.mc, 2], ["V", z.mc, 2]]) { const W = z.w / d, H = z.h / d, ox = (z.x0 - p.x0) / d, oy = (z.y0 - p.y0) / d, pw = p.w / d, ph = p.h / d; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const X = x + ox, Y = y + oy; if (M[y * W + x] > 0 && X >= 0 && Y >= 0 && X < pw && Y < ph) p[c][Y * pw + X] = z[c][y * W + x]; } } }
function cleanFrame(F, i, plan, white){ // everything off one whole frame, in place
  for (const t of plan.stamps) if (t.on[i]) undo(F, t.map, t.on.fade ? t.mult * t.on.fade[i] : t.mult, white);
  for (const z of plan.fix.get(i) || []) putBack(F, z);
}

// When loaded as a Web Worker, expose JOBS over postMessage.
if (typeof self !== "undefined" && typeof importScripts === "function" && typeof document === "undefined") {
  self.onmessage = e => {
    const [id, name, a] = e.data;
    try {
      self.postMessage([id, JOBS[name](...a)]);
    } catch (x) {
      self.postMessage([id, null, String((x && x.stack) || x)]);
    }
  };
}