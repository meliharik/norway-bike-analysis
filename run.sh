#!/usr/bin/env bash
# From the published files to the page.
set -euo pipefail
cd "$(dirname "$0")"

python -m pip install -r requirements.txt
[ -d nordic-bikes ] || git clone --depth 1 https://github.com/meliharik/nordic-bikes

python -m bikelab.sources norway data
python -m bikelab.run oslo bergen trondheim --data data --context nordic-bikes/context --out results
# results/spring_*.json, the same forecast in early summer, is made in nordic-bikes

python nordic-bikes/site/make/city.py oslo bergen trondheim --data data --context nordic-bikes/context --results results
python nordic-bikes/site/make/compare.py norway --results results
(cd nordic-bikes/site && npm ci && node build.mjs norway ../../docs)
python nordic-bikes/report/findings.py norway --results results --out FINDINGS.md
