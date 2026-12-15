import { styled } from '@plumeria/react';
import { useState } from 'react';
import { showcase } from '../showcase';
import { workOf } from './works';

const Page = styled.main({
  boxSizing: 'border-box',
  minHeight: '100vh',
  padding: 'clamp(20px, 4vw, 56px)',
  font: '400 15px/1.6 system-ui, sans-serif',
  color: '#e9edf2',
  background: '#0b0d10',
});

const Header = styled.header({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px 24px',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  marginBottom: '28px',
});

const Title = styled.h1({
  margin: 0,
  font: "italic 400 clamp(32px, 5vw, 56px)/1 'Instrument Serif', Georgia, serif",
});

const Lede = styled.p({
  maxWidth: '60ch',
  margin: '10px 0 0',
  color: '#9aa4b2',
});

const Toggle = styled.button({
  padding: '8px 14px',
  font: "500 13px/1 'JetBrains Mono', ui-monospace, monospace",
  color: 'inherit',
  cursor: 'pointer',
  background: 'transparent',
  border: '1px solid #39414d',
  borderRadius: '999px',
  ':hover': { borderColor: '#9aa4b2' },
});

const Grid = styled.ul({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: '20px',
  padding: 0,
  margin: 0,
  listStyle: 'none',
});

// The same 4:3 tile the Showcase grid uses.
const Tile = styled.div({
  aspectRatio: '4 / 3',
  overflow: 'hidden',
  background: '#000',
  borderRadius: '12px',
});

const Caption = styled.div({
  display: 'flex',
  gap: '12px',
  justifyContent: 'space-between',
  padding: '10px 2px 0',
});

const Name = styled.span({
  fontWeight: 600,
});

const Formula = styled.code({
  font: "400 12px/1.6 'JetBrains Mono', ui-monospace, monospace",
  color: '#9aa4b2',
  textAlign: 'right',
});

export function App() {
  const only = new URLSearchParams(location.search).get('w');
  const [still, setStill] = useState(false);
  const items = only ? showcase.filter((item) => item.slug === only) : showcase;

  return (
    <Page>
      <Header>
        <div>
          <Title>Function Art</Title>
          <Lede>
            Pieces drawn only with CSS and written with Plumeria. Each one is a formula: the geometry is computed once,
            and typed variables move it.
          </Lede>
        </div>
        <Toggle type="button" aria-pressed={still} onClick={() => setStill(!still)}>
          {still ? 'play' : 'pause'}
        </Toggle>
      </Header>
      <Grid>
        {items.map((item) => {
          const Work = workOf(item.slug);
          return (
            <li key={item.slug}>
              <Tile data-work={item.slug}>{Work && <Work still={still} />}</Tile>
              <Caption>
                <Name>{item.title}</Name>
                <Formula>{item.formula}</Formula>
              </Caption>
            </li>
          );
        })}
      </Grid>
    </Page>
  );
}
