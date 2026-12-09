import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto('file://' + process.cwd() + '/tools/og.html'); await p.screenshot({ path: 'public/og.png' }); await b.close();
