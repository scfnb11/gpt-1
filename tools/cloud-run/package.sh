#!/bin/sh
set -eu
cd "$(dirname "$0")"
dest=$(mktemp -d)
cp Dockerfile job.cjs storage.cjs check.sh README.txt ../SCFB-Excel/SheetJS-LICENSE.txt "$dest/"
cp ../SCFB-Excel/xlsx.full.min.js "$dest/xlsx.cjs"
{
  echo 'const XLSX = require("./xlsx.cjs");'
  cat ../SCFB-Excel/sales.js
  echo 'module.exports = { kst, shift, parseBook, combine, summary, brands, expectedCounts, brandOf, coverage };'
} > "$dest/sales.cjs"
echo "$dest"
