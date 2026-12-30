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

선택 기능 · Google Cloud Storage (GCS)
기본값 MODE=test는 외부 통신을 하지 않습니다. MODE=gcs는 Google Drive와 별개이며 실제 사용 시 저장, 요청 및 트래픽 비용이 생길 수 있습니다. 이 모드는 계정 잔여 무료량과 데이터 저장 위치 및 접근 권한을 확인한 뒤에만 사용하세요. 분석 코드 자체는 리소스를 생성하거나 예약하지 않습니다.

SCFB_BUCKET에는 사전에 준비한 전용 비공개 버킷 이름을 지정합니다(영문 소문자·숫자·하이픈). 공개 액세스 방지 enforced와 균일한 버킷 수준 액세스가 모두 필요합니다. 버킷의 사용자 및 조직 권한도 별도로 확인하세요.
Cloud Run 실행 서비스 계정의 메타데이터 인증만 사용합니다. 실행 권한과 별도로 storage.buckets.get, 지정된 입력과 결과에 storage.objects.get, reports/ 아래에만 storage.objects.create 권한을 좁게 부여합니다. 목록, 수정, 삭제 또는 키 파일은 필요하지 않습니다.

REPORT_DATE(한국 시간 기준 기본 어제)의 input/YYYY-MM-DD/a.xlsx와 b.xlsx를 읽습니다. 각 파일은 5MB 이하이며 한 브랜드씩 마지막 8일의 순매출합계가 필요합니다. 두 파일이 모두 준비된 뒤 실행하세요. 브랜드별 기준 수는 tools/SCFB-Excel/sales.js의 expectedCounts입니다. 실매장 명단은 검사하지 않습니다.
reports/YYYY-MM-DD.json에는 일자, 점포 수, 매출·전주 합계, 증감률, 0원·하락 매장 수, 브랜드별 집계만 저장합니다. 동일 집계로 재실행 시 unchanged, 기존 결과와 다르면 REPORT_CONFLICT로 실패하며 덮어쓰지 않습니다.
INPUT_MISSING이면 수집 완료 여부를, COVERAGE이면 브랜드별 점포 수와 날짜별 빈칸을 확인하세요. BUCKET_PRIVACY이면 버킷 설정을 점검하세요. 작업 실패가 자동 재시도를 뜻하지는 않습니다. 노트북용 확장의 재시도와 독립적입니다.

3.0 · Cloud Run에서 수집하기 (개발용, 운영 미배포)
기존 분석용 패키지는 그대로 유지합니다. 아래 명령은 저장소 루트에서 실행합니다.
  stage=$(sh tools/cloud-run/package.sh collector)
  docker build -t scfb-collector-local "$stage"
  docker run --rm --network none --memory=1g --cpus=1 -v "$PWD/tests/cloud_collect.cjs:/app/test.cjs:ro" --entrypoint node scfb-collector-local test.cjs /app
외부 요청은 테스트에서 가로챕니다. 가상 로그인 폼은 실제 사이트와 다를 수 있습니다. 실제 자동 수집 허용 여부를 확인하세요. 실제 서비스에 맞는지 확인 전에는 예약하지 마세요.

구글클라우드 실행 순서
1. 노트북의 인증된 셸에서 bash tools/cloud-run/check.sh PROJECT_ID 실행. billingEnabled는 무료 잔여량을 알려주지 않습니다. 무료 체험 상태 및 남은 기간, Run·Build·Scheduler·Storage·Secret Manager·이미지 보관·전송·로그의 남은 무료량 확인. 모르면 중지합니다. 결제 전환 금지. 비공개 미국 리전 저장과 관련해 회사 승인도 확인하세요. 빌드는 package.sh가 출력한 폴더만 사용하며 실제 자료와 키를 넣지 않습니다.
2. 비공개 버킷에 위 보호 설정 적용. scfb-gcs-test 서비스 계정에 storage.buckets.get 및 smoke/ 아래에만 객체 get/create 부여. MODE=gcs-test는 smoke/input/과 smoke/reports/에 가상 입력 2개와 synthetic 표시된 보고서 1개를 보관하고 중복 방지까지 확인합니다. 리드데이타 인증 불필요. 별도 이미지 저장 비용 방지를 위해 수집용 이미지 하나로 두 모드 실행 가능.
3. plan.sh는 다음처럼 실제 값을 넣어 호출하면 Bash 명령을 출력만 합니다. us-central1 이미지의 고정 digest 필요. 출력 전체를 한 번에 실행하지 말고 각 단계를 확인합니다.
  bash tools/cloud-run/plan.sh PROJECT_ID BUCKET IMAGE_WITH_DIGEST gcs-test
4. 검증 성공 후 scfb-collect 전용 서비스 계정에 storage.buckets.get 및 input/, reports/ 아래에만 객체 get/create 부여. Secret Manager의 scfb-leaddata 시크릿 하나에만 secretAccessor 부여. 해당 시크릿에 user, password 두 문자열 키를 가진 JSON 객체를 콘솔로 입력하세요. 비밀번호는 채팅, 명령줄, GitHub, 로그에 넣지 않습니다. 아래 마지막 인수는 시크릿 버전 번호입니다.
  bash tools/cloud-run/plan.sh PROJECT_ID BUCKET IMAGE_WITH_DIGEST collect 1
5. 첫 두 명령만 실행해 1회 검증. 로그인 폼은 같은 출처의 POST 폼 1개, ID 1개, 비밀번호 1개, 제출 버튼 1개를 가정합니다. 외부 도메인 요청을 차단하므로 다른 인증 방식이나 외부 리소스 의존 시 중단될 수 있습니다. LOGIN_FORM 또는 LOGIN 발생 시 반복 시도를 피하고 실제 로그인 화면 구조를 확인합니다. 원본 2개와 reports/YYYY-MM-DD.json을 비공개 버킷에서 확인하세요. 두 파일 모두 검증 후 순차 저장하므로 중간 실패 시 일부 파일만 있을 수 있습니다. 재시도는 기존 8일 매출 행이 일치할 때만 허용하며 다르면 REPORT_CONFLICT입니다.
6. 검증 후에만 별도 scfb-scheduler 서비스 계정으로 출력된 권한 및 예약 명령을 검토합니다. 한국 시각 매일 09:00에 시작하고 자동 재시도는 0입니다. Scheduler 성공은 실행 요청이 접수됐다는 뜻입니다. Run 실행 결과와 보고서 생성 여부를 별도로 확인하세요. 누락일은 예약이 자동 복구하지 않습니다. 필요 시 마지막 주석의 pause 명령으로 예약을 멈춥니다. 보관 기한과 비용은 별도 관리합니다. 메일·Drive·휴대폰 발송은 포함하지 않습니다.
