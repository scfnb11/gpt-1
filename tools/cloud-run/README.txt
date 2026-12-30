SC F&B · Google Cloud Run Jobs 1회 검증

기본 동작
Dockerfile로 빌드한 뒤 실행하면 한국 시간 전일 기준 두 브랜드의 가상 엑셀 2개를 메모리에서 생성합니다.
37개점, 8일간의 금액, 0원 매장, 전주 대비 하락을 검사하고 날짜 불일치와 누락·중복 입력을 거부합니다.
성공 시 synthetic 및 passed 값이 true이며 종료 코드가 0입니다.
실제 엑셀, 로그인 정보, 구글 인증 파일은 이 패키지에 없습니다. 외부 사이트에 접속하지 않습니다.

무료 사용량 확인
Google Cloud 콘솔에서 사용할 프로젝트를 선택한 뒤 결제 계정과 당월 무료 사용량을 확인하세요.
Cloud Shell에서 bash check.sh 프로젝트ID 명령으로 프로젝트 상태, 결제 연결 여부, 필요한 API를 조회할 수 있습니다.
체크 결과가 활성 상태여도 남은 무료 한도를 보장하지 않습니다.
Cloud Run 외에도 이미지 빌드와 보관, 로그, 네트워크 등에 비용이 생길 수 있습니다.
무료 한도 내인지 확인하기 전에는 배포하지 마세요. 예산 알림은 지출 차단 기능이 아닙니다.

독립 테스트
압축 해제한 폴더에서 docker build -t scfb-job-test .
docker run --rm --network none --cpus=1 --memory=512m scfb-job-test
앱 인증 없이 실행할 수 있습니다.

Google Cloud 프로젝트에서 1회 실행할 때의 구성
Cloud Run 작업, 작업 수 1, 병렬 처리 1, 1 vCPU, 512 MiB, 제한 시간 60초, 재시도 0회.
별도 권한 없는 전용 실행 서비스 계정으로 가상 자료를 시험합니다. 예약은 설정하지 않습니다.
인증된 Cloud Shell에서 아래 명령은 프로젝트와 권한 없는 실행 계정이 지정되고 빌드 및 배포가 허용된 경우에만 사용하세요.
gcloud run jobs create scfb-sales-check --project="$PROJECT_ID" --region=us-central1 --source=. --service-account="$JOB_SA" --tasks=1 --parallelism=1 --cpu=1 --memory=512Mi --task-timeout=60s --max-retries=0 --execute-now --wait
실행 결과와 로그를 확인한 뒤 테스트 작업과 해당 이미지의 보관 여부를 점검합니다.

실제 엑셀 분석
MODE=files에서 /input/a.xlsx, /input/b.xlsx를 읽고 /output/날짜.json을 새로 씁니다.
REPORT_DATE는 YYYY-MM-DD, 생략 시 한국 시간 전일입니다. 출력이 이미 있으면 덮어쓰지 않습니다.
실운영에는 입력 및 출력의 지속 저장소가 필요합니다. 리드데이타 자동 로그인, Drive 동기화, 예약 및 알림은 미연결입니다.
