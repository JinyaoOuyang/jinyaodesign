# Selected work — clay homepage scenes

The general portfolio presents exactly four selected projects, in this order:

1. Isleo — existing paradise island, the visual anchor.
2. TIAN HE YI PIN — miniature showroom with displays, gesture station, hand cue, and architectural model.
3. Trail — two-tone compass representing direction and a job-search copilot.
4. FLEXI-CASA Storefront — laptop with a product page and a shopping bag.

The listing image pipeline remains accessible as supporting work, linked from the storefront case study. All other project routes remain available.

## Shared presentation

- Existing cream `#f5f3ee` homepage, typography, alternating rows, and click targets.
- Matte clay surfaces, cream shells, slate outlines, muted mint/blue, and warm sand/coral accents.
- One studio-lighting setup and camera for the web models.
- Gentle bob and bounded yaw keep screens readable instead of rotating their backs into view.
- Hover and keyboard focus trigger the same project-specific motion.
- Respect reduced motion; pause offscreen canvases and defer WebGL loading.
- Transparent, optimized Blender stills provide a fallback for the three supporting scenes.
- On mobile, project numbers sit in the model area rather than behind the title.

The showroom is a symbolic homepage illustration. Its case study keeps the actual installation photograph as the cover and authentic documentation in the body.

## Authored animation

All three supporting GLBs contain Blender-authored `idle` and `hover` clips. The web player crossfades these clips without reparenting the animated scene nodes.

| Scene | Idle | Hover / focus |
| --- | --- | --- |
| Showroom | Hand cue gently rises and settles | Hand moves upward and across; content panels lift in sequence |
| Trail | Needle makes a small directional movement | Two-tone needle completes a turn |
| Storefront | Bag gently floats | Add-to-cart button pulses; shopping bag lifts and settles |

Isleo retains its existing tree sway and hover effects. Materials are cloned per scene instance so one view cannot affect another.

## Rebuild

From the repository root:

```sh
CLAY_RENDER_SAMPLES=32 CLAY_RENDER_SIZE=768 /Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python blender/build_selected_work.py
```

The script preserves the existing Isleo model and unrelated Blender files. It writes three editable animated `.blend` files, GLBs, and transparent PNG previews. `selected_motion.py` contains the reusable animation setup; `clay_kit.py` contains shared materials, geometry, rendering, and export helpers.

After a model change, regenerate the WebP stills from the PNG previews and bump the affected asset URL version in `lib/clay.ts`.

## Verification

- Load each exported GLB with Three.js; confirm both named clips and finite, bounded animated poses.
- Keep each supporting GLB below 350 KB.
- Check all four homepage links and the portfolio listing order.
- Inspect desktop and mobile framing, hover/focus transitions, and browser errors.
- Build and run the repository's type, portfolio, security, and release checks.

These changes are for local review before publication.
