export const PAPER_ASPECT_RATIO = 4 / 3;

export const paperWidth = (width: number, height: number) => Math.min(width * 0.82, height * 0.75 * PAPER_ASPECT_RATIO);
