import * as css from '@plumeria/core';
import { styled } from '@plumeria/react';

// Petals — twelve copies of one petal path, added together with screen blending.
//   rotate(k) = 30°·k − θ
//   scale(k)  = 0.55 + 0.45 · (1 + sin(3θ + 30°·k)) / 2
//   hue(k)    = 205 + 14k → 262 + 9k  (oklch gradient)

const theta = css.varType({ syntax: '<angle>', initialValue: '0deg', inherits: true });

const turn = css.keyframes({
  to: {
    [theta]: '360deg'
  },
});

const Stage = styled.div({
  display: 'grid',
  placeItems: 'center',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  background: 'radial-gradient(circle at 50% 50%, #0d1c44, #070b16 70%)',
  containerType: 'size',
});

const Frame = styled.div({
  position: 'relative',
  width: 'min(100cqw, 160cqh)',
  aspectRatio: '16 / 10',
  animationName: turn,
  animationDuration: '24s',
  animationTimingFunction: 'linear',
  animationIterationCount: 'infinite',
  animationPlayState: (props: { state: string }) => props.state,
  containerType: 'inline-size',
  '@media (prefers-reduced-motion: reduce)': {
    animationPlayState: 'paused',
  },
});

// The petal path lives in a 136 × 168 box; the flower is scaled to fit the frame.
const Flower = styled.div({
  position: 'absolute',
  top: '50%',
  left: '50%',
  width: 0,
  height: 0,
  isolation: 'isolate',
  scale: 'tan(atan2(60cqi, 420px))',
});

const Petal = styled.div({
  position: 'absolute',
  top: '-168px',
  left: '-68px',
  width: '136px',
  height: '168px',
  background: (p: { k: number }) =>
    `linear-gradient(200deg, oklch(.86 .13 ${205 + p.k * 14} / .85), oklch(.52 .25 ${262 + p.k * 9} / .85))`,
  mixBlendMode: 'screen',
  clipPath: "path('M 68 168 C 62 158 32 150 20 118 C 8 86 16 30 60 18 C 104 6 124 44 118 88 C 112 128 92 152 68 168 Z')",
  transformOrigin: '50% 100%',
  rotate: `calc(var(--k) * 30deg - var(${theta}))`,
  scale: `calc(.55 + .45 * (1 + sin(calc(var(${theta}) * 3 + var(--k) * 30deg))) / 2)`,
  '--k': (p: { k: number }) => String(p.k),
});

const petals = Array.from({ length: 12 }, (_, k) => k);

export default function Petals({ still = false }: { still?: boolean }) {
  return (
    <Stage role="img" aria-label="Petals — twelve petals breathing in screen blend">
      <Frame state={still ? 'paused' : 'running'}>
        <Flower>
          {petals.map((k) => (
            <Petal key={k} k={k} />
          ))}
        </Flower>
      </Frame>
    </Stage>
  );
}
