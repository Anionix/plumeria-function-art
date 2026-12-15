import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const slugs = [...readFileSync('src/showcase.ts','utf8').matchAll(/slug: '([^']+)'/g)].map(m=>m[1]);
const b = await chromium.launch();
const rows=[];
for (const slug of slugs) {
  const r = { slug };
  for (const mode of ['normal','reduce']) {
    const ctx = await b.newContext({ viewport: { width: 760, height: 760 }, reducedMotion: mode==='reduce'?'reduce':'no-preference' });
    const p = await ctx.newPage(); const errs=[];
    p.on('pageerror', e=>errs.push(e.message)); p.on('console', m=>m.type()==='error'&&errs.push(m.text()));
    await p.goto('http://localhost:4173/?w='+slug); await p.waitForTimeout(500);
    const st = () => p.evaluate(() => { const a=document.querySelector('[data-work]').getAnimations({subtree:true}); return { n:a.length, running:a.filter(x=>x.playState==='running').length }; });
    const s = await st();
    if (mode==='normal') { r.anims=s.n; r.running=s.running; await p.click('button'); await p.waitForTimeout(200); const s2=await st(); r.stillRunning=s2.running;
      await p.click('button'); await p.waitForTimeout(100);
      await p.evaluate(t => document.getAnimations().forEach(a => { a.pause(); a.currentTime = t; }), 3000); await p.waitForTimeout(150);
      await p.locator('[data-work]').screenshot({ path: 'shots/tile-'+slug+'.png' }); }
    else r.reducedRunning = s.running;
    r.errors=(r.errors||0)+errs.length; if(errs.length) r.err=errs[0].slice(0,120);
    await ctx.close();
  }
  rows.push(r);
}
console.table(rows); await b.close();
