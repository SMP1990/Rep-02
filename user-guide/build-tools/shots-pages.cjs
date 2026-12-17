// Screenshots for the "Edit your website pages" guide (site running on port 3990, see README.txt).
const fs = require('fs'), path = require('path');
const { start } = require('./cdp.cjs');
const annotate = require('./annotate.cjs');
const OUT = 'F:/ask-downloader/user-guide/pages-guide/shots';
const RAW = path.join(require('os').tmpdir(), 'pages-guide-raw');
fs.mkdirSync(RAW, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const URL0 = 'http://localhost:3990';
const HELP = `window.B=(t)=>[...document.querySelectorAll('button,a')].find(e=>e.textContent.trim().startsWith(t)&&e.getBoundingClientRect().width>0);
window.PN=(t)=>[...document.querySelectorAll('nav[aria-label="Pages"] button')].find(e=>e.textContent.includes(t));
window.SV=()=>[...document.querySelectorAll('button')].find(e=>e.textContent.includes('Save Pages'));
window.BAR=()=>SV().closest('[role=status]');window.SEC=()=>document.querySelector('section[aria-label$=" page"]');
window.SET=(sel,v)=>{const e=typeof sel==='string'?document.querySelector(sel):sel;const p=e.tagName==='TEXTAREA'?HTMLTextAreaElement:HTMLInputElement;Object.getOwnPropertyDescriptor(p.prototype,'value').set.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}));return e.value};1`;
(async () => {
  const b = await start(9341);
  const cap = async (name, rect, marks = [], pad = 10) => {
    await b.evalJs(HELP);
    let c = typeof rect === 'string' ? await b.rect(rect) : rect;
    if (!c) throw new Error(name + ': area not found');
    c = { x: Math.max(0, c.x - pad), y: Math.max(0, c.y - pad), width: c.width + pad * 2, height: c.height + pad * 2 };
    const raw = path.join(RAW, name + '.png'); await b.shot(raw, c);
    const rs = [];
    for (const [n, expr, pos] of marks) {
      const r = await b.rect(expr); if (!r) { console.log('  ! mark', name, n); continue; }
      rs.push({ n, pos, x: (r.x - c.x) * b.dsf, y: (r.y - c.y) * b.dsf, width: r.width * b.dsf, height: r.height * b.dsf });
    }
    await annotate(raw, path.join(OUT, name + '.png'), rs, b.dsf);
    console.log('ok', name, Math.round(c.width) + 'x' + Math.round(c.height), rs.length);
  };
  const click = async (e, w = 700) => { await b.evalJs(HELP); await b.evalJs(`(${e}).click()`); await b.sleep(w); };
  try {
    await b.view(1080, 820, 2);
    await b.go(URL0 + '/admin', 3000); await b.evalJs(HELP);
    await cap('01-login', `document.querySelector('form').parentElement`, [[1, `document.querySelector('input[type=email]').parentElement`], [2, `document.querySelector('input[type=password]').parentElement`], [3, `document.querySelector('button[type=submit]')`]]);
    await b.evalJs(`fetch('/api/admin/login',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'test@example.com',password:'TestPass12345'})}).then(r=>r.status)`);
    await b.evalJs(`localStorage.setItem('fdownloader_admin_auth','true')`);
    // Same starting text on every run, so the save bar really has something to save.
    await b.evalJs(`fetch('/api/site-config').then(r=>r.json()).then(d=>{const p=d.sitePages;p.about.intro='We build relations, not customers.';p.about.highlights[0].desc='Just paste the link of your video and get the file in seconds.';return fetch('/api/admin/site-pages',{method:'PUT',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({sitePages:p})})}).then(r=>r.status)`);
    await b.go(URL0 + '/admin', 3500);
    await b.evalJs(HELP);
    const ce = await b.rect(`B('Content Editor')`); console.log('menu', ce);
    await cap('02-menu', { x: 0, y: 0, width: 280, height: ce.y + ce.height + 70 }, [[1, `B('Content Editor')`]], 0);
    await click(`B('Content Editor')`, 1500);
    await cap('03-tabs', `B('Hero Section').parentElement`, [[1, `B('Pages')`]]);
    await click(`B('Pages')`, 900);
    await cap('04-list', `document.querySelector('nav[aria-label="Pages"]')`, [[1, `PN('About Us')`], [2, `PN('Contact')`], [3, `PN('Privacy')`], [4, `PN('Terms')`], [5, `PN('Legal')`]].map((m) => [...m, 'r']));
    await cap('05-about', `SEC()`, [[1, `SEC().querySelector('header a')`], [2, `document.querySelector('#about-heading')`], [3, `document.querySelector('#about-intro')`], [4, `[...document.querySelectorAll('button')].find(e=>e.textContent.includes('Highlight 1'))`], [5, `B('+ Add highlight')`], [6, `document.querySelector('#about-cta-heading')`], [7, `document.querySelector('#about-cta-text')`]]);
    await click(`[...document.querySelectorAll('button')].find(e=>e.textContent.includes('Highlight 1'))`);
    await cap('06-highlight', `[...document.querySelectorAll('button')].find(e=>e.textContent.includes('Highlight 1')).parentElement.parentElement`, [[1, `document.querySelector('[aria-label="Highlight 1 title"]')`, 'l'], [2, `document.querySelector('[aria-label="Highlight 1 description"]')`, 'l'], [3, `document.querySelector('[aria-label="Remove Highlight 1"]')`]]);
    await b.evalJs(`SET('#about-intro','We make simple, free online tools that anyone can use. No account is needed.')`); await b.sleep(500);
    await cap('07-typed', `document.querySelector('#about-intro').parentElement`, [[1, `document.querySelector('#about-intro')`]]);
    await b.view(800, 820, 2); await b.sleep(500); // narrower: bigger text in the picture
    await b.evalJs(`window.scrollTo(0,document.body.scrollHeight)`); await b.sleep(500);
    await cap('08-savebar', `BAR()`, [[1, `BAR().querySelector('p')`, 'r'], [2, `SV()`, 'r'], [3, `B('Discard')`, 'l']], 14);
    await click(`SV()`, 1100);
    await b.viewShot(path.join(RAW, 'view-saved.png'));
    const toast = `[...document.querySelectorAll('div')].filter(e=>e.textContent.trim().startsWith('Page content updated!')).pop()`;
    console.log('toast', await b.rect(toast));
    await cap('09-toast', `(()=>{let e=${toast};while(e.parentElement&&e.parentElement.getBoundingClientRect().height<110&&e.parentElement.getBoundingClientRect().width<520)e=e.parentElement;return e})()`, [], 10).catch((e) => console.log(e.message));
    await b.sleep(400); await cap('10-saved', `BAR()`, [[1, `BAR().querySelector('p')`, 'r']], 14);
    await b.view(1080, 820, 2); await b.sleep(500);
    // Terms: built-in text -> own text
    await click(`PN('Terms')`, 700);
    await cap('11-builtin', `SEC()`, [[1, `B('Write my own text')`]]);
    await click(`B('Write my own text')`, 700);
    await click(`[...document.querySelectorAll('button')].find(e=>e.textContent.includes('Section 1'))`, 600);
    await cap('12-sections', `SEC()`, [[1, `[...document.querySelectorAll('button')].find(e=>e.textContent.includes('Section 1'))`, 'l'], [2, `document.querySelector('[aria-label="Section 1 heading"]')`, 'l'], [3, `document.querySelector('[aria-label="Section 1 text"]')`, 'l'], [4, `document.querySelector('[aria-label="Remove Section 1"]')`], [5, `B('+ Add section')`], [6, `B('Go back to built-in')`]]);
    await b.evalJs(`window.confirm=()=>true;1`); await click(`B('Discard')`, 700);
    await click(`PN('Contact')`, 700);
    await cap('13-contact', `SEC()`, [[1, `document.querySelector('#contact-heading')`], [2, `document.querySelector('#contact-intro')`], [3, `document.querySelector('#contact-responseTime')`], [4, `document.querySelector('#contact-officeNote')`]]);
    await click(`PN('About Us')`, 700);
    await cap('14-reset', `SEC().querySelector('header')`, [[1, `B('Reset to default')`]]);
    await click(`B('FAQs')`, 800);
    await b.evalJs(HELP); const f = await b.rect(`(()=>{let e=B('Save All FAQs');while(e&&e.getBoundingClientRect().height<300)e=e.parentElement;return e})()`);
    await cap('15-faq', { ...f, height: Math.min(f.height, 470) }, [[1, `[...document.querySelectorAll('input')].find(e=>e.value.startsWith('Is '))`], [2, `[...document.querySelectorAll('textarea')].find(e=>e.value.startsWith('Yes'))`], [3, `B('Add FAQ')`], [4, `B('Save All FAQs')`]], 0);
    await b.go(URL0 + '/admin', 2500); await click(`B('Settings')`, 1500);
    const lbl = `[...document.querySelectorAll('p')].find(p=>p.textContent.trim().startsWith('Legal Pages'))`;
    await cap('16-legaldate', `(${lbl}).parentElement`, [[1, `(${lbl}).parentElement.querySelector('input')`]]);
    await cap('17-savesettings', `B('Save Site Settings').parentElement`, [[1, `B('Save Site Settings')`]]);
    await b.go(URL0 + '/about-us', 3500);
    const fo = await b.rect(`document.querySelector('footer')`); console.log('footer', fo);
    await cap('18-live', { x: 90, y: 110, width: 900, height: 460 }, [], 0);
    await b.view(390, 780, 2, true); await b.go(URL0 + '/admin', 3000);
    await cap('19-phone', { x: 0, y: 0, width: 390, height: 190 }, [[1, `[...document.querySelectorAll('button')].find(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.left>=0&&r.left<60&&r.top>=0&&r.top<80})`, 'r']], 0);
  } finally { b.close(); }
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
