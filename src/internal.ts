export type Size = "xsmall" | "small" | "medium" | "large";

export function classes(base: string, extra?: string) {
  return extra ? base + " " + extra : base;
}
