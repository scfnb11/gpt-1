리드플래닛 연결 점검 (Windows, Node.js 22 이상)
1. ZIP을 모두 압축 해제합니다. node -v 로 버전을 확인하세요.
2. start.cmd를 실행합니다. LeadPlanet token (hidden)이 표시되면 고유토큰 원문만 붙여넣고 Enter를 누릅니다. Bearer는 붙이지 않습니다.
3. OK stores records = 숫자가 보이면 기본정보 조회 성공입니다. 등록 건수이며 영업 중인 매장 수와 다를 수 있습니다.
토큰을 메신저, 채팅, 명령줄 인수, 코드에 넣지 마세요. 사용 후 클립보드 기록도 지우세요.
입력 중 화면에 글자가 보이지 않는 것이 정상입니다. PowerShell은 사용하지 않습니다.

추가 확인은 압축을 푼 폴더에서 명령 프롬프트에서 원하는 명령 하나를 실행합니다. 예시 연월을 실제 자료가 있는 월로 바꾸세요.
node check.cjs menus 202608       월별 메뉴 판매 행 수
node check.cjs income 202608      해당 연도 전체 손익분석표 행 수 (월 필터 없음)
node check.cjs profit             손익분석 전체 행 수 (기간 필터 없음)
node check.cjs surveys 202608     시작일 기준 해당 월 설문 수
node check.cjs approvals 202608   활동일 기준
node check.cjs contracts 202608   계약일 기준
node check.cjs notices 202608     수정일 기준

선택한 항목만 공식 서버에 1회 요청합니다. 첫 페이지 최대 1행을 받아 전체 건수만 표시하고 응답과 토큰을 파일에 저장하지 않습니다.
0건은 조회 성공이나 해당 조건에 자료 없음입니다. 금액 정확성이나 누락 여부까지 검증하지 않습니다.
HTTP_401 인증 확인, HTTP_403 조회 권한 또는 접근 조건 확인, HTTP_429 호출 한도 초과로 대기, CONNECTION_FAILED 연결·시간 초과 확인.
CHECK_RESPONSE는 응답 형식 확인이 필요합니다. 오류 코드만 공유하세요.
