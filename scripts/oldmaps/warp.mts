export type Anchor = readonly [lon: number, lat: number, x: number, y: number];
export type Placement = (lon: number, lat: number) => readonly [x: number, y: number];

const RAD = Math.PI / 180;

export function ovalPlacement(centreLon: number, centreX: number, equatorY: number, scale: number): Placement {
  return (lon, lat) => {
    const turn = ((((lon - centreLon + 180) % 360) + 360) % 360) - 180;
    const lambda = Math.max(1e-6, Math.abs(turn) * RAD);
    const y = lat * RAD;
    const half = Math.PI / 2;
    const bow = ((half * half) / lambda + lambda) / 2;
    const reach = lambda < half ? lambda - bow + Math.sqrt(Math.max(0, bow * bow - y * y)) : Math.sqrt(Math.max(0, half * half - y * y)) + lambda - half;
    return [centreX + Math.sign(turn || 1) * reach * scale, equatorY - y * scale];
  };
}

const kernel = (squared: number): number => (squared === 0 ? 0 : squared * Math.log(squared));

function solve(matrix: number[][], right: number[][]): number[][] {
  const size = matrix.length;
  for (let column = 0; column < size; column += 1) {
    let pivot = column;
    for (let row = column + 1; row < size; row += 1) if (Math.abs(matrix[row]![column]!) > Math.abs(matrix[pivot]![column]!)) pivot = row;
    [matrix[column], matrix[pivot]] = [matrix[pivot]!, matrix[column]!];
    [right[column], right[pivot]] = [right[pivot]!, right[column]!];
    for (let row = 0; row < size; row += 1) {
      if (row === column) continue;
      const factor = matrix[row]![column]! / matrix[column]![column]!;
      if (factor === 0) continue;
      for (let cell = column; cell < size; cell += 1) matrix[row]![cell]! -= factor * matrix[column]![cell]!;
      right[row] = right[row]!.map((value, index) => value - factor * right[column]![index]!);
    }
  }
  return right.map((values, row) => values.map((value) => value / matrix[row]![row]!));
}

export function anchoredPlacement(anchors: readonly Anchor[], stiffness: number): Placement {
  const count = anchors.length;
  const matrix = Array.from({ length: count + 3 }, () => new Array<number>(count + 3).fill(0));
  anchors.forEach(([lon, lat], row) => {
    anchors.forEach(([otherLon, otherLat], column) => {
      matrix[row]![column] = kernel((lon - otherLon) ** 2 + (lat - otherLat) ** 2) + (row === column ? stiffness : 0);
    });
    [1, lon, lat].forEach((value, index) => {
      matrix[row]![count + index] = value;
      matrix[count + index]![row] = value;
    });
  });
  const weights = solve(matrix, [...anchors.map(([, , x, y]) => [x, y]), [0, 0], [0, 0], [0, 0]]);
  return (lon, lat) => {
    const total = [0, 0];
    for (let axis = 0; axis < 2; axis += 1) {
      let value = weights[count]![axis]! + weights[count + 1]![axis]! * lon + weights[count + 2]![axis]! * lat;
      anchors.forEach(([otherLon, otherLat], index) => {
        value += weights[index]![axis]! * kernel((lon - otherLon) ** 2 + (lat - otherLat) ** 2);
      });
      total[axis] = value;
    }
    return [total[0]!, total[1]!];
  };
}
