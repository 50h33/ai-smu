# ai-smu
상명대학교 취업사관학교 AI 핵심과정 수업

## 과제 목록

### [01. 길 찾기 알고리즘 비교기](pathfinding-comparator/)

그리드 맵에 장애물을 배치하고 A*, Dijkstra, Greedy Best-First, BFS 중 두 알고리즘을 좌우로 나란히 실행해 탐색 과정과 성능을 비교하는 웹 시각화 도구입니다.

- 실시간 파라미터 제어: 휴리스틱 가중치 w, 실행 속도, 장애물 밀도, 그리드 크기 슬라이더
- 시뮬레이션 제어: 시작, 일시정지, 한 스텝 실행, 리셋
- 성능 지표: 연산 시간(ms), 탐색 노드 수, 연산 횟수, 프론티어 크기, 경로 길이, 탐색 비율
- 실행: `pathfinding-comparator/index.html`을 브라우저로 열기

자세한 내용은 [pathfinding-comparator/README.md](pathfinding-comparator/README.md)를 참고하세요.
