// Mask type definitions for segmentation masks

export interface PolygonMask {
  type: "polygon";
  rings: Array<Array<[number, number]>>; // Array of rings; first is outer boundary, subsequent are holes
}

export interface RleMask {
  type: "rle";
  size: [number, number]; // [height, width]
  counts: string; // COCO-style RLE string
}

export interface BitmapMask {
  type: "bitmap";
  size: [number, number]; // [height, width]
  data: string; // base64-encoded PNG (single-channel mask)
}

export type Mask = PolygonMask | RleMask | BitmapMask;

export interface BBox {
  x: number;
  y: number;
  width: number;
  height: number;
}
