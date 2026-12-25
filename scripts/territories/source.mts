export interface BorderSource {
  readonly names: readonly string[];
  readonly from?: number;
  readonly to?: number;
  readonly clip?: number;
}

export const source = (names: string, options: Omit<BorderSource, "names"> = {}): BorderSource => ({ names: names.split("|"), ...options });
