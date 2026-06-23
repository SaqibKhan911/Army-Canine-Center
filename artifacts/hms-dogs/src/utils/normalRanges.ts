export interface NormalRange {
  min?: number;
  max?: number;
}

export function isOutOfRange(value: string | number | undefined, range: NormalRange): boolean {
  if (value === undefined || value === "" || value === null) return false;
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return false;
  if (range.min !== undefined && num < range.min) return true;
  if (range.max !== undefined && num > range.max) return true;
  return false;
}

export const abnormalInput =
  "border-red-500 bg-red-500/10 focus-visible:ring-red-500/40 text-red-400 placeholder:text-red-400/50";

export const abnormalSelect =
  "border-red-500 bg-red-500/10 text-red-400";

export const abnormalLabel =
  "text-red-400";

export const abnormalDesc =
  "text-red-400 font-semibold";
