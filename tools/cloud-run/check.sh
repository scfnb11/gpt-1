#!/usr/bin/env bash
# Read-only preflight. Never enables APIs, deploys a job or starts billing.
set -eu
project=${1:?Specify the Google Cloud project ID}
gcloud projects describe "$project" --format="value(lifecycleState)"
gcloud billing projects describe "$project" --format="value(billingEnabled)"
gcloud services list --enabled --project="$project" --format="value(config.name)" | grep -E '^(run|cloudbuild|artifactregistry)\.googleapis\.com$' || echo 'Check API availability and permissions.'
