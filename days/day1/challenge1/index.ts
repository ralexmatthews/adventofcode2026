import fs from "node:fs";
import path from "node:path";

const dirname = import.meta.url.replace("file://", "");

const inputPath = path.join(dirname, "../input.txt");
const input = fs.readFileSync(inputPath, "utf-8").trim();

const numbers = input.split("\n").map((v) => Number(v));

const counts = numbers.reduce<Record<number, number>>(
  (acc, num) => ({ ...acc, [num]: (acc[num] ?? 0) + 1 }),
  {},
);

type NumberTuple = [number, number];

const countsArray = Object.entries(counts)
  .map(([k, v]): NumberTuple => [Number(k), v])
  .sort(([, a], [, b]) => a - b);

const maxCount = (list: NumberTuple[]) =>
  list.reduce<NumberTuple>(
    (acc, cur) => (cur[1] > acc[1] ? cur : acc),
    list[0],
  );

const [max] = maxCount(countsArray);
const [nextMax] = maxCount([...countsArray].filter(([num]) => num !== max));
const [lastMax] = maxCount(
  [...countsArray].filter(([num]) => num !== max && num !== nextMax),
);

console.log(max, nextMax, lastMax);
console.log(max * nextMax * lastMax);
