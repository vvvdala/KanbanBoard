import { generateKeyBetween } from "fractional-indexing";

export function generateNextPosition(lastPosition) {
  return generateKeyBetween(lastPosition ?? null, null);
}
