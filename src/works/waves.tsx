import * as css from '@plumeria/core';
import { styled } from '@plumeria/react';

// Waves — three bands made of one tiled half-circle gradient.
// Each band slides sideways at its own speed and bobs on a sine,
// a quarter-turn apart:
//   bob(b) = sin(θ + 90°·b) · 1.6cqi,   period 11s, 8s (reversed), 5.5s

const theta = css.varType({ syntax: '<angle>', initialValue: '0deg', inherits: true });

const turn = css.keyframes({
  to: {
    [theta]: '360deg'
  },
});

const slide = css.keyframes({
  from: {
    backgroundPosition: '0 0, 0 calc(8cqi - 1px)'
  },
  to: {
    backgroundPosition: '14cqi 0, 0 calc(8cqi - 1px)'
  },
});

const Stage = styled.div({
  display: 'grid',
  placeItems: 'center',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  background: 'linear-gradient(#0a1230, #12306e 70%, #0a101c)',
  containerType: 'size',
});

const Frame = styled.div({
  position: 'relative',
  width: 'min(100cqw, 160cqh)',
  aspectRatio: '16 / 10',
  animationName: turn,
  animationDuration: '6s',
  animationTimingFunction: 'linear',
  animationIterationCount: 'infinite',
  animationPlayState: 'var(--play)',
  containerType: 'inline-size',
  '--play': (props: { state: string }) => props.state,
  '@media (prefers-reduced-motion: reduce)': {
    '--play': 'paused',
  },
});

const Sun = styled.div({
  position: 'absolute',
  top: '14%',
  left: '50%',
  width: '26cqi',
  aspectRatio: '1',
  background: 'radial-gradient(circle, #ff6b6b, rgb(255 107 107 / 0) 70%)',
  borderRadius: '50%',
  translate: '-50% 0',
});

const Band = styled.div({
  position: 'absolute',
  right: '-50cqi',
  bottom: '-40cqi',
  left: '-50cqi',
  height: (p: { h: string }) => p.h,
  paddingBottom: '36cqi',
  background: (p: { c: string }) =>
    `radial-gradient(circle at 50% 100%, ${p.c} 0 66%, transparent 67%) 0 0 / 14cqi 8cqi repeat-x, linear-gradient(${p.c}, ${p.c}) 0 calc(8cqi - 1px) / 100% 100% no-repeat`,
  translate: `0 calc(sin(calc(var(${theta}) + var(--phase))) * 1.6cqi)`,
  animationName: slide,
  animationDuration: (p: { period: string }) => p.period,
  animationTimingFunction: 'linear',
  animationIterationCount: 'infinite',
  animationDirection: (p: { direction: string }) => p.direction,
  animationPlayState: 'var(--play)',
  '--phase': (p: { phase: string }) => p.phase,
});

const bands = [
  { c: '#ff4f2b', h: '62%', period: '11s', direction: 'normal', phase: '0deg' },
  { c: '#269efa', h: '50%', period: '8s', direction: 'reverse', phase: '90deg' },
  { c: '#a3e635', h: '38%', period: '5.5s', direction: 'normal', phase: '180deg' },
];

export default function Waves({ still = false }: { still?: boolean }) {
  return (
    <Stage role="img" aria-label="Waves — three tiled bands rolling under a red sun">
      <Frame state={still ? 'paused' : 'running'}>
        <Sun />
        {bands.map((b) => (
          <Band key={b.c} c={b.c} h={b.h} period={b.period} direction={b.direction} phase={b.phase} />
        ))}
      </Frame>
    </Stage>
  );
}
