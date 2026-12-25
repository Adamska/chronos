const TIME_SHARE = 0.45;

export function stepPositions(years: readonly number[]): readonly number[] {
  const count = years.length;
  if (count < 2) return years.map(() => 0);
  const gaps = years.slice(1).map((year, index) => Math.sqrt(Math.max(0, year - (years[index] ?? year))));
  const total = gaps.reduce((sum, gap) => sum + gap, 0) || 1;
  let position = 0;
  const positions = [0];
  gaps.forEach((gap) => {
    position += (1 - TIME_SHARE) / (count - 1) + (gap / total) * TIME_SHARE;
    positions.push(position);
  });
  const last = positions[count - 1] || 1;
  return positions.map((value) => value / last);
}
