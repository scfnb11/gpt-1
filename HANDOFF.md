# SC F&B 개발 인수인계

작업 기준은 GitHub의 `scfnb11/gpt-1` 저장소 `main` 브랜치입니다. 새 채팅에서는 먼저 현재 브랜치와 `git status`를 확인하고, 로컬 변경을 보존하세요. 코드 변경은 Git을 통해 공유합니다. 이전 채팅의 인증 상태, 내려받은 엑셀, 브라우저 저장소와 작업 예약은 새 환경에 복제되지 않습니다.

## 현재 구성

- **가상 사무실** · Node.js 24에서 `npm ci` 후 `node server.js --mobile-demo` 실행. http://127.0.0.1:3002 에서 5개 층, 11개 부서, 24명, 자동 방문과 회의, 말풍선, 가맹점 브리핑과 결재 시뮬레이션을 확인합니다. `public/sc.js`의 매출·계약 조건과 대화는 공개용 예시입니다. 실데이터 연동은 아직 없습니다. `node export-demo.js SCFB.html --sc`로 단일 파일을 생성합니다.
- **Orbit** · `npm start`로 별도의 5인 데모를 3000번 포트에서 실행합니다. 선택적 모델 설정은 README를 확인하세요.
- **일매출 확장 프로그램 2.2** · Chrome 확장 프로그램 관리에서 [tools/SCFB-Excel](tools/SCFB-Excel/README.txt) 폴더를 로드합니다. 로그인은 사용자가 직접 합니다. 한국 시각 기준 전일을 마지막 날로 두 브랜드의 8일치 DailySales 시트를 읽습니다. 자동 보고는 노트북과 브라우저가 켜져 있고 로그인·폴더 권한이 유지되어야 합니다. 기존 브라우저에서 파일 수집이 관찰됐으나 반복 예약의 안정성은 미확인입니다. 오류 시 저장 위치 확인 → 해당 SCFB 폴더 연결 → 최근 두 파일 분석. 보고서와 사무실은 아직 별도입니다.
- **Google Cloud Run Jobs** · [tools/cloud-run](tools/cloud-run/README.txt)은 1회 분석 작업입니다. 로컬 컨테이너에서 가상 데이터와 제공된 두 브랜드 엑셀을 검증했습니다. Google Cloud에서 가상 자료로 1회 배포와 실행에 성공했고 테스트 리소스는 삭제했습니다. 예약은 미설정입니다. 실제 사이트 자동 로그인, Drive 동기화, 실시간 AI 협업 및 모바일 알림도 아직 연결되지 않았습니다.

## 노트북 및 Cloud Run 검증 기록 · 2026-12-30

- 기준 커밋 `e178d67`을 Windows에 복제했다. Node.js 24에서 package.sh와 같은 파일 구성으로 `MODE=test`를 실행했다. 가상 엑셀 2개, 마라랑 28개점과 파슐랭파스타 9개점, 8일치 분석 결과는 `synthetic=true`, `passed=true`였다. 실제 영업자료는 사용하지 않았다.
- Chrome에서 Cloud Run 작업 화면 진입을 확인했다. 확장 프로그램의 한국 시간 예약과 당일 중복 방지는 모의 Chrome API로 확인했다. 실제 로그인·다운로드·예약 성공은 미검증이다. worker.js가 실행 성공 전에 last를 기록하므로 당일 실패 후 재시도를 점검해야 한다. files 모드에서는 브랜드별 점포 수를 별도로 검사해야 한다.
- [Cloud Run Jobs](https://cloud.google.com/run/pricing)의 미국 기준 월 무료량은 240,000 vCPU·초와 450,000 GiB·초다. 1 vCPU, 512 MiB, 1개 작업을 60초 실행하면 60 vCPU·초와 30 GiB·초다. [Cloud Build](https://cloud.google.com/build/pricing)는 기본 풀 e2-standard-2 기준 월 2,500분, [Artifact Registry](https://cloud.google.com/artifact-registry/pricing)는 월 0.5 GiB·월까지 무료다. 모두 공시 한도이며 계정의 남은 할당량을 뜻하지 않는다.
- [무료 체험](https://cloud.google.com/free/docs/free-cloud-features) 표시를 콘솔에서 확인했다. 유료 전환과 결제를 하지 않는다. 배포 전 연결된 결제 계정과 이번 달 사용량, 빌드 및 저장소·로그·네트워크 비용을 확인한다. 무료 크레딧 사용과 무료 등급 사용을 구분한다.
- Google Cloud CLI 인증 후 us-central1에서 실행했다. Cloud Run, Cloud Build, Artifact Registry, IAM API를 활성화했다. 새 프로젝트의 기본 빌드 계정에 임시 버킷과 이미지 저장소 범위로만 권한을 부여했다. 실행 계정에는 프로젝트 역할을 부여하지 않았다.
- Cloud Build에서 Docker 단계 실패와 임시 로그 저장 실패를 거쳤다. 최종 빌드는 기본 풀 E2_STANDARD_2, DOCKER_BUILDKIT=1, 빌드 로그 저장 NONE으로 성공했다. 실행된 빌드 3건의 시작부터 종료까지 합계는 약 66초다. 운영 배포 전 빌드 로그 정책을 별도로 정한다.
- **실제 Cloud Run Jobs 검증 성공** · 2026-12-30 16시 20분 KST. 이미지 해시를 지정해 MODE=test, 1 vCPU, 512 MiB, 태스크 1개, 병렬도 1, 태스크 제한 60초, 재시도 0, 예약 없이 1회 실행했다. 플랫폼에서 보고한 전체 실행 시간은 76.74초로 태스크 제한과 별개다. 성공 1건, 컨테이너 exit(0), synthetic=true, passed=true, count=37, 0원 매장 2개, 하락 매장 2개, 전주 대비 -7%로 로컬 가상 결과와 일치했다.
- 테스트 Job, 전용 실행 계정, 이미지 저장소 및 소스·진단 로그 버킷을 삭제하고 재조회 결과 일치하는 자원 0개를 확인했다. 활성화한 API와 CLI 인증은 유지했다. 배포 전후 월간 지출 표시액은 0원이며 체험 잔액은 변동이 없었다. 집계 지연이 있어 최종 정산액이나 개별 무료 잔여량을 확정하지 않는다. 유료 전환·결제는 하지 않았다.

## 1aa487a 이후 개발 · 추가 배포 없음

- 확장 2.2는 완전한 전일 보고서와 완료일을 함께 저장합니다. 시도는 별도 기록하고 실패 또는 부분 집계 시 같은 날 15분 간격으로 최대 2회 더 시도합니다. 로그인과 폴더 읽기 권한은 사용자 확인이 필요합니다. 기존 2.1에서 이미 당일 시도 기록이 남았다면 전일 보고 실행으로 확인하세요.
- 두 분석기에서 브랜드별 기준(28/9)과 8일치 자료를 검사합니다. 합계가 37개여도 27/10이면 브라우저에서 경고하고 Cloud Run은 저장을 중지합니다. 실제 명단 비교는 미구현입니다.
- MODE=gcs를 선택하면 Cloud Run 서비스 계정으로 전용 비공개 Google Cloud Storage 버킷에 미리 준비된 엑셀 두 개를 읽고 중복 쓰기를 방지해 날짜별 JSON을 저장합니다. 경로와 권한은 [작업 안내](tools/cloud-run/README.txt) 참고. GCS는 Drive와 별도입니다. 실제 버킷 생성, 계정 변경, 업로드, 운영 배포, 예약은 하지 않았습니다.
- 오프라인 검증은 Chrome 예약·보고 화면 모의 테스트, GCS 응답 모의 테스트, 네트워크 없는 Docker에서 가상 자료 및 제공된 두 파일 합계 대조까지 완료했습니다. 실제 Cloud Run에서 확인된 것은 이전 버전의 MODE=test입니다.

## 새 환경에서 검증

Bash 또는 Cloud Shell에서 저장소 최상위 디렉터리를 기준으로 실행합니다. Docker 빌드는 준비된 임시 폴더만 사용합니다.

```bash
stage=$(sh tools/cloud-run/package.sh)
MODE=test node "$stage/job.cjs"
node tests/cloud_sales.cjs "$stage"
docker build -t scfb-job-test "$stage"
docker run --rm --network none --cpus=1 --memory=512m scfb-job-test
```

Node 및 Docker의 MODE=test 모두 가상 매장 37개와 날짜·중복·누락 검사를 수행하며 성공 시 synthetic 및 passed가 true입니다. Python Playwright와 openpyxl, /usr/bin/chromium이 있는 Linux에서는 `python tests/excel_extension.py`로 모의 다운로드와 예약을 검증합니다. 사무실 화면 테스트는 3002 서버 실행 후 tests/mobile.py, ambient.py, breaks.py, day.py를 각각 실행합니다. 화면 캡처 경로는 /workspace입니다.

## 다음 작업

1. 다음 실행 전 무료 체험 상태와 지연 반영된 사용량을 다시 확인한다. tools/cloud-run/check.sh는 프로젝트 및 API 상태만 확인한다.
2. 단발 검증은 완료했다. 현재 상시 배포된 작업은 없으므로 운영 연결 시에는 재배포가 필요하다. 테스트에서 리드데이타와 Google Drive에 연결하지 않았다.
3. 저장 위치 및 무료 잔여량 확인 후 비공개 저장소에 가상 파일로 읽기·중복 저장 검증을 먼저 진행합니다. 수집 허용 범위와 인증 방법을 확인한 뒤 노트북이 꺼져 있을 때 사용할 수집기와 비공개 저장소를 연결합니다. 분석기는 MODE=files에서 두 파일을 입력받습니다. 일별 누락, 중복 실행, 로그인 만료와 재시도 정책을 확인한 뒤 한국 시각 오전 9시 보고를 목표로 예약합니다.
4. 직원별 접근 권한과 보고서 전달 경로를 결정한 후 사무실에 연결합니다. 실제 매출과 예시 화면은 분리합니다.

이 저장소는 공개 상태입니다. 매출, 계약 단가, 거래처 명단, 로그인 정보, 인증 키, 실제 보고서나 업무 화면 캡처는 커밋하지 마세요. 가상 자료와 실데이터가 섞이지 않도록 작업합니다.

## ERP 연결 사전 점검
- tools/erp/README.txt 참고. node tests/erp.cjs 로 모의 응답 검증. 8가지 중 하나씩 선택하는 읽기 전용 건수 확인용이며 기본은 가맹점 기본정보입니다. Windows 실행과 실제 인증은 미검증입니다. 토큰은 로컬 숨김 입력으로만 받습니다.
- 메뉴 판매량은 월별, 손익분석표는 연도 조회 후 월별 구분, 손익분석은 기간 필드 없음. 전일 매출은 기존 엑셀 경로를 유지하고 ERP 금액과 합산하지 않습니다. 운영 자동화·예약에는 연결하지 않았습니다.
- Windows v2는 PowerShell 실행 정책 오류를 해결하기 위해 start.cmd에서 Node.js 22 이상을 직접 호출합니다. Linux 가상 터미널로 숨김 입력 및 모의 응답을 검증했습니다.

## ERP 크롬 점검 도구 v3
Node.js가 없는 PC에서는 chrome://extensions 에서 개발자 모드로 tools/erp/chrome 폴더를 로드하고 SCFB ERP 연결 확인 아이콘을 누릅니다. 기존 매출 도구와 별개입니다. python tests/erp_chrome.py 로 모의 화면 확인. 실제 확장 설치와 토큰 인증은 미검증입니다.

v3.1에서는 토큰 없는 접속 점검을 먼저 실행합니다. webRequest 권한은 지정한 API 호스트의 네트워크 오류 코드 확인에만 사용합니다. 모의 화면에서 401, 403, 503과 권한 누락을 확인했으며 실환경 인증은 미확인입니다.

## 매출 자동화 3.0 · ERP 보류
- 노트북에서 이 절부터 진행합니다. 기존 Cloud Run 리소스는 삭제된 상태로 기록됨. 현재 작업에서는 GCP 로그인·배포·예약·유료 전환 없음. [실행 순서](tools/cloud-run/README.txt) 3.0 참조. bash tools/cloud-run/check.sh PROJECT_ID 및 콘솔 무료 잔여량 확인이 우선입니다. 로컬 압축 이미지 추정 0.44 GiB이며 실제 레지스트리 사용량은 별도입니다. 잔여량 불명 시 배포 보류.
- sh tools/cloud-run/package.sh collector 로 격리 빌드. 네트워크 없는 Docker(1 CPU, 1 GiB)에서 tests/cloud_collect.cjs로 모의 로그인 1회, 2개 다운로드, 검증 및 저장소 중복·충돌 테스트 통과. 실제 사이트 폼과 외부 리소스, GCP 인증은 미확인. 실제 엑셀 두 개의 기존 합계 로컬 재검증 완료.
- 다음 단계는 전용 비공개 GCS의 MODE=gcs-test 단발 검증입니다. plan.sh는 명령을 출력만 합니다. 이후 MODE=collect 단발 성공과 무료 범위를 확인해야만 한국 시간 09시 예약 검토. 현재 JSON과 원본 저장까지만 구현. 리드플래닛 ERP 토큰과 리드데이타 로그인은 별개입니다.

## ERP 재개 · Secret Manager 1회 점검 (매출 자동화와 독립)
- 업체가 운영 주소와 외부 접속 시 별도 등록 불필요를 확인했습니다. 이전 PC·모바일 접속 실패와 클라우드 중계 시간 초과의 원인은 미확정입니다. 실제 토큰 인증은 미검증입니다.
- 인증된 노트북 또는 Google Cloud Shell에서 프로젝트와 Secret Manager 무료 잔여량, 접근 권한 확인. 유료 전환 금지. 비용이 불명확하면 생성 보류. Cloud Run 배포나 스케줄러는 이 테스트에 필요 없습니다.
- 기존 Secret Manager의 scfb-leadplanet 시크릿이 없으면 사용자가 Google Cloud 콘솔에서 원문만 직접 비공개 입력합니다. 채팅·파일·로그·터미널 출력·캡처에 값 노출 금지. 실제 버전 번호를 사용합니다. 리드데이타 계정과 혼용 금지.
- 저장소 루트에서 Node 22+, Bash, gcloud 사용. node tests/erp_secret.cjs 및 node tests/erp.cjs 통과 후 bash tools/erp/secret-check.sh PROJECT_ID VERSION 실행. gcloud 단독 출력, 디버그 로깅, tee 금지. 시크릿을 표준 입력으로만 전달합니다. 호출 출발지는 실행한 셸입니다.
- stores OK 확인 후에만 bash tools/erp/secret-check.sh PROJECT_ID VERSION YYYYMM 으로 최근 완료된 한국 기준 월의 8개 항목 점검. stores 재확인 포함. 손익분석표는 연도, 가맹점·손익분석은 기간 필터 없음. 건수는 행 수이며 0도 성공입니다. 최초 실패 또는 401·429·연결 실패 시 자동 중단. 최초 성공 이후 개별 403은 표시 후 계속. 토큰 원문과 응답 본문은 보고하지 않습니다.

## 개인용 모바일 매출 브리핑
node server.js --mobile-demo --sales-preview /private/a.xlsx /private/b.xlsx 로 두 브랜드 리드데이타 파일을 지정한 경우에만 실제 보고서를 표시합니다. 서버 자체에는 인증이 없으므로 소유자 전용 인증 미리보기 안에서만 실행합니다. 외부 공개 금지. 개인용 3002 서버가 멈추면 비공개 파일 두 개로 다시 시작해야 합니다. 기본 --mobile-demo에는 매출 경로가 없습니다. 화면 안에서 교체한 파일은 브라우저 메모리에만 유지되며 자동 동기화는 미연결입니다. 사무실 데모의 대화와 매장 정보는 별도 예시입니다.
