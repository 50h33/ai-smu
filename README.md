# ai-smu
상명대학교 취업사관학교 AI 핵심과정 수업

## 과제 목록

### [01. 길 찾기 알고리즘 비교기](01-pathfinding-comparator/)

그리드 맵에 장애물을 배치하고 A*, Dijkstra, Greedy Best-First, BFS 중 두 알고리즘을 좌우로 나란히 실행해 탐색 과정과 성능을 비교하는 웹 시각화 도구입니다.

- 실시간 파라미터 제어: 휴리스틱 가중치 w, 실행 속도, 장애물 밀도, 그리드 크기 슬라이더
- 시뮬레이션 제어: 시작, 일시정지, 한 스텝 실행, 리셋
- 성능 지표: 연산 시간(ms), 탐색 노드 수, 연산 횟수, 프론티어 크기, 경로 길이, 탐색 비율
- 실행: `01-pathfinding-comparator/index.html`을 브라우저로 열기

자세한 내용은 [01-pathfinding-comparator/README.md](01-pathfinding-comparator/README.md)를 참고하세요.

### [02. 착한 AI 서비스 기획·설계 학습지](02-ai-ethics-service-design/)

Be My Eyes처럼 디지털 소외계층을 돕는 AI 서비스를 기획하고, 위험·운영 규칙·개인정보 처리 방안을 설계하는 AI 윤리 학습지입니다.

- 서비스: **보여요**, 병원·주민센터 창구 직원의 말을 귀가 어두운 어르신이 읽을 수 있게 아주 큰 자막으로 보여 주는 창구 대화 도우미
- 위험 분석: 숫자 오인식(안전성), 사투리·작은 글씨(포용성), 대화 내용 노출(프라이버시)과 예방법
- 운영 규칙: 사용자 순서, 불확실한 문장 표시와 종이 확인 안내, 솔직하게 알리기, 책임·신고 절차
- 개인정보: 수집 정보별 필요성, 가림 방법, 삭제 시점과 학습 사용 여부
- 구현: [boyeoyo/](02-ai-ethics-service-design/boyeoyo/) (HTML 한 장, 브라우저 음성 인식. 서버·로그인 없음). 휴대폰은 [배포 주소](https://50h33.github.io/ai-smu/02-ai-ethics-service-design/boyeoyo/), PC는 `시작하기.cmd`로 실행
- 결과물: [보여요_AI_윤리_서비스설계_학습지_작성본.docx](02-ai-ethics-service-design/보여요_AI_윤리_서비스설계_학습지_작성본.docx)
