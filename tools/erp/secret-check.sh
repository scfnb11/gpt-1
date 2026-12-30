#!/usr/bin/env bash
set +x
set -euo pipefail
cd "$(dirname "$0")"
[[ $# -ge 2 && $# -le 3 && $1 =~ ^[a-z][a-z0-9-]{4,28}[a-z0-9]$ && $2 =~ ^[1-9][0-9]*$ ]] || exit 2
if [[ $# == 3 ]]; then [[ $3 =~ ^20[0-9]{2}(0[1-9]|1[012])$ ]] || exit 2; fi
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)"
# Direct pipe only. Do not print or persist the secret.
CLOUDSDK_CORE_LOG_HTTP=false gcloud secrets versions access "$2" --secret=scfb-leadplanet --project="$1" --quiet --verbosity=error |
  node secret-check.cjs "${@:3}"
