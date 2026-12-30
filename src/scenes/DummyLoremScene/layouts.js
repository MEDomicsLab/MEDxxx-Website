import content from "./content.json";

export const KINDS = ["dataset", "split", "model", "train", "analysis"];

export const EDGES = [
  [0, 1],
  [1, 2],
  [2, 5],
  [5, 6],
  [1, 3],
  [3, 5],
  [1, 4],
  [4, 5],
];

export const COLUMNS = [0, 1, 2, 2, 2, 3, 4];

export const LAYOUTS = {
  wide: {
    width: 928,
    height: 656,
    across: true,
    nodeWidth: 130,
    rail: { width: 128, height: 656 },
    chip: { width: 112, height: 30, icon: 6, text: 26, size: 10.5 },
    chips: KINDS.map((_, index) => [8, 40 + index * 40]),
    canvas: { x: 128, y: 0, width: 800, height: 656 },
    zones: [
      { x: 140, y: 36, width: 304, height: 298 },
      { x: 458, y: 36, width: 304, height: 298 },
    ],
    captions: [51, 51],
    nodes: [
      [150, 154],
      [304, 171],
      [468, 154],
      [468, 62],
      [468, 246],
      [622, 171],
      [784, 154],
    ],
    run: [888, 4],
    panel: { x: 140, y: 346, width: 776, height: 298 },
    action: { save: 150, generate: 84, height: 22, size: 10 },
    folded: { y: 238, row: 30, size: 12 },
    start: [728, 600],
  },
  compact: {
    width: 360,
    height: 646,
    across: false,
    nodeWidth: 110,
    rail: { width: 360, height: 44 },
    chip: { width: 67, height: 28, icon: 4, text: 22, size: 9.5 },
    chips: KINDS.map((_, index) => [4 + index * 71, 8]),
    canvas: { x: 0, y: 44, width: 360, height: 602 },
    zones: [
      { x: 6, y: 52, width: 308, height: 108 },
      { x: 6, y: 170, width: 348, height: 178 },
    ],
    captions: [67, 338],
    nodes: [
      [28, 74],
      [184, 91],
      [125, 194],
      [9, 194],
      [241, 194],
      [125, 294],
      [125, 362],
    ],
    run: [324, 52],
    panel: { x: 8, y: 452, width: 344, height: 184 },
    action: { save: 96, generate: 68, height: 18, size: 8.5 },
    folded: { y: 136, row: 24, size: 11 },
    start: [300, 600],
  },
};

export const nodeHeight = (index) => (content.nodes[index].field ? 78 : 44);

const sideways = (layout, index, side) => layout.across || index === (side === "out" ? 0 : 1);

export function handleOffset(layout, index, side) {
  const height = nodeHeight(index);
  const far = side === "out";
  return sideways(layout, index, side)
    ? [far ? layout.nodeWidth : 0, height / 2]
    : [layout.nodeWidth / 2, far ? height : 0];
}

export function handle(layout, index, side) {
  const [x, y] = layout.nodes[index];
  const [dx, dy] = handleOffset(layout, index, side);
  return [x + dx, y + dy];
}

export function edgePath(layout, edge, end = handle(layout, edge[1], "in")) {
  const [ax, ay] = handle(layout, edge[0], "out");
  const [bx, by] = end;
  if (sideways(layout, edge[0], "out")) {
    const bend = Math.max(layout.across ? 36 : 18, Math.abs(bx - ax) * 0.5);
    return `M${ax} ${ay}C${ax + bend} ${ay} ${bx - bend} ${by} ${bx} ${by}`;
  }
  const bend = Math.max(18, Math.abs(by - ay) * 0.5);
  return `M${ax} ${ay}C${ax} ${ay + bend} ${bx} ${by - bend} ${bx} ${by}`;
}
