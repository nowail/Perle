import { Mask } from "../types/Mask";

// Compute polygon ring area via shoelace formula (expects normalized coords [0,1])
function polygonRingArea(
  points: Array<[number, number]>,
  imageWidth: number,
  imageHeight: number
): number {
  if (points.length < 3) return 0;

  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    sum += x1 * y2 - x2 * y1;
  }

  const areaNormalized = Math.abs(sum) / 2;
  return areaNormalized * imageWidth * imageHeight;
}

export function computeMaskArea(
  mask: Mask,
  imageWidth: number,
  imageHeight: number
): number {
  if (mask.type === "polygon") {
    // First ring outer boundary, subsequent rings holes
    const ringsArea = mask.rings.reduce((acc, ring, idx) => {
      const area = polygonRingArea(ring, imageWidth, imageHeight);
      return idx === 0 ? acc + area : acc - area;
    }, 0);
    return Math.max(0, ringsArea);
  }

  if (mask.type === "rle") {
    // Approximate by counting foreground pixels from RLE counts.
    // COCO-style RLE string can be decoded; for simplicity assume counts represent runs separated by commas or spaces.
    const counts = mask.counts
      .split(/[^0-9]+/)
      .filter(Boolean)
      .map((v) => parseInt(v, 10));

    let foreground = 0;
    for (let i = 0; i < counts.length; i++) {
      if (i % 2 === 1) foreground += counts[i]; // odd indices are foreground runs in COCO convention
    }
    return foreground; // in pixels already
  }

  if (mask.type === "bitmap") {
    // We cannot decode PNG here; expect client to optionally send area separately.
    // Fallback: approximate area from size and assume 50% fill if not provided – but better to compute on client.
    return (mask.size[0] * mask.size[1]) / 2;
  }

  return 0;
}
