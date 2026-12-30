# Room

The animation on the profile page. `room.html` is one raymarched WebGL2 scene with no libraries. It starts on a phone, moves into its screen, plays a day in the room and comes back out, and every motion repeats cleanly so the loop has no seam.

The phone sits on GitHub's own page colour, so there is a dark and a light version of each file. To render them again you need Node 22 or later, Chrome and ffmpeg:

```sh
node render.mjs dark  "h=720&n=490&theme=dark"
node render.mjs light "h=720&n=490&theme=light"
bash encode.sh dark  25 ../assets/room-dark.avif
bash encode.sh light 25 ../assets/room.avif

M="w=960&h=800&th=.265&ty=1.1&tx=.3&ui=1.2&viewx=.27&far=.70&n=490"
node render.mjs mobile-dark  "$M&theme=dark"
node render.mjs mobile-light "$M&theme=light"
bash encode.sh mobile-dark  25 ../assets/room-mobile-dark.avif
bash encode.sh mobile-light 25 ../assets/room-mobile.avif

# the still picture for people who turn animations off
bash encode.sh dark 25 ../assets/room-still.avif 150
```

Add `frames=0,60,150` to render only those frames while you work on the scene. If Chrome is not in the default Windows location, set `CHROME` to its path.

The lengths are real scene distances, computed from the two 3D points at the ends of each line. The object names and percentages are drawn as part of the scene. They do not come from a running model.
