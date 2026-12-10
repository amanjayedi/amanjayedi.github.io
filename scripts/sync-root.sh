#!/usr/bin/env bash
# Copies the built site (out/) to the repository root, so GitHub Pages serves the
# same site whether its source is "Deploy from a branch" or "GitHub Actions".
# Images, videos and PDFs already live at the root (public/ links to them).
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
for p in index.html index.txt 404.html 404 _not-found _next projects practice teaching about __next.__PAGE__.txt __next._tree.txt; do
  rm -rf "./$p"
  [ -e "out/$p" ] && cp -R "out/$p" "./$p"
done
touch .nojekyll
echo "Root synced from out/"
