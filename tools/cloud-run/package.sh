#!/bin/sh
set -eu
cd "$(dirname "$0")"
dest=$(mktemp -d)
cp Dockerfile job.cjs storage.cjs check.sh plan.sh README.txt ../SCFB-Excel/SheetJS-LICENSE.txt "$dest/"
cp ../SCFB-Excel/xlsx.full.min.js "$dest/xlsx.cjs"
{
  echo 'const XLSX = require("./xlsx.cjs");'
  cat ../SCFB-Excel/sales.js
  echo 'module.exports = { kst, shift, parseBook, combine, summary, brands, expectedCounts, brandOf, coverage };'
} > "$dest/sales.cjs"
if [ "${1:-}" = collector ]; then
  cp collector/collect.cjs collector/package*.json "$dest/"
  sed '/^chrome.runtime.onMessage/,$d' ../SCFB-Excel/panel.js > "$dest/panel.js"
  sed '/USER node/i RUN apk add --no-cache chromium nss ca-certificates\nCOPY --chmod=0444 package.json package-lock.json collect.cjs panel.js ./\nRUN npm ci --ignore-scripts --no-audit --no-fund \&\& npm cache clean --force' Dockerfile > "$dest/Dockerfile"
fi
echo "$dest"
