/**
 * Image registry. Sizes, available widths and loading colours come from
 * media-sizes.json, written by scripts/prepare-images.py. Focal points are
 * set here by hand, in fractions of each image: `focus` keeps the jewel in
 * frame whenever an image is cropped to fit, and the named points drive the
 * spotlights, camera moves and loupe.
 */
import sizes from "./media-sizes.json";

export type FocalPoint = { x: number; y: number };
export type MediaKey = keyof typeof sizes;

export type Media = {
  key: MediaKey;
  width: number;
  height: number;
  widths: number[];
  /** Colour shown while the image loads; sampled from the photograph. */
  tone: string;
  /** Where to anchor the image when a frame crops it. */
  focus: FocalPoint;
  focal: Record<string, FocalPoint>;
};

const P = (x: number, y: number): FocalPoint => ({ x, y });

/** Focus (ring centre) and named points for each image. */
const FOCAL: Record<MediaKey, { focus: FocalPoint; points?: Record<string, FocalPoint> }> = {
  ar002401: { focus: P(0.5, 0.48), points: { stone: P(0.42, 0.25) } },
  ar002402: { focus: P(0.5, 0.58), points: { stone: P(0.5, 0.56) } },
  es004001: { focus: P(0.53, 0.64), points: { stone: P(0.52, 0.58) } },
  es004002: { focus: P(0.5, 0.5), points: { stone: P(0.48, 0.3) } },
  es004003: { focus: P(0.5, 0.6), points: { stone: P(0.51, 0.538) } },
  es004004: { focus: P(0.47, 0.56), points: { stone: P(0.46, 0.46) } },
  es004005: { focus: P(0.5, 0.56), points: { stone: P(0.506, 0.515) } },
  es004006: { focus: P(0.49, 0.6), points: { stone: P(0.48, 0.55) } },
  es004007: { focus: P(0.5, 0.61), points: { stone: P(0.5, 0.6) } },
  es004008: { focus: P(0.48, 0.65), points: { stone: P(0.48, 0.63) } },
  es004009: { focus: P(0.48, 0.68), points: { stone: P(0.5, 0.65) } },
  es004010: { focus: P(0.48, 0.54), points: { stone: P(0.47, 0.48) } },
  es004011: { focus: P(0.54, 0.64), points: { stone: P(0.54, 0.6) } },
  es004012: { focus: P(0.5, 0.57), points: { stone: P(0.5, 0.52) } },
  es004013: { focus: P(0.5, 0.49), points: { stone: P(0.5, 0.49) } },
  es004014: { focus: P(0.5, 0.57), points: { stone: P(0.5, 0.52) } },
  es004015: { focus: P(0.48, 0.53), points: { stone: P(0.48, 0.5) } },
  es004016: { focus: P(0.5, 0.6), points: { stone: P(0.48, 0.5) } },
  gr003001: { focus: P(0.5, 0.57), points: { star: P(0.499, 0.636), stamp: P(0.386, 0.458) } },
  gr003002: {
    focus: P(0.485, 0.6),
    points: { stone: P(0.485, 0.695), engraving: P(0.485, 0.42), pearLeft: P(0.423, 0.586), pearRight: P(0.547, 0.586) },
  },
  gr003003: { focus: P(0.48, 0.5), points: { stone: P(0.37, 0.54) } },
  // Chapter crops (coordinates are fractions of the crop)
  "es004005-stage": {
    focus: P(0.5, 0.5),
    points: { stone: P(0.507, 0.47), halo: P(0.667, 0.51), band: P(0.31, 0.64) },
  },
  "es004006-stage": { focus: P(0.48, 0.5), points: { stone: P(0.476, 0.492) } },
  "es004006-stone": { focus: P(0.5, 0.5) },
  "es004006-side": { focus: P(0.5, 0.5) },
};

const entries = (Object.keys(sizes) as MediaKey[]).map((key): [MediaKey, Media] => {
  const s = sizes[key];
  const f = FOCAL[key];
  return [key, { key, width: s.width, height: s.height, widths: s.widths, tone: s.tone, focus: f.focus, focal: { focus: f.focus, ...f.points } }];
});

export const media = Object.fromEntries(entries) as Record<MediaKey, Media>;
