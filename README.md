# Function Art

CSS-only pieces written with [Plumeria](https://plumeria.dev), made for the
[Plumeria Showcase](https://plumeria.dev/showcase).

Each piece is a formula. The geometry is computed once at module scope, handed to
`styled` components through function props, and moved by typed custom properties
(`css.varType`) animated with `css.keyframes`. No canvas, no WebGL, no runtime
style library.

![All pieces](contact-sheet.png)

## Pieces

| Piece | Formula | From |
| --- | --- | --- |
| Bloom | 5 petals × 8 planes, six typed variables | Plumeria Studio · Bloom |
| Phi | φ = (1 + √5) / 2 | Plumeria Gallery · Room 15 |
| Sierpinski | 3⁵ = 243 triangles | Plumeria Gallery · Room 16 |
| Moiré | rings − rings′ − rays | Plumeria Gallery · Room 17 |
| Lissajous | x = sin(3t + φ), y = sin(2t) | Plumeria Gallery · Room 18 |
| Truchet | LCG seed 7, 160 quarter turns | Plumeria Gallery · Room 19 |
| Cubes | (1, 2), (−2, 3), (3, −1) · θ | Plumeria Gallery · Room 20 |
| Tree | 0.74ⁿ · 26°, 255 branches | Plumeria Gallery · Room 21 |
| Tessellation | hue = 190 + 14c + 18r | Plumeria Gallery · Room 22 |
| Ident | 72°·k, `linear()` spring | Plumeria Gallery · Room 14 |
| Bitmap | 4 × (5 × 7) bits | Plumeria Gallery · Room 25 |
| Stretch | 1 + 0.28(1 + sin θ)·\|r\| | Plumeria Motion Lab · 01 |
| Ripple | delay = −0.5s · ‖p − c‖ | Plumeria Motion Lab · 08 |
| Petals | 0.55 + 0.45 · (1 + sin(3θ + 30°k)) / 2 | Plumeria Motion Lab · 10 |
| Tunnel | depth = n − z, z: 0 → 1 | Plumeria Motion Lab · 11 |
| Trail | (cos(θ − 9°i), sin 2(θ − 9°i)) | Plumeria Motion Lab · 15 |
| Extrude | oklch(0.8 − 0.026i, 0.15, 208 + 3i) | Plumeria Motion Lab · 16 |
| Fan | f = (1 + sin θ) / 2 | Plumeria Motion Lab · 18 |
| Waves | sin(θ + 90°b) · 1.6cqi | Plumeria Motion Lab · 19 |
| Lumenia Sphere | top = 12 + 16(n mod 5)% | [Lumenia Planet Museum](https://github.com/Anionix/lumenia-planet-museum) |
| Lumenia Rings | 48 rings, R · 0.432 off-centre | Lumenia Planet Museum · line work |
| Lumenia Ribbons | 24 translucent bands | Lumenia Planet Museum · surface work |
| Lumenia Torus | 24 × 12 lit panels | Lumenia Planet Museum · solid work |

## Run

Plumeria is set up with [`npx @plumeria/init`](https://plumeria.dev/docs/api/migrate/init):
`@plumeria/unplugin` in `vite.config.ts`, the recommended `@plumeria/eslint-plugin`
rules in `eslint.config.mjs`, and `src/plumeria.d.ts`.

```sh
npm install
npm run dev      # gallery of every piece in 4:3 tiles, with a pause toggle
npm run build
npm run lint
```

## Format

Every file in `src/works/` follows the Showcase rules for CSS work
([discussion #763](https://github.com/zss-labs/plumeria/discussions/763)):

- one file that default-exports a component written with `styled` from `@plumeria/react`
- the component fills its parent (`width: 100%`, `height: 100%`), so the same component works in the grid tile and on its own page
- it takes `still`, which pauses every animation; `prefers-reduced-motion: reduce` pauses them too

Each piece draws inside a 16:10 frame (`width: min(100cqw, 160cqh)`), so its
`cqi` measurements stay the same in any tile shape.

To submit a piece upstream, copy `src/works/<slug>.tsx` to
`docs/content/showcase/<slug>.tsx` in zss-labs/plumeria and add its entry from
`src/showcase.ts` (without `formula`) to `docs/lib/showcase.ts`.

## Lint

`npm run lint` uses `@plumeria/eslint-plugin`'s recommended rules. Two kinds of
message remain, and neither changes the CSS that is built:

- `no-invalid-selector` on a `css.varType` key inside `css.keyframes`
  (`to: { [theta]: '360deg' }`). The compiler emits the `@property` and the
  keyframes correctly; the rule accepts such keys in `css.create` but not yet in
  keyframes.
- `validate-values` on values built from `calc(var(...))`, which it cannot
  evaluate.

Both were checked against `@plumeria/eslint-plugin` 22.7.7, the latest release,
and the rule on `main` as of 2026-12-15.

## License

[MIT](LICENSE)
