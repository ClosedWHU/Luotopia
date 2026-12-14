#!/usr/bin/env bash
set -euo pipefail

tag=${1:?Usage: bash tools/publish-promo-media.sh TAG RELEASE_DIR}
source_dir=${2:?Usage: bash tools/publish-promo-media.sh TAG RELEASE_DIR}
if [[ ! "$tag" =~ ^(v[0-9]+\.[0-9]+\.[0-9]+(-[a-zA-Z0-9.-]+)?|promo-[0-9]+)$ ]]; then
  printf 'Unsupported promo tag: %s\n' "$tag" >&2
  exit 1
fi

work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
video="$source_dir/luotopia-day-one-music.mp4"
test -s "$video"
"${FFMPEG:-ffmpeg}" -v error -i "$source_dir/luotopia-day-one-cover.png" \
  -vf 'scale=1280:-2' -frames:v 1 -c:v libwebp -quality 84 "$work/cover.webp"
"${FFMPEG:-ffmpeg}" -v error -i "$source_dir/luotopia-day-one.srt" "$work/captions.vtt"

prefix="whu-sb-bucket/media/promo/$tag"
cache='public, max-age=31536000, immutable'
wrangler r2 object put "$prefix/cover.webp" --remote --file "$work/cover.webp" --ct image/webp --cc "$cache"
wrangler r2 object put "$prefix/captions.vtt" --remote --file "$work/captions.vtt" --ct 'text/vtt; charset=utf-8' --cc "$cache"
wrangler r2 object put "$prefix/video.mp4" --remote --file "$video" --ct video/mp4 --cc "$cache"
