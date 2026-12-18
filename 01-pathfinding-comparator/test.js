// 실행: node test.js
const assert = require('assert');
const { createSearch } = require('./pathfinder');

const run = (grid, cols, s, t, algo, w) => {
  const r = createSearch(grid, cols, s, t, algo, w);
  while (!r.done) r.step();
  return r;
};

// 10x10 빈 맵: 최단 경로 = 19칸(노드 수), A*는 Dijkstra보다 적게 탐색
let grid = new Uint8Array(100);
const res = {};
for (const a of ['astar', 'dijkstra', 'greedy', 'bfs']) res[a] = run(grid, 10, 0, 99, a, 1);
for (const a of ['astar', 'dijkstra', 'bfs']) assert.strictEqual(res[a].path.length, 19, a);
assert(res.astar.expanded < res.dijkstra.expanded);

// 미로: 가운데 세로벽 (맨 아래만 뚫림) → 최적 알고리즘들은 같은 길이
grid = new Uint8Array(100);
for (let r = 0; r < 9; r++) grid[r * 10 + 5] = 1;
const lens = ['astar', 'dijkstra', 'bfs'].map(a => run(grid, 10, 0, 9, a, 1).path.length);
assert(lens.every(l => l === lens[0]), lens.join());
assert(run(grid, 10, 0, 9, 'astar', 3).path.length >= lens[0]); // 가중 A*는 최적 보장 X

// 막힌 목표 → 경로 없음
grid = new Uint8Array(100);
grid[98] = grid[89] = 1;
for (const a of ['astar', 'dijkstra', 'greedy', 'bfs']) assert.strictEqual(run(grid, 10, 0, 99, a, 1).found, false, a);

console.log('OK', Object.entries(res).map(([a, r]) => `${a}:${r.expanded}`).join(' '));
