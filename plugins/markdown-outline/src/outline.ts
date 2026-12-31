export function headingDepths(levels: number[]) {
  const ancestors: number[] = [];
  return levels.map((level) => {
    while (ancestors.length && ancestors.at(-1)! >= level) ancestors.pop();
    ancestors.push(level);
    return ancestors.length - 1;
  });
}

// Read only the positions needed to find the last heading above the reading line.
export function currentHeading(count: number, top: (index: number) => number, line: number) {
  let low = 0;
  let high = count;
  while (low < high) {
    const mid = (low + high) >>> 1;
    if (top(mid) <= line) low = mid + 1;
    else high = mid;
  }
  return Math.max(0, low - 1);
}
