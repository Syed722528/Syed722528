#!/usr/bin/env bash
# encode.sh <frames dir> <fps> <out.avif> [single frame number for a still]
set -e
VF="scale=out_color_matrix=bt709:out_range=limited,format=yuv420p10le"
C="-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc iec61966-2-1"
O="chroma-u-dc-qindex-offset=-60:chroma-v-dc-qindex-offset=-60:chroma-u-ac-qindex-offset=-60:chroma-v-ac-qindex-offset=-60"
if [ -n "$4" ]; then ffmpeg -v error -y -i "$1/$(printf %04d "$4").png" -vf "$VF" -c:v libsvtav1 -preset 4 -crf 20 $C -svtav1-params "$O" -frames:v 1 "$3"
else ffmpeg -v error -y -framerate "$2" -i "$1/%04d.png" -vf "$VF" -c:v libsvtav1 -preset 5 -crf 24 $C -svtav1-params "keyint=-1:tune=0:$O" -loop 0 "$3"; fi
