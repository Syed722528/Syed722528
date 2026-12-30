# Room

The animation on the profile page. `room.html` is one raymarched WebGL2 scene with no libraries, and every motion in it repeats cleanly so the loop has no seam.

To render it again you need Node 22 or later, Chrome and ffmpeg:

```sh
node render.mjs frames "h=720&n=375"
bash encode.sh frames 25 ../assets/room.avif
bash encode.sh frames 25 ../assets/room-still.avif 112

node render.mjs frames-mobile "w=960&h=800&th=.265&ty=1.1&tx=.3&n=375&ui=1.2"
bash encode.sh frames-mobile 25 ../assets/room-mobile.avif
```

If Chrome is not in the default Windows location, set `CHROME` to its path.

The lengths are real scene distances, computed from the two 3D points at the ends of each line. The object names and percentages are drawn as part of the scene. They do not come from a running model.
