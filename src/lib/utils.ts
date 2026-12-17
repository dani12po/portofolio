export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
