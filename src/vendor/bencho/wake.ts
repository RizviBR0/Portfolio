// ASCII wake by Lorenzo Cabra, Bencho (MIT). See LICENSE in this directory.
export const W = 360;
export const H = 240;
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* lightest to densest; the first is always a blank */
export const RAMPS: Record<string, string[]> = {
  Classic: [" ", ".", ":", "-", "=", "+", "*", "#", "%", "@"],
  Blocks: [" ", "·", "░", "▒", "▓", "█"],
  Dots: [" ", "·", "•", "●"],
  Binary: [" ", ".", ":", "0", "1"],
};

/* ── the shape: a cube, seen corner on ──────────────────────
   A solid, perfectly symmetric shape: three faces of an isometric
   cube make a hexagon, lit from above so each face has its own
   strength — the top brightest, the left in half light, the right
   in shade — with a little gradient across each for depth and a
   crisp line where two faces meet. Returns the dot size directly,
   0 to 1, so the halftone is dense right to the outline.

   The dots are the ink, so which face is dense depends on the page:
   on dark the dots are light and the lit top is the dense one; on
   light they are dark, so it is printed like a halftone — the lit top
   sparse, the shaded side dense. `lit` is the dot size for a face's
   light: the same value, read the right way round for the page. */
const CUBE = 112;
export function cube(x: number, y: number, dark: boolean) {
  /* no face lighter than a third of a full dot: the faintest still
     reads as a face, and is still a field the wake can write on */
  const lit = (v: number) => 0.35 + 0.65 * clamp(dark ? v : 1.09 - v, 0, 1);
  const R = CUBE;
  const c = Math.cos(Math.PI / 6) * R, h = R / 2;
  /* the corners: top, upper right, bottom, lower left, upper left; the middle is 0,0 */
  const T = [0, -R], UR = [c, -h], B = [0, R], LL = [-c, h], UL = [-c, -h];
  /* where (x, y) sits in a face spanned from o along a and b: s, t in 0..1 when inside */
  const along = (o: number[], p: number[], q: number[]) => {
    const ax = p[0] - o[0], ay = p[1] - o[1], bx = q[0] - o[0], by = q[1] - o[1];
    const dx = x - o[0], dy = y - o[1];
    const det = ax * by - ay * bx;
    return [(dx * by - dy * bx) / det, (ax * dy - ay * dx) / det];
  };
  const inside = ([s, t]: number[]) => s >= 0 && s <= 1 && t >= 0 && t <= 1;
  /* the seams: a bright line where two faces meet, and the outline */
  const seam = (v: number) => (v < 0.045 ? 1 : 0);
  const top = along(T, UR, UL);
  if (inside(top)) {
    const [s, t] = top;
    return seam(1 - s) || seam(1 - t) ? 1 : lit(0.96 - 0.1 * (s + t) / 2);
  }
  const left = along(UL, [0, 0], LL);
  if (inside(left)) {
    const [s, t] = left;
    return seam(s) ? 1 : lit(0.56 - 0.12 * t);
  }
  const right = along([0, 0], UR, B);
  if (inside(right)) {
    const [s, t] = right;
    return seam(s) || seam(t) ? 1 : lit(0.13 - 0.05 * s);
  }
  return 0;
}

/* a stable 0..1 per cell per deal, so the shimmer is noise that
   holds for a few frames rather than flicker every frame */
export function hash(k: number, n: number) {
  let h = (k * 374761393 + n * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
