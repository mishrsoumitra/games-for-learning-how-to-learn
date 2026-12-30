#!/bin/sh
# Copy the labs into site/, build Study Lab into site/study-lab/, and deploy site/ to Vercel.
# Each lab lives in its own folder (attention-lab/attention-lab.html and so on); the hosted
# site stays flat, so the public URLs are /attention-lab.html and so on.
# First time only: npx vercel login
set -e
cd "$(dirname "$0")"
for lab in attention-lab disturbance-lab working-memory-lab thinking-fast-and-slow-lab \
           expert-novice-lab how-the-mind-learns-lab derivation-lab learning-to-read-lab \
           replicated-experiments-lab; do
  cp "$lab/$lab.html" site/
done

# Reading and Notes Lab: every game is a page of its own, built from reading-and-notes-lab/src/.
node reading-and-notes-lab/build.mjs
cp reading-and-notes-lab/reading-and-notes-lab.html reading-and-notes-lab/rn-*.html site/

# Study Lab (React app). npm ci installs the exact locked versions; the audit fails the
# deploy if any dependency has a known vulnerability.
( cd study-lab && npm ci && npm run audit && npm run build )
rm -rf site/study-lab
cp -R study-lab/dist site/study-lab

cd site
npx --yes vercel deploy --prod --yes
