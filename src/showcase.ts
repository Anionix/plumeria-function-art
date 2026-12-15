// Entries in the same shape as zss-labs/plumeria docs/lib/showcase.ts.
// To submit a piece upstream, copy src/works/<slug>.tsx to
// docs/content/showcase/<slug>.tsx and add its entry below to that file
// (without the `formula` field, which only this gallery uses).

type Author = { name: string; url: string };

export type ShowcaseItem = { kind: 'css'; title: string; slug: string; author?: Author; formula: string };

const author: Author = { name: 'Anionix', url: 'https://github.com/Anionix' };

export const showcase: ShowcaseItem[] = [
  { kind: 'css', title: 'Bloom', slug: 'bloom', author, formula: '5 petals × 8 planes, six typed variables' },
  { kind: 'css', title: 'Phi', slug: 'phi', author, formula: 'φ = (1 + √5) / 2' },
  { kind: 'css', title: 'Sierpinski', slug: 'sierpinski', author, formula: '3⁵ = 243 triangles' },
  { kind: 'css', title: 'Lissajous', slug: 'lissajous', author, formula: 'x = sin(3t + φ), y = sin(2t)' },
  { kind: 'css', title: 'Moiré', slug: 'moire', author, formula: 'rings − rings′ − rays' },
  { kind: 'css', title: 'Truchet', slug: 'truchet', author, formula: 'LCG seed 7, 160 quarter turns' },
  { kind: 'css', title: 'Cubes', slug: 'cubes', author, formula: '(1, 2), (−2, 3), (3, −1) · θ' },
  { kind: 'css', title: 'Tree', slug: 'tree', author, formula: '0.74ⁿ · 26°, 255 branches' },
  { kind: 'css', title: 'Tessellation', slug: 'tessellation', author, formula: 'hue = 190 + 14c + 18r' },
  { kind: 'css', title: 'Ident', slug: 'ident', author, formula: '72°·k, linear() spring' },
  { kind: 'css', title: 'Bitmap', slug: 'bitmap', author, formula: '4 × (5 × 7) bits' },
  { kind: 'css', title: 'Stretch', slug: 'stretch', author, formula: '1 + 0.28(1 + sin θ)·|r|' },
  { kind: 'css', title: 'Ripple', slug: 'ripple', author, formula: 'delay = −0.5s · ‖p − c‖' },
  { kind: 'css', title: 'Petals', slug: 'petals', author, formula: '0.55 + 0.45 · (1 + sin(3θ + 30°k)) / 2' },
  { kind: 'css', title: 'Tunnel', slug: 'tunnel', author, formula: 'depth = n − z, z: 0 → 1' },
  { kind: 'css', title: 'Trail', slug: 'trail', author, formula: '(cos(θ − 9°i), sin 2(θ − 9°i))' },
  { kind: 'css', title: 'Extrude', slug: 'extrude', author, formula: 'oklch(0.8 − 0.026i, 0.15, 208 + 3i)' },
  { kind: 'css', title: 'Fan', slug: 'fan', author, formula: 'f = (1 + sin θ) / 2' },
  { kind: 'css', title: 'Waves', slug: 'waves', author, formula: 'sin(θ + 90°b) · 1.6cqi' },
  { kind: 'css', title: 'Lumenia Sphere', slug: 'lumenia-sphere', author, formula: 'top = 12 + 16(n mod 5)%' },
  { kind: 'css', title: 'Lumenia Rings', slug: 'lumenia-rings', author, formula: '48 rings, R · 0.432 off-centre' },
  { kind: 'css', title: 'Lumenia Ribbons', slug: 'lumenia-ribbons', author, formula: '24 translucent bands' },
  { kind: 'css', title: 'Lumenia Torus', slug: 'lumenia-torus', author, formula: '24 × 12 lit panels' },
];
