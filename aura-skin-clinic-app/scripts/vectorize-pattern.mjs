import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const sourcePath = fileURLToPath(new URL("../public/Pattern.png", import.meta.url));
const outputPath = new URL("../public/Pattern.svg", import.meta.url);
const traceWidth = 1264;

const { data, info } = await sharp(sourcePath)
  .resize({ width: traceWidth })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const foreground = new Uint8Array(width * height);

for (let index = 0; index < width * height; index += 1) {
  const offset = index * channels;
  const red = data[offset];
  const green = data[offset + 1];
  const blue = data[offset + 2];
  const distanceFromWhite = 765 - red - green - blue;
  const warmLine = red > blue && green > blue;
  foreground[index] = warmLine && distanceFromWhite > 38 ? 1 : 0;
}

const edges = [];
const outgoing = new Map();
const pointKey = (x, y) => `${x},${y}`;
const isForeground = (x, y) =>
  x >= 0 && x < width && y >= 0 && y < height && foreground[y * width + x] === 1;

function addEdge(startX, startY, endX, endY, direction) {
  const edge = { startX, startY, endX, endY, direction, used: false };
  const edgeIndex = edges.push(edge) - 1;
  const key = pointKey(startX, startY);
  const candidates = outgoing.get(key) ?? [];
  candidates.push(edgeIndex);
  outgoing.set(key, candidates);
}

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    if (!isForeground(x, y)) continue;
    if (!isForeground(x, y - 1)) addEdge(x, y, x + 1, y, 0);
    if (!isForeground(x + 1, y)) addEdge(x + 1, y, x + 1, y + 1, 1);
    if (!isForeground(x, y + 1)) addEdge(x + 1, y + 1, x, y + 1, 2);
    if (!isForeground(x - 1, y)) addEdge(x, y + 1, x, y, 3);
  }
}

function chooseNextEdge(candidateIndexes, previousDirection) {
  const turnPriority = [1, 0, 3, 2];
  return candidateIndexes
    .filter((index) => !edges[index].used)
    .sort((leftIndex, rightIndex) => {
      const leftTurn = (edges[leftIndex].direction - previousDirection + 4) % 4;
      const rightTurn = (edges[rightIndex].direction - previousDirection + 4) % 4;
      return turnPriority.indexOf(leftTurn) - turnPriority.indexOf(rightTurn);
    })[0];
}

function removeCollinearPoints(points) {
  if (points.length < 4) return points;
  const simplified = [];
  for (let index = 0; index < points.length; index += 1) {
    const previous = points[(index - 1 + points.length) % points.length];
    const current = points[index];
    const next = points[(index + 1) % points.length];
    const sameVertical = previous.x === current.x && current.x === next.x;
    const sameHorizontal = previous.y === current.y && current.y === next.y;
    if (!sameVertical && !sameHorizontal) simplified.push(current);
  }
  return simplified;
}

const contours = [];

for (let edgeIndex = 0; edgeIndex < edges.length; edgeIndex += 1) {
  if (edges[edgeIndex].used) continue;
  const firstEdge = edges[edgeIndex];
  const startKey = pointKey(firstEdge.startX, firstEdge.startY);
  const points = [{ x: firstEdge.startX, y: firstEdge.startY }];
  let currentIndex = edgeIndex;

  while (currentIndex !== undefined) {
    const current = edges[currentIndex];
    current.used = true;
    points.push({ x: current.endX, y: current.endY });
    const endKey = pointKey(current.endX, current.endY);
    if (endKey === startKey) break;
    currentIndex = chooseNextEdge(outgoing.get(endKey) ?? [], current.direction);
  }

  if (points.length >= 4) {
    points.pop();
    const simplified = removeCollinearPoints(points);
    if (simplified.length >= 3) contours.push(simplified);
  }
}

const midpoint = (first, second) => ({
  x: (first.x + second.x) / 2,
  y: (first.y + second.y) / 2,
});

const formatCoordinate = (value) => Number.isInteger(value) ? value : value.toFixed(1);

const pathData = contours
  .map((points) => {
    const start = midpoint(points.at(-1), points[0]);
    const curves = points.map((point, index) => {
      const end = midpoint(point, points[(index + 1) % points.length]);
      return `Q${formatCoordinate(point.x)} ${formatCoordinate(point.y)} ${formatCoordinate(end.x)} ${formatCoordinate(end.y)}`;
    });
    return `M${formatCoordinate(start.x)} ${formatCoordinate(start.y)}${curves.join("")}Z`;
  })
  .join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Skin and beauty line-art pattern"><path fill="#d9b98d" fill-rule="evenodd" d="${pathData}"/></svg>\n`;

await writeFile(outputPath, svg);
console.log(`Created ${outputPath.pathname} with ${contours.length} vector contours.`);
