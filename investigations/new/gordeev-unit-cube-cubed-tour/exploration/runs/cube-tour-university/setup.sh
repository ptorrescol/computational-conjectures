#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"

if [[ -x .node/bin/node ]] &&
   .node/bin/node -e 'process.exit(+process.versions.node.split(".")[0] < 18 ? 1 : 0)'; then
    .node/bin/node --version
    exit 0
fi

case "$(uname -m)" in
    x86_64) arch=x64 ;;
    aarch64) arch=arm64 ;;
    *) echo "Unsupported CPU architecture. Install Node.js 18+ and rerun setup." >&2; exit 2 ;;
esac
base=https://nodejs.org/download/release/latest-jod
temp="$(mktemp -d)"
stage="$(mktemp -d .node-install.XXXXXX)"
trap 'rm -rf -- "$temp" "$stage"' EXIT
release_dir="$base"
if [[ -f runtime/SHASUMS256.txt ]]; then
    release_dir="$PWD/runtime"
    cp "$release_dir/SHASUMS256.txt" "$temp/checksums"
else
    curl -fsSL --retry 2 "$base/SHASUMS256.txt" -o "$temp/checksums"
fi
asset="$(awk -v suffix="-linux-$arch.tar.xz" '$2 ~ ("^node-v22\\.[0-9]+\\.[0-9]+" suffix "$") { print $2 }' "$temp/checksums")"
[[ "$asset" =~ ^node-v22\.[0-9]+\.[0-9]+-linux-(x64|arm64)\.tar\.xz$ ]]
if [[ "$release_dir" == "$base" ]]; then
    curl -fsSL --retry 2 "$base/$asset" -o "$temp/$asset"
else
    cp "$release_dir/$asset" "$temp/$asset"
fi
(cd "$temp"; awk -v file="$asset" '$2 == file' checksums | sha256sum -c -)
tar -xJf "$temp/$asset" -C "$stage" --strip-components=1
"$stage/bin/node" --version >/dev/null
if [[ -e .node || -L .node ]]; then
    backup="$(mktemp -d .node-backup.XXXXXX)"
    mv -T -- .node "$backup/previous"
fi
mv -T -- "$stage" .node
.node/bin/node --version
