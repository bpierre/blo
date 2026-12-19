import type { BloImage } from "blo";

export function paintBlockie(
  ctx: Pick<CanvasRenderingContext2D, "fillStyle" | "fillRect">,
  [pixels, palette]: BloImage,
  left: number,
  top: number,
) {
  for (const [index, [h, s, l]] of palette.entries()) {
    ctx.fillStyle = `hsl(${h} ${s}% ${l}%)`;
    if (index === 0) {
      ctx.fillRect(left, top, 8, 8);
      continue;
    }
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] !== index) continue;
      // Paint adjacent pixels together, joining runs that meet at the mirror.
      const x = i % 4;
      const y = Math.floor(i / 4);
      let end = x + 1;
      while (end < 4 && pixels[i + 1] === index) {
        i++;
        end++;
      }
      if (end === 4) {
        ctx.fillRect(left + x, top + y, 8 - 2 * x, 1);
      } else {
        ctx.fillRect(left + x, top + y, end - x, 1);
        ctx.fillRect(left + 8 - end, top + y, end - x, 1);
      }
    }
  }
}
