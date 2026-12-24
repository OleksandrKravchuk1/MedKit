/** A value of 0 stands for an empty field (all steppers have min >= 1). */
export function stepValue(
  value: number,
  delta: 1 | -1,
  min: number,
  max: number,
): number {
  return Math.min(max, Math.max(min, value + delta));
}

export function canStep(
  value: number,
  delta: 1 | -1,
  min: number,
  max: number,
): boolean {
  return delta < 0 ? value !== min : value < max;
}
