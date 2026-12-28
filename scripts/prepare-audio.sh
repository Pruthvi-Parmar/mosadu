#!/bin/sh
# Cut the background music for the Mameru reel.
#   sh scripts/prepare-audio.sh "path/to/song.mp3" [START] [END]
# START defaults to 6.6 s — the quiet dip just before the flute melody enters
# (≈7 s), so music is heard as soon as the guest taps. END defaults to 309 s,
# before the track's trailing silence. Fades are baked in (iOS ignores volume).
# The output is git-ignored (kept out of the public repo) but the Vercel CLI
# still uploads it.
set -eu
SRC="$1"
START="${2:-6.6}"
END="${3:-309}"
OUT="public/audio/song.mp3"
LEN=$(echo "$END - $START" | bc)
FADE_OUT_AT=$(echo "$LEN - 4" | bc)
mkdir -p public/audio
ffmpeg -loglevel error -y -ss "$START" -to "$END" -i "$SRC" \
  -map 0:a:0 -map_metadata -1 -vn \
  -af "afade=t=in:st=0:d=0.4,afade=t=out:st=${FADE_OUT_AT}:d=4" \
  -c:a libmp3lame -b:a 128k -ar 44100 -ac 2 "$OUT"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$OUT"
