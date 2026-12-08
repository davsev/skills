#!/bin/bash
# usage: sheet2.sh <dir> <w> <h> <cols>
d=$1; W=$2; H=$3; C=$4; cd $d
fs=($(ls [0-9][0-9].jpg)); n=${#fs[@]}; args=(); fc=""; st=""; lay=""
for i in $(seq 0 $((n-1))); do args+=(-i ${fs[$i]}); fc+="[$i:v]scale=$W:$H,format=yuv420p[v$i];"; st+="[v$i]"; lay+="$((i%C*W))_$((i/C*H))|"; done
ffmpeg -y -loglevel error "${args[@]}" -filter_complex "${fc}${st}xstack=inputs=$n:layout=${lay%|}:fill=black" -frames:v 1 sheet.jpg && echo ok $n
