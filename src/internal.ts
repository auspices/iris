/** Inherited control scale. Use small for compact screens and large for Eos sizing. */
export type Size = "xsmall" | "small" | "medium" | "large";

export function classes(base: string, extra?: string) {
  return extra ? base + " " + extra : base;
}
