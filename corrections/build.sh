#!/usr/bin/env bash
# Rebuild the opt-in preview from two pinned public revisions and local sources.
set -euo pipefail
cd "$(dirname "$0")"
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
echo "Building corrections preview in $work"
fetch_source() {
  local repo=$1 revision=$2 overlay=$3
  local dir="$work/$repo"
  git init -q "$dir"
  git -C "$dir" fetch --quiet --depth=1 "https://github.com/neuroneural/$repo.git" "$revision"
  git -C "$dir" checkout --quiet --detach "$revision"
  git -C "$dir" apply "$PWD/$overlay.patch"
  cp -R "$overlay/." "$dir/"
}
fetch_source brainchop 78c4bbe172fe5f75b72094687687077806cb7b5e app
fetch_source brainchop-core bad56ef02d9393f6f93b3244ff6cd4d9346db078 core
(
  cd "$work/brainchop-core/js"
  npm ci --no-audit --no-fund
)
(
  cd "$work/brainchop"
  npm ci --no-audit --no-fund
  # Compile the modified JS and worker, keeping the locked package's WASM fallbacks.
  npm run core:local
  npm --prefix ../brainchop-core/js run test:unit
  npm run test:unit
  npm run build
  if [[ ${BROWSER_TESTS:-0} == 1 ]]; then
    SAMPLES=1 node tests/e2e/corrections.mjs
  fi
)
# Publish only the app, supporting files and bundled public example scan.
out=../dist/corrections
mkdir -p "$out"
cp -R "$work/brainchop/dist/"{assets,icons,index.html,manifest.webmanifest,favicon.ico,t1_crop.nii.gz} "$out/"
