import { chromium } from '/home/charlitosog/Documentos/SIT-CIIT/sit-ciit-dashboard/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage();
for (const [f,o] of [['es','CV_Carlos_Diaz_Vasquez.pdf'],['en','CV_Carlos_Diaz_Vasquez_EN.pdf']]) {
  await p.goto('file://'+process.cwd()+'/'+f+'.html'); await p.pdf({ path: '../'+o, format:'A4', printBackground:true, preferCSSPageSize:true });
}
await b.close();
