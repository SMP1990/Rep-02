// pages-guide/guide.body.html + guide.css -> pages-guide/How-to-Edit-Website-Pages.pdf
const fs = require('fs'); const { start } = require('./cdp.cjs');
const D = 'F:/ask-downloader/user-guide/pages-guide';
(async () => {
  const tmp = `${D}/guide.html`;
  fs.writeFileSync(tmp, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>How to edit your website pages</title><style>${fs.readFileSync(D + '/guide.css', 'utf8')}</style></head><body>${fs.readFileSync(D + '/guide.body.html', 'utf8')}</body></html>`);
  const b = await start(9342);
  try {
    await b.view(560, 794, 1); await b.go('file:///' + tmp, 2500);
    console.log('broken images:', await b.evalJs(`[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src).join()`));
    const r = await b.send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<div></div>',
      footerTemplate: '<div style="font:8px Arial;width:100%;text-align:center;color:#7a7390"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
    const out = `${D}/How-to-Edit-Website-Pages.pdf`; fs.writeFileSync(out, Buffer.from(r.data, 'base64'));
    console.log(Math.round(fs.statSync(out).size / 1024) + ' KB, pages', (fs.readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length, 'sections', await b.evalJs('document.querySelectorAll("section").length'));
  } finally { b.close(); fs.unlinkSync(tmp); }
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
