#!/usr/bin/env bash
# Print commands only. No authentication, API activation, billing changes or deployment.
set -eu
project=${1:?project ID}
bucket=${2:?private bucket}
image=${3:?image with sha256 digest}
mode=${4:-gcs-test}
region=us-central1
[[ $project =~ ^[a-z][a-z0-9-]{4,28}[a-z0-9]$ ]]
[[ $bucket =~ ^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$ ]]
[[ $image == "$region-docker.pkg.dev/$project/"* && $image =~ ^[a-z0-9./_-]+@sha256:[a-f0-9]{64}$ ]]
job="scfb-$mode"
opts=(--project="$project" --region="$region")
runner="$job@$project.iam.gserviceaccount.com"
extra=()
case $mode in
  gcs-test) memory=512Mi; limit=90s ;;
  collect)
    memory=1Gi; limit=180s
    [[ ${5:-} =~ ^[1-9][0-9]*$ ]]
    extra+=("--set-secrets=/secrets/leaddata.json=scfb-leaddata:$5") ;;
  *) exit 2 ;;
esac
printcmd() { printf '%q ' "$@"; printf '\n'; }
printcmd gcloud run jobs create "$job" "${opts[@]}" --image="$image" --service-account="$runner" \
  --cpu=1 --memory="$memory" --tasks=1 --parallelism=1 --task-timeout="$limit" --max-retries=0 \
  --set-env-vars="MODE=$mode,SCFB_BUCKET=$bucket" "${extra[@]}"
printcmd gcloud run jobs execute "$job" "${opts[@]}" --wait
if [[ $mode == collect ]]; then
  echo '# Only after verifying the first report, quotas and scheduler permissions:'
  scheduler="scfb-scheduler@$project.iam.gserviceaccount.com"
  printcmd gcloud run jobs add-iam-policy-binding "$job" "${opts[@]}" --member="serviceAccount:$scheduler" --role=roles/run.invoker
  printcmd gcloud scheduler jobs create http scfb-morning --project="$project" --location="$region" \
    --schedule="0 9 * * *" --time-zone=Asia/Seoul --max-retry-attempts=0 --http-method=POST \
    --uri="https://run.googleapis.com/v2/projects/$project/locations/$region/jobs/$job:run" \
    --oauth-service-account-email="$scheduler"
  echo '# Pause future launches:'
  printf '# '
  printcmd gcloud scheduler jobs pause scfb-morning --project="$project" --location="$region"
fi
