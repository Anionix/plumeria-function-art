import { chromium } from 'playwright';
// usage: node shoot.mjs slug [t1,t2,...ms]
const [slug, ts='0,3000,6000'] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 660, height: 500 } });
const errs=[]; p.on('console', m => m.type()==='error' && errs.push(m.text())); p.on('pageerror', e=>errs.push(e.message));
await p.goto('http://localhost:4173/?w='+slug); await p.waitForTimeout(600);
const shots=[];
for (const t of ts.split(',').map(Number)) {
  await p.evaluate(t => document.getAnimations().forEach(a => { a.pause(); a.currentTime = t; }), t);
  await p.waitForTimeout(120);
  const f='shots/'+slug+'-'+t+'.png'; await p.locator('[data-work]').first().screenshot({ path: f }); shots.push(f);
}
const n = await p.evaluate(() => ({ anims: document.getAnimations().length, nodes: document.querySelectorAll('[data-work] *').length }));
console.log(slug, JSON.stringify(n), errs.length? errs : 'no errors');
await b.close();
