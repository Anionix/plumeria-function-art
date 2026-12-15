import * as css from '@plumeria/core';
import { styled } from '@plumeria/react';

// Stretch — nine rows of one word. Row r is pushed away from the centre and
// stretched by the same breathing factor:
//   c(θ) = 0.28 · (1 + sin θ)
//   scaleY(r) = 1 + c · |r|,   offset(r) = r · 19cqi · (1 + c · |r| / 2)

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
  background: 'radial-gradient(ellipse at 50% 50%, rgb(255 79 43 / .24), transparent 66%), #0a101c',
  containerType: 'size',
});

const Frame = styled.div({
  position: 'relative',
  width: 'min(100cqw, 160cqh)',
  aspectRatio: '16 / 10',
  overflow: 'hidden',
  maskImage: 'linear-gradient(transparent, #000 22%, #000 78%, transparent)',
  animationName: turn,
  animationDuration: '7s',
  animationTimingFunction: 'linear',
  animationIterationCount: 'infinite',
  animationPlayState: (props: { state: string }) => props.state,
  containerType: 'inline-size',
  '@media (prefers-reduced-motion: reduce)': {
    animationPlayState: 'paused',
  },
});

const Row = styled.div({
  position: 'absolute',
  top: 'calc(50% - 9.5cqi)',
  right: 0,
  left: 0,
  font: "italic 400 17cqi/19cqi 'Instrument Serif', Georgia, serif",
  color: (p: { fill: string }) => p.fill,
  WebkitTextStrokeWidth: '1.2px',
  WebkitTextStrokeColor: (p: { stroke: string }) => p.stroke,
  textAlign: 'center',
  letterSpacing: '-.02em',
  whiteSpace: 'nowrap',
  transform:
    'translateY(calc(var(--r) * 19cqi * (1 + var(--c) * var(--ar) / 2))) scaleY(calc(1 + var(--c) * var(--ar)))',
  '--r': (p: { r: number }) => String(p.r),
  '--ar': (p: { r: number }) => String(Math.abs(p.r)),
  '--c': `calc(.28 * (1 + sin(var(${theta}))))`,
});

const rows = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((r) => ({
  r,
  fill: r === 0 ? '#fff' : 'transparent',
  stroke: r === 0 ? 'transparent' : `rgb(198 255 77 / ${(0.7 - Math.abs(r) * 0.1).toFixed(2)})`,
}));

export default function Stretch({ still = false }: { still?: boolean }) {
  return (
    <Stage role="img" aria-label="Stretch — nine rows of PLUMERIA breathing on a sine">
      <Frame state={still ? 'paused' : 'running'}>
        {rows.map((row) => (
          <Row key={row.r} r={row.r} fill={row.fill} stroke={row.stroke}>
            PLUMERIA
          </Row>
        ))}
      </Frame>
    </Stage>
  );
}
