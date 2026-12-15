import * as css from '@plumeria/core';
import { styled } from '@plumeria/react';

// Ported from Lumenia Planet Museum's Material Sphere
// (https://github.com/Anionix/lumenia-planet-museum).
// 24 leaf tiles in a woven grid turn slowly inside a lit sphere.

const turn = css.keyframes({
  to: {
    transform: 'rotate(1turn)',
  },
});

const Stage = styled.div({
  display: 'grid',
  placeItems: 'center',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  background: 'radial-gradient(ellipse at 50% 55%, #242923, #111313 70%)',
  containerType: 'size',
});

const Sphere = styled.div({
  position: 'relative',
  width: '64cqmin',
  aspectRatio: '1',
  overflow: 'hidden',
  backgroundColor: '#183b36',
  borderRadius: '50%',
  boxShadow: '0 4cqmin 8cqmin #00000088',
  isolation: 'isolate',
});

const Pattern = styled.div({
  position: 'absolute',
  inset: 0,
  animationName: turn,
  animationDuration: '24s',
  animationTimingFunction: 'linear',
  animationIterationCount: 'infinite',
  animationPlayState: (props: { state: string }) => props.state,
  '@media (prefers-reduced-motion: reduce)': {
    animationName: 'none',
  },
});

const Leaf = styled.span({
  position: 'absolute',
  top: (props: { top: string }) => props.top,
  left: (props: { left: string }) => props.left,
  width: '18%',
  height: '18%',
  backgroundColor: (props: { color: string }) => props.color,
  borderRadius: '90% 10% 85% 15%',
  boxShadow: (props: { echo: string }) => props.echo,
  transform: (props: { turn: string }) => props.turn,
});

const Shading = styled.div({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  backgroundImage: 'radial-gradient(circle at 28% 24%, #ffffff66 0%, transparent 42%, #00000099 100%)',
  borderRadius: '50%',
  boxShadow: 'inset -3cqmin -4cqmin 6cqmin #00000055',
});

const palette = ['#183b36', '#e4d4ac', '#9bad77', '#ac5148'];

// Same layout rule as the museum's generated schema:
// rows step 16%, columns drift 2% per leaf, colours and quarter turns cycle by four.
const leaves = Array.from({ length: 24 }, (_, n) => ({
  top: `${12 + 16 * (n % 5)}%`,
  left: `${12 + 2 * (n % 16)}%`,
  color: palette[n % 4],
  echo: `4cqmin 0 0 ${palette[(n + 1) % 4]}`,
  turn: `rotate(${90 * (n % 4)}deg)`,
}));

export default function LumeniaSphere({ still = false }: { still?: boolean }) {
  return (
    <Stage role="img" aria-label="Lumenia Sphere — woven leaves turning inside a lit sphere">
      <Sphere>
        <Pattern state={still ? 'paused' : 'running'}>
          {leaves.map((leaf) => (
            <Leaf key={`${leaf.top}-${leaf.left}`} {...leaf} />
          ))}
        </Pattern>
        <Shading />
      </Sphere>
    </Stage>
  );
}
