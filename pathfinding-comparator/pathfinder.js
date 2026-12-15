// 그리드 길 찾기: A*, Dijkstra, Greedy Best-First, BFS
// step()을 한 번 부를 때마다 노드 1개를 확장한다 → 단계별 시각화/일시정지가 쉬워진다.
// grid: Uint8Array (1 = 벽), 인덱스 = row * cols + col, 4방향 이동, 비용 1, 맨해튼 휴리스틱.

const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

function createSearch(grid, cols, start, goal, algo, w = 1) {
  const N = grid.length, rows = N / cols;
  const g = new Float64Array(N).fill(Infinity);
  const parent = new Int32Array(N).fill(-1);
  const state = new Uint8Array(N); // 0 미방문, 1 open(프론티어), 2 closed(확장 완료)
  const open = [];                  // [g, h, seq, idx]
  const gr = goal / cols | 0, gc = goal % cols;
  const h = i => Math.abs((i / cols | 0) - gr) + Math.abs(i % cols - gc);
  let seq = 0;

  const s = {
    algo, w,                 // w는 실행 중 바꿔도 즉시 반영됨 (우선순위를 꺼낼 때마다 계산)
    state, g, current: -1,
    expanded: 0,             // 확장(방문)한 노드 수
    ops: 0,                  // 연산 횟수: 우선순위 비교 + 이웃 검사 + 큐 삽입
    frontier: 0, maxFrontier: 0,
    done: false, found: false, path: [],
  };

  // 우선순위 키: 작을수록 먼저 꺼냄
  const key = e => s.algo === 'astar' ? e[0] + s.w * e[1]
                 : s.algo === 'dijkstra' ? e[0]
                 : s.algo === 'greedy' ? e[1]
                 : e[2];                                    // bfs: FIFO
  const less = (a, b) => {
    const ka = key(a), kb = key(b);
    if (ka !== kb) return ka < kb;
    if (s.algo === 'astar' && a[1] !== b[1]) return a[1] < b[1]; // A* 동점이면 목표에 가까운 쪽
    return a[2] < b[2];
  };

  const push = i => {
    if (state[i] !== 1) { state[i] = 1; s.frontier++; s.maxFrontier = Math.max(s.maxFrontier, s.frontier); }
    open.push([g[i], h(i), seq++, i]);
    s.ops++;
  };

  g[start] = 0;
  push(start);

  s.step = () => {
    if (s.done) return;
    let cur;
    for (;;) {
      if (!open.length) { s.done = true; return; }   // 프론티어 소진 → 경로 없음
      // ponytail: 선형 탐색 우선순위 큐 O(n). 그리드가 수백×수백 이상이면 이진 힙으로 교체.
      let b = 0;
      for (let k = 1; k < open.length; k++) { s.ops++; if (less(open[k], open[b])) b = k; }
      const e = open[b];
      open[b] = open[open.length - 1]; open.pop();
      cur = e[3];
      if (state[cur] !== 2 && e[0] === g[cur]) break; // 더 좋은 g로 다시 들어온 낡은 항목은 버림
    }
    state[cur] = 2; s.frontier--; s.expanded++; s.current = cur;

    if (cur === goal) {
      s.done = s.found = true;
      for (let i = cur; i !== -1; i = parent[i]) s.path.push(i);
      s.path.reverse();
      return;
    }
    const r = cur / cols | 0, c = cur % cols;
    for (const [dr, dc] of DIRS) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const n = nr * cols + nc;
      s.ops++;
      if (grid[n] || state[n] === 2) continue;
      if (g[cur] + 1 < g[n]) { g[n] = g[cur] + 1; parent[n] = cur; push(n); }
    }
  };

  return s;
}

if (typeof module !== 'undefined') module.exports = { createSearch };
