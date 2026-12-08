# Shot craft

## Style

Tarantino as a toolbox, not a costume:
- Chapter cards ("CHAPTER THREE / THE GLUE") at each act of the script.
- Freeze-frame name supers in yellow Anton with an arrow when a character first appears.
- Crash zooms and whip pans (`whip: true`) between places; a white `flash: true` on impacts.
- Trunk shot (camera on the floor looking up at faces), POV runs, a slow-motion moment at the climax (`at(x, 0.55)`).
- A standoff near the end: each suspect in a solid-color void with a name super, then all of them together.
- Film grain, letterbox bars (long only), warm or black-and-white filters for flashbacks.

## Pacing

- Cut on the word. Look up the word's start in `vo.json` and use it as `at`. A reveal word ("broke", "frame", "killed") gets its own cut.
- 1.5 to 3 seconds per shot; a held shot longer than 5 seconds needs movement inside it.
- Before a big reveal, let a beat of black or a near-silent shot breathe (0.4 to 0.6 s).
- Alternate 3D, photo and text so no two neighboring shots look alike.
- Every few shots, a moment with characters' faces reacting: laughter, shock, a smirk.

## Framing rules (learned the hard way)

- Flat stickmen vanish from above: never use a straight top-down shot. Use high oblique.
- Bigger heads need cameras raised and pulled back for close-ups. Check that the head isn't cropped.
- Watch for foreground figures: a student standing between camera and hero filled half the frame in several shots. Fix it by moving the camera into the hero's lane (behind him on the same x) or by hiding the extras.
- On dark sets the figures get lost: lighten the background or rely on the cream outline.
- Text must never sit on a face. In 16:9, put slams left-aligned or in empty sky. In 9:16, slams go at the top (`y≈-600`) and captions at the bottom (top ≈1430).
- 9:16 has a narrow horizontal view. Side cameras that work in 16:9 lose the hero; prefer cameras on the lane axis (behind or in front of the hero), and a wider fov.
- Plan sightlines before the shot list. On a street set, buildings, el columns and side props blocked about 15 cameras in the molasses build: plain brown or red walls, the tank hidden. Keep the space between the main street camera and the key prop clear (no buildings or firehouse in that line), and never put a camera on a row of columns (el columns at z=±3.6 every 10 units) or inside a building footprint.
- After moving a prop, recheck everything timed against it. Moving the tank changed when the wave reached Anthony, and he vanished from his own name-super shot. Re-render the hero's shots, not only the shots that showed the prop.
- Every 3D shot that's "about" the hero must show the hero. Check every POV shot: if it's only the city through the glass, keep it short (under 1 s).

## Short-specific

- Strip set pieces the Short's script never mentions. The el and its train sat by the tank in the molasses Short, and the user read it as "a road with a car" that meant nothing. Every spec has switches (`el: false`, `train: false`, `shards: false`, `tank: false`); in `Short.tsx`, add them to every `sw(...)` call.
- Reusing the long clock: a pre-event shot must use a fixed pre-event clock (`at: PRE`), not `run1(<long-video second>)`. Leak shots mapped to late long-video seconds landed after the flood and came out black.
- Captions: long chunks overflow 1080 px. Shrink the font by character count (`min(96, 960 / (chars * 0.5))`) with `whiteSpace: "nowrap"`.

## Hook (first 5 seconds)

Open on the climax in flash-forward: the action that makes the story (the run at the glass), one slammed line that states the paradox ("THE GLASS NEVER BROKE"), then cut to place and date. The Short does the same in the first 3 seconds.

## Ending

Payoff of the planted setup (the word "glue" returning as the firm falls apart), the standoff question, "TELL ME IN THE COMMENTS ↓". In the long video, then a teaser for the next case and SUBSCRIBE.
