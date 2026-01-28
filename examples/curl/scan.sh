#!/usr/bin/env bash
set -euo pipefail
CA="${1:-So11111111111111111111111111111111111111112}"
curl -s -X POST "http://localhost:8080/scan" -H "Content-Type: application/json" -d "{\"ca\":\"$CA\"}"
