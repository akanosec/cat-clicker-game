#!/usr/bin/env bash
# Removes metadata (EXIF, XMP, ID3 tags, comments, embedded cover art, ...) from
# every image and audio file in public/, since everything there gets deployed.
# Safe to run repeatedly. Runs automatically before `npm run deploy`.
set -euo pipefail
cd "$(dirname "$0")/../public"

for tool in exiftool ffmpeg; do
  command -v "$tool" >/dev/null || { echo "strip-metadata: $tool not found (brew install $tool)" >&2; exit 1; }
done

# Images
find . -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.gif' -o -iname '*.webp' \) \
  -exec exiftool -q -q -all= -overwrite_original {} +

# Audio. exiftool can't edit MP3s, so copy the audio stream into a fresh file with
# ffmpeg instead (no re-encoding, so no quality loss).
find . -type f \( -iname '*.mp3' -o -iname '*.m4a' \) -print0 | while IFS= read -r -d '' f; do
  ext="${f##*.}"
  tmp="${f%.*}.stripping.$ext"
  case "$(echo "$ext" | tr '[:upper:]' '[:lower:]')" in
    mp3) extra=(-id3v2_version 0 -write_id3v1 0) ;;
    *)   extra=(-movflags +faststart) ;;
  esac
  ffmpeg -v error -y -i "$f" -map 0:a -map_metadata -1 -map_chapters -1 -c copy \
    -fflags +bitexact -flags:a +bitexact "${extra[@]}" "$tmp"
  mv "$tmp" "$f"
done

# SVGs are text, so metadata in them has to be removed by hand. Fail loudly if any is found.
if grep -rlE '<metadata|inkscape:|sodipodi:|<rdf:|<dc:' --include='*.svg' .; then
  echo "strip-metadata: the SVGs above contain metadata; remove it before deploying" >&2
  exit 1
fi

echo "strip-metadata: done"
