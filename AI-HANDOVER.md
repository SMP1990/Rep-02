# AI handover Ã¢â‚¬â€ read this first

This file lets a new AI session (Claude Code or any other) continue the work
without the old chat. Read it fully, then `ask-downloader/CLAUDE.md` (owner
rules and site details) and `TOOLS-GUIDE.md` (tools map), before changing
anything.

> ## MOVED 2026-11-26: new Hostinger account + REAL domain `toolytip.com`
> The owner moved the site from `social.al-marifat.org` (account `u770730940`) to a NEW Hostinger account (`u566289350`)
> and the **real domain `https://toolytip.com`** (owner: "yehe real domain ha"). Deploys now go to the NEW account
> (hPanel -> toolytip.com -> Deployments). How it was done and what is left:
> - Deploy settings: framework preset **Express**, Package manager `npm`, **Entry file `dist/server.cjs`** (this preset has
>   no build-command field; the ZIP already carries `dist/`). Hostinger's default `server.js` gave "Entry file not found".
> - `public_html/.htaccess` holds the Passenger lines that send the domain to the Node app (PassengerAppRoot
>   `/home/u566289350/domains/toolytip.com/hbuilds/current/nodejs`, PassengerStartupFile `dist/server.cjs`, node 22).
>   The owner deleted it once by accident -> **403 Forbidden**; it was rewritten by hand from the old account's copy
>   (the `NODE_OPTIONS ... preload-timestamp.js` line was left out on purpose). **Never upload into or clean `public_html`.**
> - yt-dlp: the 6 parts were moved to `/home/u566289350/domains/toolytip.com/.ytdlp`; `/api/health` showed
>   `ready: true`, checksum OK, permanent copy saved there. ffmpeg ready. SMTP and MySQL not set (MySQL not needed).
> - Env vars set: ADMIN_EMAIL, ADMIN_PASSWORD, FASTSAVER_API_KEY, SAVERAPI_KEY (+ MYMEMORY_EMAIL if the owner filled it);
>   DB_* rows removed.
> - Data: Admin -> Settings -> Backup on the old site (19.5 MB .json) restored on the new site. The owner says everything
>   works. Sound MP3 files are NOT in that backup: `/sounds` was empty until "Run now" in `/admin/sounds` re-downloads
>   approved MP3s (not yet confirmed). Uploads over 60 MB are not in the backup either (owner saw no problem).
> - An hPanel Files backup of the old account was prepared on 2026-11-26 (safety copy, not used for the move).
> - **STILL TO DO:** confirm approved sound MP3s are back; 301 redirect from the old domain to toolytip.com (keep the old
>   blog links' traffic); add toolytip.com to Google Search Console + submit sitemap; SSH key for the new account if wanted
>   (the "Server access" section below is for the OLD account); Google switch decision (below).
>
> ## Google switch - remind the owner when the domain changes
> **2026-11-26: the real domain is now live (toolytip.com). The owner was reminded and shown the checklist below; the
> switch stays OFF until he gives a clear yes (step 1, listening and rejecting songs, comes first).**
> **Owner decision 2026-11-07:** keep `SOUNDS_OPEN_TO_SEARCH = false` (`ask-downloader/server/soundsPublic.ts`)
> because the site is still on a **testing domain** (`social.al-marifat.org`). OFF means: `/sounds` and every sound page work for
> visitors (header link, home section, footer Report Content link) but are `noindex` and are NOT in `sitemap.xml`, so Google does not list them.
> **When the owner says the real domain is live (or the domain changes), ASK/REMIND HIM** to decide about turning it ON. Checklist then:
> 1. Owner listens to the approved sounds and Rejects songs/edits/copyrighted ones (e.g. nostalgia.zz, 60 s) BEFORE the switch (once Google indexes a page, removal takes days).
> 2. Only on his clear yes: set the constant to `true`, `npm run lint && npm run build`, make a small ZIP, push, owner deploys.
> 3. Open `/sitemap.xml` on the real domain: `/sounds` and each approved sound must be listed; check a sound page says `index, follow`.
> 4. Owner submits the sitemap in Google Search Console for the real domain (guide him one click at a time).
> 5. Optional first: serve the MP3 from a path outside `/api/` (robots.txt has `Disallow: /api/`) so Google can reach the audio file; check the Report Content page works on the new domain.
> 6. Also check that data (`.fdownloader-data`, the saved MP3s in its `sounds/` folder) is present on the new domain/host.
>
Last updated: 2026-12-10 (v53 = nodemailer 6 -> 10 update is LIVE; Hostinger vulnerabilities 69 -> 4, the 4 left are on purpose; see section 6 first bullets). Older line: 2026-11-18 (v48 = server paints the home heading for LCP, built not deployed; v47 is live; see section 6 first bullet). Older line: 2026-11-07, end of day (v39 built = whole public Sounds front end; Google switch still OFF; owner to deploy and test; see section 6 "NEWEST" and `PLAN-TRENDING-SOUNDS.md` section 13).

**Where the owner keeps it on his PC (since 2026-10-27):** `F:\ask-downloader` (a full git clone of `SMP1990/Rep-02`,
already on branch `claude/upbeat-archimedes-266v06`). Open Claude Code in that folder, then say: "AI-HANDOVER.md parho
aur batao kahan par hain". On 2026-10-27 the file `ask-downloader-v21-light-fonts.zip` from his Downloads folder was
compared with this branch: the zip is byte-for-byte the same as `releases/ask-downloader-v21-light-fonts.zip`, and its
source is identical to `ask-downloader/` (only the `dist/` build output is not in git). So GitHub and the zip were equal
and nothing newer existed on the PC. Confirmed on 2026-10-27 over SSH: the build live on Hostinger was v21 (16 Oct).
The owner then deployed **v22** the same day (see section 6).

## 1. Where the work is

| What | Where |
|---|---|
| GitHub repo | `SMP1990/Rep-02` (owner account: **SMP1990**) |
| **Branch with all this work** | **`claude/upbeat-archimedes-266v06`** |
| Repo default branch | `claude/hello-a3y98x` Ã¢â‚¬â€ a DIFFERENT project (Haven Realty WordPress). Do not build on it. |
| Backup copy (locked) | branch `backup/tools-v1`, tag/release `tools-v1` (state of commit `1ed196e`) |
| Live site | **https://toolytip.com** (real domain since 2026-11-26, new Hostinger account `u566289350`, "Web Apps", Node.js). Old: https://social.al-marifat.org (account `u770730940`) |

A new session usually starts on the default branch or on a fresh branch made
from it. **First step in every new session:**

```bash
git fetch origin claude/upbeat-archimedes-266v06
git checkout claude/upbeat-archimedes-266v06   # or: merge it into the session's own branch
```

If the session must push to its own new branch, base that branch on
`claude/upbeat-archimedes-266v06` (never on the default branch), so nothing is
lost. Branches matching `claude/*` and `backup/*`, and tags `tools-v*`, are
protected on GitHub (no delete, no force-push).

> **Planned next feature (not built):** daily auto-updated **Trending Sounds** directory with admin panel, full SEO and
> a free-tier API fallback chain. Full agreed plan, test results and step order (start at Step A): **`PLAN-TRENDING-SOUNDS.md`**.
> Owner decisions of 2026-11-04 (section 11 of that plan): stay on Hostinger; only spoken-word memes, funny dialogues, SFX
> and AI voice templates (no commercial music); a "Report Content" page with admin review (no auto-delete) before any public sound page.
> Step A is NOT started yet; ask the owner first and also ask whether v26 is deployed.

## 2. The owner and how to work

- Non-developer. Writes **Roman Urdu**; answer in Roman Urdu, keep code and
  commands in English. Short, plain answers; no jargon.
- **One step at a time**: do a step, test it, report, then ask before the next.
- **Check the existing code first**; never redo or break existing work.
- **New tools must not affect** site speed, security, SEO or any existing
  feature, and must not conflict with existing code.
- Every visible word in **11 languages**: en, ur, ar, hi, es, pt, fr, de, id, ru, ja
  (ur and ar are right-to-left).
- Honest reviews; say clearly what is not verified.
- Deploy is **ZIP upload in hPanel** (Deployments Ã¢â€ â€™ Settings and redeploy Ã¢â€ â€™ Upload new files). SSH exists now (see
  "Server access" below) but is for **looking only**, not for deploying. Deliver a complete project ZIP in
  `releases/` and give the owner a download link:
  `https://github.com/SMP1990/Rep-02/raw/<commit>/releases/<zip-name>.zip`
- The deploy ZIP must stay small: no heavy files, no `node_modules`, no `.map`.
- Do not make the owner test again and again: **measure first, decide the
  approach from numbers, test fully here, then deliver**. (The Background
  Remover cost hours because the browser approach was chosen on a guess and
  phones were not considered; the server approach was right.)
- In this project, browser-based heavy work is slow on cheap Android phones
  (4 GB RAM): avoid it, or measure on a phone-like setup first.

## 3. The site (short)

`ask-downloader/` Ã¢â‚¬â€ React 19 + Vite + Tailwind client, Express server
(`server.ts` + `server/`), JSON file storage in a data folder outside the app
(survives redeploys). Admin at `/admin`. Full details, commands, deploy steps
and translation/SEO rules: **`ask-downloader/CLAUDE.md`**.

Commands (inside `ask-downloader/`): `npm install`, `npm run lint`
(tsc, must pass), `npm run build`, then
`rm -f dist/server.cjs.map` and
`zip -qr ../releases/<name>.zip . -x "node_modules/*" -x ".git/*"`.

Hosting: Hostinger **Business** plan: 3 GB RAM, CPU limit 100% (Ã¢â€°Ë† 1 core),
50 GB disk, shared by 3 websites.

## 4. Tools added so far

Home page section **"Free Online Tools"** (above "Trending Stories"): 8 tiles,
phones show 4 per swipe page. Config: `ask-downloader/src/config/tools.ts`.

| # | Tool | Page | Status |
|---|---|---|---|
| 1 | Background Remover | `/background-remover` | Live. Runs **on the server** (onnxruntime-node in a worker thread, ISNet 768px + U2Net "Need better results?"), browser fallback if the server can't. |
| 2 | Password Generator | `/password-generator` | Live. Runs in the browser (Web Crypto), nothing sent or stored. Logic ported from generate-password (MIT). |
| 3 | Age Calculator | `/age-calculator` | Built 2026-10-11. Runs in the browser (`lib/age.ts`, no library), nothing sent or stored. 29 Feb birthdays count on 28 Feb in common years (owner's choice). Its page links to the other live tools (`tools/shared/RelatedTools.tsx`, on this page only, owner's choice). |
| 4 | Word Counter | `/word-counter` | Built 2026-10-12. Runs in the browser (`lib/count.ts`): words = whitespace-separated pieces with a letter/digit; Japanese/Chinese/Thai via `Intl.Segmenter` only when present (10x slower, measured); characters = Unicode graphemes (fast path verified against Intl.Segmenter on 20,000 random texts); text over 20,000 chars is counted when typing pauses (`lib/useSettled.ts`). Paste/Copy/Clear with Undo. |
| 5 | Image Compressor | `/image-compressor` | Built 2026-10-13, ideas from Sethispr/image-compressor (MIT). Runs in the browser in Web Workers (`lib/worker.ts` builds to `assets/worker-*.js`, which server.ts already lets use WebAssembly Ã¢â‚¬â€ no server change). Codecs: jSquash (Apache-2.0) MozJPEG / WebP (Safari only) / OxiPNG, bundled, loaded on demand; WebP uses the browser's own encoder (same size, measured). No AVIF (14Ã¢â‚¬â€œ31 s per photo). Phones 1 image at a time, desktop 2. Target-size mode keeps quality >= 40 and shrinks the image instead. |
| 6Ã¢â‚¬â€œ8 | "Coming soon" | Ã¢â‚¬â€ | Placeholders. The owner said more tools will come. |

**Admin Ã¢â€ â€™ Tools SEO & FAQ** (`src/pages/ToolsSeoPage.tsx`): per tool meta
title ({brand}), description, keywords, share image, noindex, and the FAQ.
Data file `toolsContent`; admin text is machine-translated into all languages
(like the home FAQ). Built-in FAQ items keep their human translations.

How to add the next tool (registry, page, route, tile, SEO, FAQ): see
**`TOOLS-GUIDE.md` Ã¢â€ â€™ "Adding the next tool"**. Reuse
`src/tools/shared/ToolGuide.tsx` and `src/tools/shared/useToolSeo.ts`.

## 5. Important technical facts (learned the hard way)

- Background Remover models (int8, split in 15 MB parts) are in
  `bg-remover-tool/model` (ISNet, commit `d472b3d`) and `bg-remover-tool/model-hd`
  (U2Net, commit `bfcf318`). The server downloads them from GitHub raw /
  jsDelivr into its data folder; they are NOT in the deploy ZIP. Never delete
  those commits.
- `onnxruntime-node` is an **optional** dependency; `.npmrc` has
  `onnxruntime-node-install=skip` so Hostinger does not download 400 MB of
  CUDA files. The model must run in a **worker thread** (`server/bgWorker.ts`,
  built to `dist/bg-worker.cjs`); on the main thread it froze the whole site
  for seconds.
- Phones: WebGPU on cheap Android GPUs froze the screen and gave broken
  output Ã¢â‚¬â€ never use the GPU on phones (`isPhone()` in `lib/models.ts`).
- Hidden test mode on the Background Remover page: `?test=1` shows timings
  (used to diagnose a real phone).
- Tool pages that need special headers (Background Remover: COOP/COEP + CDN
  CSP, `TOOL_PAGES` in `server.ts`) open with a full page load
  (`fullLoad: true` in tools.ts). Other tools use normal navigation and the
  site's normal strict CSP.
- Translations of tool texts live in the tool's own folder
  (`src/tools/<tool>/i18n/*.ts`), so they load only with that tool's page;
  the tile's two words are in `src/translations/extra/*.ts` (`toolsHub`).
- TypeScript quirks of this project: `noUnusedLocals` is on; use `Fragment key`
  instead of `key` on typed components.
- Testing here: Playwright + Chromium at `/opt/pw-browsers/chromium-1194`;
  run the production server with
  `DATA_DIR=<tmp> NODE_ENV=production PORT=3999 node dist/server.cjs`;
  first admin via `POST /api/admin/setup`. Always check desktop and a
  390 px-wide phone, English + Urdu + one Latin language, and that the admin
  pages still open.
- The owner may also work on a Windows PC (PowerShell, no `zip`/`rm`): build
  the deploy ZIP with .NET `System.IO.Compression` using `/` in entry names
  (PowerShell 5's `Compress-Archive` writes `\`, which breaks on Linux), and
  start Vite with `--host 127.0.0.1` so the browser can reach it.

## 6. Last state

- **Hostinger "vulnerabilities" after v53 (2026-12-10): 69 -> 4. Owner agreed to LEAVE these 4 for now.** (1) esbuild 0.25.12 "high" GHSA-gv7w-rqvm-qjhr: a WITHDRAWN advisory (the real issue is in deno-esbuild, not npm esbuild); this copy is vite 6's own esbuild (build only), and vite 6 needs `^0.25`, so do not force it with `overrides`. (2-4) css-what 6.2.2, 3 moderate (fix 8.1.0): pulled in by cheerio -> cheerio-select / css-select, which pin `^6`; forcing 8.x could break the Facebook / Instagram / Threads extractors. Checked: our cheerio code (`server/fbExtractor.ts`, `igExtractor.ts`, `threadsExtractor.ts`, `svgSanitize.ts`) uses only selectors written in the code, never user input, so these do not apply. They go away by themselves when cheerio moves to css-what 8 or when vite gets a major update. Read the live list with the Hostinger connector: `hosting_nodejs_list-vulnerabilities` (username `u566289350`, domain `toolytip.com`).
- **v53 (2026-12-10) - DEPLOYED by the owner (Hostinger build completed 13:48 UTC from `ask-downloader-v53-nodemailer-update.zip`): nodemailer 6.10.1 -> 10.6.6.** ZIP: `releases/ask-downloader-v53-nodemailer-update.zip` (553 files, same list as v52; contains v52). Only `package.json` / `package-lock.json` changed (still an optionalDependency). Breaking changes read in its CHANGELOG (Node >= 20; TLS checks for remote attachments/OAuth; `NoAuth` -> `ENOAUTH`; SES v2 only): none touch `server/mailer.ts` (plain SMTP host/port/auth, `sendMail` with from/to/subject/html/text). `npm audit` now lists only css-what (4 moderate, pinned to 6.x by cheerio, see v52). **Tested:** lint, build; local production server with SMTP pointed at a local test SMTP sink: `/api/health` email available, `POST /api/subscribe` -> `emailSent: true`, the sink received the confirmation email (text + HTML, correct from/to/subject), its link `/api/newsletter/verify?token=...` -> 200 and the subscriber became `verified`; /, /admin, /blog 200. Live has no SMTP set, so live sends no mail either way.
- **v52 DEPLOYED by the owner 2026-12-10** (Hostinger build completed 13:31 UTC from `ask-downloader-v52-security-admin-scroll.zip`; checked: toolytip.com /, /admin, /blog 200, `/api/health` imageOptimisation available, i.e. sharp 0.35 works live).
- **v52 (2026-12-10): security updates + scrollable admin sidebar.** ZIP: `releases/ask-downloader-v52-security-admin-scroll.zip` (553 files, same list as v50; no `.map`). Commit `1e0a713`.
  - **Why:** hPanel showed "Fix vulnerabilities 69" for toolytip.com. Read through the Hostinger connector (`hosting_nodejs_list-vulnerabilities`): 69 advisories in 10 npm packages (1 critical, 25 high, 38 moderate, 4 low, 1 unknown): nodemailer 24, undici 20 (via cheerio), mysql2 10, vite 5, sharp 3, css-what 3 (via cheerio), esbuild / body-parser / qs / source-map-js 1 each. Hostinger's own "auto-fix" does NOT work here: the site is deployed from a ZIP (build `source_type: archive`), and auto-fix only opens PRs for GitHub-connected sites. The mysql2 critical (SQL injection on non-UTF-8 charsets) does not apply: `server/db.ts` sets no charset (default utf8mb4) and the live site has no DB_* vars at all.
  - **Updated:** mysql2 3.24.4 -> 3.26.6, sharp 0.34.5 -> 0.35.6 (optional dep, Node >= 20.9; live is Node 22), vite 6.4.3 -> 6.4.6, esbuild 0.25.12 -> 0.28.2 (devDep, used by the build script; vite keeps its own 0.25.12 inside), and with `npm update`: undici 7.30.5, body-parser 1.20.9, qs 6.16.3, source-map-js 1.3.0. **`vite` must stay in `dependencies`**: `server.ts` imports it at the top and esbuild builds with `--packages=external`, so `dist/server.cjs` requires it at runtime (npm install moved it to devDependencies once; it was put back). The lock file has `@img/sharp-linux-x64` 0.35.6 for Hostinger.
  - **Still open (`npm audit`: 5 left):** nodemailer (needs a major update 6 -> 7+; NEXT STEP, owner wants it after deploying v52; only `server/mailer.ts` uses it, and SMTP is not set on the live site, so it is not used live today; test sending a mail after the update) and css-what (cheerio-select/css-select pin `^6`; moderate; our code passes no user input to selectors). Hostinger's count will drop only after its next periodic scan.
  - **Admin sidebar:** `src/components/Sidebar.tsx`: the brand + tabs area is `flex-1 min-h-0 overflow-y-auto` with a thin white scrollbar, the theme/user footer is `shrink-0`, so on short screens every tab is reachable without zooming out (owner's request).
  - **Tested:** lint, build; local production server: /, /admin, /blog, /sounds, /background-remover, /image-compressor, /sitemap.xml, /robots.txt all 200, `/api/health` imageOptimisation available; sharp (PNG -> WebP), cheerio, undici, mysql2 loaded and run in Node; admin at 1280x600: scrollbar shows, scrolled to the end, Settings opens; phone 390x700: menu scrolls to "View Public Blog". **Not tested:** the live deploy (owner checks the site and `/admin` after upload).
- **TO FIX NEXT (owner asked 2026-11-18, from a checked outside audit; NOT done yet):** the owner pasted a generic "technical audit" list; each point was checked against the code and the live HTML. Most points were already done or wrong (server meta/canonical/og tags, sitemap 85 links, robots, RSS, landmarks header/nav/main/footer, one h1, manifest + icons all 200, hero shell `aria-hidden` is on purpose, the 11 modulepreloads are the home page's own chunks; SSR/Next.js NOT advised). Real items to fix:
  1. The downloader link input (`src/components/ToolPlatformCard.tsx`, `<input id="input-${platform}-url">`) has no `<label>` / `aria-label`, only a placeholder. Add a translated `aria-label` (11 languages).
  2. `og:image` / `twitter:image` are missing on the live home page because Admin -> Settings share image (`settings.ogImage`) is empty. No code: the owner uploads a 1200x630 image there (guide him).
  3. Plus Jakarta Sans still comes from Google Fonts (`index.html` preload + `src/loadFonts.ts`). Option: self-host its latin woff2 like Fraunces (`public/fonts/`, OFL licence). Small gain only (it does not block paint); check PageSpeed after.
  4. Seen in passing: the cross-platform alert in `ToolPlatformCard.tsx` ("Detected ... link. Switch to ... tab?") is hard-coded English; move to `translations/extra` (11 languages).
- **v50 RESULT (deployed 2026-11-18, PageSpeed):** Mobile **82** (FCP 1.1 s, LCP 4.4 s, TBT 70 ms, CLS 0, SI 4.2 s); Desktop **95** (FCP 0.3 s, LCP **0.3 s**, TBT 140 ms this run, CLS 0, SI 1.7 s). **New finding:** the mobile LCP element is now the downloader input's PLACEHOLDER text (`-webkit-input-placeholder`, render delay 2,440 ms), not the heading. The admin's placeholder "Paste Facebook video or reel link here (e.g., facebook.com/reel/...)" is 503 px of text in a 210 px box (16 px, line 24 px) and appears only after the JS has run, so it beats the early heading (254 x 22 px). Options: (A, no code, owner's choice) shorten the placeholder in Admin -> Content Editor (field `inputPlaceholder`), e.g. "Paste video link here", then re-run PageSpeed; (B, code, bigger) also paint the downloader input in the hero shell. Do NOT hide or fake text just to game the metric.
- **v50 (2026-11-18) - DEPLOYED: Fraunces served by the site itself.** Owner asked for the font step and "mobile 95+" without disturbing anything. The heading font Fraunces (Google Fonts v38, the exact same 6 woff2 files: latin / latin-ext / vietnamese, normal + italic, variable weight; license `OFL.txt`) is now in `public/fonts/fraunces/`, declared in `src/fraunces.css` (imported first in `main.tsx`, same unicode ranges, `font-weight: 400 800` normal and `500 600` italic, `font-display: swap`). Fraunces is removed from the Google Fonts URL in `index.html` (Plus Jakarta Sans still comes from Google, preconnects kept) and `index.html` preloads `/fonts/fraunces/fraunces-latin.woff2` (67 KB) at the top of <head>. The hero shell script (`server/heroShell.ts`) now just awaits `document.fonts.load('800/700 1em Fraunces')` (no Google stylesheet any more); `loadFonts.ts` is back to its v48 state. Tested locally: font served as `font/woff2`, cache 1 day; only the self-hosted latin file loads (no Google Fraunces request); headings measure exactly the same as the live site (home h1 text 254 px, blog h1 287 px at 412 px wide; word-counter headings same sizes); shell heading shows with Fraunces without JS; no failed requests. NOT measured: PageSpeed (after deploy). Honest note to the owner: mobile 95+ is not promised; mobile LCP is a simulation where the font and ~1 MB of JS share slow 4G.
  - ZIP: `releases/ask-downloader-v50-self-hosted-heading-font.zip` (553 files = v49 + 7 font/licence files + `src/fraunces.css`).
- **v49 RESULT (deployed by the owner 2026-11-18, PageSpeed re-run):** **Desktop 79 -> 98** (FCP 0.3 s, LCP 0.8 s, TBT 0, CLS 0, Speed Index 1.4 s). **Mobile 81-82** (two runs: LCP 4.6 / 4.7 s, FCP 1.1 s, TBT 0-10 ms, CLS 0, Speed Index 4.3-4.4 s). On mobile the LCP element is now the SHELL heading (`P > SPAN`), observed "element render delay" 1,480 ms (was 2,900 ms in v47), but Lighthouse's SIMULATED mobile LCP stays ~4.6 s: on simulated slow 4G the shell text waits for Fraunces (Google Fonts CSS -> font file, on another host) while ~1 MB of JS downloads at the same time (modulepreload). Ideas if the owner wants mobile LCP < 2.5 s in the lab: (a) self-host the Fraunces latin 700/800 woff2 and preload it first in <head> (no extra host, starts at once); (b) show the shell text at once in a fallback font whose metrics are adjusted (size-adjust) to Fraunces so the real heading is not larger; (c) lower the priority of the home JS preloads. Each needs a PageSpeed check after deploy. Note for the owner: Google ranks on real-visitor data (Search Console Core Web Vitals), which is "No Data" for now; the lab number is a simulation.
- **v49 (2026-11-18) - DEPLOYED: font fix for the v48 hero shell.** v48 was deployed and PageSpeed re-run (mobile): Performance 80 -> **82**, Speed Index 5.3 -> **4.0 s**, TBT 10 ms, CLS 0.001, FCP 1.1 s, but **LCP still 4.6 s** and the LCP element was the REAL `h1 > span`, not the shell. Cause (measured on the live site, 412 px): the shell's heading was first painted in the fallback font (217 px wide) and the real heading later in Fraunces (254 px wide); Chrome counts a later, larger text as the new LCP. v49: the shell heading `<p>` starts `visibility:hidden`; the inline script applies the Latin Google Fonts stylesheet at once (`data-fonts-applied="latin"`, `loadFonts.ts` now skips adding it a second time) and shows the heading when Fraunces 700 + 800 are loaded (or after 3 s). Tested locally: without JS the heading appears once Fraunces is loaded and is 254 px wide (same as the real one); with JS one font link only, heading normal, no errors. Not measured: the real LCP, check PageSpeed after deploy. ZIP: `releases/ask-downloader-v49-hero-font-fix.zip` (538 files, same list as v48).
- **v48 (2026-11-18) - DEPLOYED: "hero first paint" (LCP).** Owner wants LCP < 2.5 s, INP < 200 ms, CLS <= 0.1. Measured first (source-map build): main entry JS 437 KB = react-dom 202 KB + AdminContext 34 + mock admin data 33 + framer-motion 32 + 5 blog translation files ~47 + small; CSS is only 24 KB brotli. So trimming JS/CSS ("steps 1 and 2") would give ~0.1-0.3 s; the owner chose **step 3 = the server paints the heading**.
  - **How it works:** `server/heroShell.ts` builds, for `/` only (status 200), a static copy of the top of the home page (an empty header bar with the same height classes `h-16 sm:h-20`, the badge, the gradient heading box; heading is a `<p>`, not a second `<h1>`) and puts it after `<div id="root"></div>` with inline style `position:absolute; z-index:70`. Text follows the same rule as `heroField()` (admin text wins; otherwise the English defaults, which are copied as constants and MUST stay equal to `hero.badge/titlePrefix/titleHighlight` in `LanguageContext.tsx`). `{platform}` shows "Facebook" (first of the rotating list). If any text is empty or still has `{...}`, no shell is sent. A small inline script (allowed in the CSP by its sha256, `HERO_SHELL_SCRIPT_CSP` in `script-src`) runs before paint: sets dark mode early (same rule as `ThemeContext`), removes the shell at once when the stored language is not English, and removes it after 10 s anyway. The HTML also carries `<script type="application/json" id="ask-boot">` with `siteSettings` + `landingContent` (the same public data as `/api/site-config`), which `AdminContext` now uses as its first state (`src/utils/heroShell.ts` `bootConfig()`), so the first render already shows the admin's texts (before, a first-time visitor saw the default texts until `/api/site-config` answered).
  - **Client:** `PublicHomePage` removes the shell in `useLayoutEffect` (before the next paint) and, when a shell was there, skips the fade-in of the hero section, badge and h1 (`initial={false}`, `AnimatePresence initial={false}`) so the real heading appears in place. `App.tsx` removes the shell on any other route; `ErrorBoundary` removes it too.
  - **Tested (local production server, live texts copied into the data folder):** lint, build; shell only on `/` (not /blog, /sounds, /admin, 404); CSP header has the hash and no console errors; shell and real heading are at the **same pixels** at 390, 768 and 1280 px (also with a `{platform}` heading); page without JavaScript shows header bar + badge + heading box; dark mode set early (shell bg #0e0a17); Urdu stored -> shell removed before paint and the page shows in Urdu (RTL); Home -> Blog -> Home works, heading visible; /admin login, /word-counter open; paste-link form gives the same honest error as before (no yt-dlp locally); theme toggle. **NOT measured:** the real LCP gain (Lighthouse is blocked here and the browser pane runs hidden, so paint times are not reliable). **Check after deploy with PageSpeed** (before: mobile 80 / LCP 4.4 s; desktop 79 / LCP 0.9 s). Risk to watch: if the page's web font (Fraunces) makes the real heading LARGER than the shell's fallback font, Chrome may take the later paint as LCP and the gain shrinks; then the next idea is to apply the font stylesheet earlier in the inline script.
  - ZIP: `releases/ask-downloader-v48-hero-first-paint.zip` (538 files: v47 + `server/heroShell.ts` + `src/utils/heroShell.ts`; no `.map`). Includes v46/v47.
- **v47 (2026-11-17) - built and DEPLOYED (contains v46): "faster first load".** Owner asked for the site's real speed. **Google PageSpeed (pagespeed.web.dev, run in the browser pane because the API quota was used up) on 2026-11-16, home page:** Mobile Performance 76 (FCP 0.9 s, LCP 4.6 s, TBT 30 ms, CLS 0.106, Speed Index 5.6 s), Desktop 67 (FCP 0.3 s, LCP 1.0 s, TBT 0, CLS 0.003, Speed Index 3.0 s); Accessibility 98, Best Practices 100, SEO 92 on both. The LCP element is the h1 "All-in-One Video Downloader" with ~2.9 s "element render delay" (the page is built by JavaScript; home HTML is 1.3 KB). Google also listed: 548 KiB image saving (ONE blog post cover hosted on beingguru.com, 551 KB shown at 114x64; the owner re-uploaded that cover into the Media Library on 2026-11-17, so it is fixed by content, no code), render-blocking CSS 38.7 KiB (290 ms), unused JS ~111 KiB, forced reflow 335 ms in the Footer chunk. Already done by earlier sessions (do not redo): language packs load on demand, home modulepreload hints (`server/preloadHints.ts`), fonts do not block paint, code splitting.
  - **v47 changes (2 small files):** (1) `src/hooks/useGsapHome.ts`: GSAP (~70 KB, decoration only: progress bar, orb drift, particles, heading wipe) is no longer a static import of the home page; it is fetched with `import()` when the browser is idle after the first paint (fallback timer 400 ms) and the same animations are set up then; if GSAP fails to load the page stays un-animated; headings already on screen at that moment are left visible (not hidden and wiped in again). Build check: `vendor-gsap` and `ScrollTrigger` are now dynamic chunks of the home page and no longer in its modulepreload list. (2) `src/components/Header.tsx`: the first read of `window.scrollY` now happens in `requestAnimationFrame` (after paint) instead of during mount, to avoid the forced early layout Google reported (a guess at the cause of the 335 ms reflow; NOT proven).
  - **Tested:** lint, build, local production server, browser pane (visible): desktop 1280 and phone 390: page renders, GSAP chunk loads after the page, scroll progress bar moves, headings below the fold reveal on scroll, first heading stays visible on phone, header gets its shadow on scroll, no console errors, no sideways scroll, the paste-link form still works (local server has no yt-dlp, so TikTok shows the same honest error as before). **NOT tested:** Urdu/other languages in a browser (language code untouched), real speed gain: Lighthouse could not be run here (the permission system blocked `npx lighthouse`; do not work around it) and the hidden pane gives no reliable timings. **The real proof is a new PageSpeed run after the owner deploys** (compare with the numbers above; expect a small gain, not a big one: the big remaining cost is the ~480 KB main JS file, which would need a bigger, riskier change such as rendering the hero text on the server).
  - **RESULT after the owner deployed v47 (PageSpeed re-run 2026-11-17, one run each, together with the cover-image fix, so the two effects cannot be separated):** Mobile Performance 76 -> **80** (FCP 0.9 -> 1.0 s, LCP 4.6 -> 4.4 s, TBT 30 ms same, CLS 0.106 -> 0.005, Speed Index 5.6 -> 5.3 s); Desktop 67 -> **79** (FCP 0.3 s same, LCP 1.0 -> 0.9 s, TBT 0 -> 40 ms, CLS 0.003 -> 0.002, Speed Index 3.0 -> 1.7 s). Accessibility 98, Best Practices 100, SEO 92 unchanged. Still listed by Google: render-blocking CSS (mobile 580 ms, desktop 260 ms), unused JavaScript ~101 KiB, forced reflow (still reported on desktop, so the Header change did not remove it), mobile LCP still 4.4 s (main JS ~480 KB). The big "improve image delivery" item is gone on mobile (cover fix). Next step if the owner wants more: render-blocking CSS, then unused JS, then server-rendered hero for LCP.
  - ZIP: `releases/ask-downloader-v47-faster-first-load.zip` (536 files; 1 more than v46 only because GSAP is now its own extra chunk; no `.map`). Not committed/pushed yet when this was written.
  - **Next speed ideas, in order of safety:** CSS render-blocking (inline critical CSS: risk of unstyled flash), trim unused JS (111 KiB), CLS 0.106 on mobile (just above 0.1: find the element that shifts), server-rendered hero text for LCP (big).
- **v46 (2026-11-16) - built, NOT deployed yet (included in v47):** owner wanted more trending sounds and chose 12 regions (not more, TikWM burden) with the most trending ones. One-line change: `REGIONS` in `server/trendingSounds.ts` = PK, IN, US, GB, AE, SA, ID, BR + **ES, JP, DE, FR**. Chosen from a one-call-each test on 2026-11-16 (22 regions): number of sounds passing the filter (1M views, 3-60 s, "original" name) was ES 9, JP 8, DE 7, FR 7 (others: NG 4, IN 4, BR 3, KR 3; MX/EG/RU/KR smaller; PH, TR, VN, TH, CA, SA, US, ID returned 502/531 that day). Calls per day: 12 x 4 runs = ~48 (was 32). ZIP: `releases/ask-downloader-v46-sounds-12-regions.zip` (535 files, same file list as v45, no `.map`, made with a small adm-zip script because the PC has no `zip`). Tested: lint, build, the 4 regions answered HTTP 200 in the one-call test. **NOT tested end to end:** a full local collector run failed for all 12 regions with timeouts/502 because TikWM stopped answering from this PC right after the tests (even PK returned 502; probably temporary throttling after ~35 test calls, or an outage). So the real proof is the first run after deploy: owner opens `/admin/sounds`, watches the "Last run" regions; ES/JP/DE/FR should say `ok`. A run now takes longer (up to ~11 min when TikWM is slow, ~1-2 min normally). If many regions `failed` after deploy, go back to 8 regions (remove the last 4 names). Next ideas still open: see the 2026-11-16 bullet below.
- **2026-11-16 (owner Q&A session, NO code changed):**
  - Owner asked what was last done: v45 (below). Whether v45 is deployed live was NOT confirmed (ask him).
  - **TikTok "Access Denied" error (edgesuite.net, "You don't have permission to access http://www.tiktok.com/@neo.ling44/video/...")** after pressing Download on our site: NOT reproduced. The same link on the live site returned title/duration/4 qualities and the 1080p file downloaded as a real 2.7 MB MP4 (`POST /api/video/info` + `/api/video/download-proxy`, checked 2026-11-16). Code check: the Download button only fetches our own `/api/video/download-proxy`; the only TikTok link on the site is the small "original link" on the video card (`VideoResultCard.tsx`, opens TikTok in a new tab) and a "Direct link" fallback in `DownloadProgressBar.tsx` (`fallbackUrl`, never set by `PublicHomePage.tsx`). Most likely the owner's own browser/IP was blocked by TikTok when a TikTok URL was opened directly. Asked him which button he pressed; no answer yet. If it happens again, find that button and fix it.
  - **Live check 2026-11-16:** `/api/sounds` (public, approved only) lists **12 approved sounds** (was 4 on 7 Nov), last-seen dates 13-16 Nov, so the collector is alive on Hostinger. Admin counts not seen (admin is login-only). Owner was asked to paste the two top lines of `/admin/sounds` ("N sounds saved - N pass the filter", "Last run: ...").
  - **Owner questions answered (facts, from code):** sounds come only from the free TikWM feed, 8 regions, ~20 videos per region per run, every 6 h (retry 45 min); filter defaults minViews 1,000,000, 3-60 s, minDays 2, 2 per creator, songs hidden (only names with "original/asli/..." pass), junk words hidden; unapproved sounds are deleted 60 days after last seen, approved never, views history 14 days, admin session 7 days. "Memes" are fetched only if the sound is named "original sound ..."; a meme with its own title is hidden as "music" (biggest weakness). The AI cannot hear audio.
  - **Client summary:** a non-technical English PDF of the feature was made for the owner to share with a client: `scratch-summary/Trending-Sounds-Summary.pdf` (source `Trending-Sounds-Summary.html`, printed with headless Edge). Layout was not viewed (no PDF renderer here).
  - **Open idea (owner asked for more free sources, nothing built yet):** (1) more regions (~20 answer, risk: TikWM blocking), (2) use sounds of TikTok links visitors download on our own site as a demand signal (the site does not store sound details today), (3) test TikWM creator-videos endpoint for known meme creators (earlier `music/posts` was behind Cloudflare), (4) a RapidAPI backup (owner said no extra APIs on 2026-11-05; re-ask). Owner must pick the first step.
  - Untracked files NOT part of the site, left alone: `SaaS-Market-Research-Report.docx`, `ask-downloader/rea-report2.json`.
- **v45 (2026-11-08) - newest code release:** owner noticed the round Play button in the /sounds list played in a plain shared audio element, not in the new player card. Now the list Play button is a link to `/sounds/<slug>?play=1` (`SoundCard.tsx`; the shared audio code is removed from `SoundsListPage.tsx`); `SoundPage.tsx` reads `?play=1` and passes `autoPlay` to `SoundPlayer.tsx`, which starts playing on load (if a browser blocks it, the Play button is still there). Previous/Next also open `?play=1`, so the next sound plays by itself. The home page section already linked straight to the sound page. Tested locally (lint, build, click on list Play -> sound page opened and audio played). Not tested: phone width, Urdu, browsers that block autoplay. ZIP: `releases/ask-downloader-v45-sound-list-play-opens-page.zip`.
- **v44 (2026-11-08) - older:** owner asked for a custom sound player on the sound page like a music-card screenshot he sent (dark card, progress bar, prev/play/next) with the Download button under it. Built: `src/tools/sounds/SoundPlayer.tsx` (dark purple card with a gradient border in the site colours, 11 waveform bars, a speaker that vibrates lightly + a ring while playing, seek bar with played/total time, Previous / Play-Pause / Next; heart and shuffle left out on purpose; controls stay left-to-right in RTL languages; hidden `<audio preload=metadata>`), animations in `src/index.css` (`sp-vibe`, `sp-ring`, `sp-bar`, `sp-range`, all off under prefers-reduced-motion), words `prev`/`next`/`seek` in all 11 `tools/sounds/i18n` files. `SoundPage.tsx` uses it only on the single sound page (not on the list); the page h1 is now the card title; Previous/Next open the neighbour sound from `/api/sounds` (order by views, wraps around); the Download MP3 button sits under the card. Tested locally: play/pause, vibration only while playing, seek, Next opens the next sound, phone (375 px) and Urdu. Not tested: the other 8 languages' labels in a browser. ZIP: `releases/ask-downloader-v44-sound-player-card.zip`.
- **v43 (2026-11-08) - older:** owner deployed v42 (login now survives restarts) and said saving the MP3 after Approve "takes a lot of time" on the live site. Locally a real download takes 0.9-1.4 s (300 KB-1.2 MB from TikTok's CDN). Found a real cost on MY side: while a download was running the admin page re-read the WHOLE list (1160 sounds, 541 KB) every 1.5 s and the server did one mkdir + file check per sound each time (0.5 s locally, much slower on the 1-core Hostinger host, competing with the download). v43: one directory read instead of a check per sound (list 0.5 s -> 0.02 s), a tiny status route `GET /api/admin/sounds/mp3status` (4 ms, ~250 bytes) used for the polling, and the real download time is now stored and shown ("MP3 saved (1.1 s, 300 KB)") and logged (`[sounds] mp3 <id>: saved in N ms`). NOT measured: the real speed of TikTok's CDN from the Hostinger IP; if it is still slow after v43, the number next to "MP3 saved" says whether the download itself is slow (network) or not. ZIP: `releases/ask-downloader-v43-sounds-faster-status.zip`.
- **v41 (2026-11-07, night) - older:** owner (on the live admin) reported: (a) Approve felt like nothing happened, then "downloadingÃ¢â‚¬Â¦" never cleared until a page refresh; (b) after a refresh the admin must log in again. Findings: (a) was MY bug: the server answered at once while the MP3 download ran in the background and the page never asked again. v41 fixes it: `mp3Busy` flag + a one-at-a-time download queue (`trendingSounds.ts` `fetchMp3`), the Approve row changes at once, the page re-reads every 1.5 s while any MP3 is saving (so "Saving MP3Ã¢â‚¬Â¦" turns into "MP3 saved" by itself), failures show the reason with a Retry button (`POST /api/admin/sounds/mp3`). Tested with the real collector + TikWM: Approve -> busy at once -> saved in ~1.5 s, no refresh. (b) is an OLD design of the site, not new: admin sessions live only in server memory (`adminSessions` Map in `server.ts`), so ANY server restart (a deploy, a Hostinger idle/memory restart, or several worker processes) logs the admin out. Proven locally: refresh keeps the login, a server restart ends it. FIXED in **v42** with the owner's OK (`releases/ask-downloader-v42-admin-session-persist.zip`): new `server/adminSessions.ts` keeps sessions in `<data folder>/adminSessions.json` as SHA-256 HASHES of the token (the file never holds a usable token; it is not in the backup list; cookie, 7-day expiry and API unchanged; `server.ts` only imports it and `cleanExpiredSessions` calls it). A token missing from memory is looked up in the file once, so a login made by another worker process still works. Tested locally: login survives a restart; file holds a hash only; bad cookie rejected; logout removes it; expired session rejected and cleaned; a second process on the same data folder accepts a login made by the first. Not tested: the old `/api/admin/change-password` route says "No admin account exists yet" for an account made by `/api/admin/setup` (existing behaviour, untouched; it calls `adminSessions.clear()` which now also empties the file). The first deploy of v42 still logs everyone out once (restart); after that deploys/restarts keep the admin logged in. If the owner is STILL asked to log in on every refresh after v42, the cookie is not being kept by the browser/proxy (check `isRequestSecure` and the Secure flag behind Hostinger's proxy). ZIP of the Approve fix: `releases/ask-downloader-v41-sounds-approve-feedback.zip` (included in v42).
- **v40 (2026-11-07, later) - older:** owner checked the live site (v39 deployed; `/sounds` showed 4 approved sounds with MP3 working on Hostinger, so the MP3 test passed) and said nothing showed on the front end: there was no link to it. v40 adds (1) a "Sounds" link in the header (desktop + phone menu, `t.soundsHome.nav`) and (2) a "Trending Sounds" section on the home page ABOVE "Free Online Tools" (`src/components/TrendingSoundsSection.tsx`, top 4 sounds from `/api/sounds`, renders nothing while no sound is approved; words in `translations/extra/*` group `soundsHome`, 11 languages). Footer link to Report Content exists since v39. Google switch `SOUNDS_OPEN_TO_SEARCH` is still false. Honest notes: on phones the new row pushes "Free Online Tools" lower than before (the owner had designed tools to fit the first screen); the section appears after a fetch, so the layout can shift once; Urdu/other languages of the new header link and section were not opened in a browser (only type-checked). Live nostalgia.zz (60 s) is still approved; owner must listen and Reject it if it is music.
- **NEWEST before v40 (2026-11-07, end of day) - the "Next steps" list in the bullet below is OUTDATED, everything in it is built:** the whole public Sounds front end is BUILT. Latest ZIP: **`releases/ask-downloader-v39-report-content.zip`** (commit 7b832ff; it contains v35-v39, so only v39 needs uploading). Owner had NOT yet deployed v36-v39 when this was written; the last thing confirmed live is v34.
  - **2c (v37, commit a7004ae):** single sound page `/sounds/<slug>` (`src/pages/SoundPage.tsx`, `src/tools/sounds/SoundAbout.tsx`): player, Download MP3, "about" text of 4 paragraphs filled from the sound's own data (name, creator, seconds, views, regions, first-seen date), link to the video downloader, 4-question FAQ, related sounds (from `/api/sounds/:slug` `related`), "Report this sound" link. Schema: WebPage + BreadcrumbList + AudioObject + FAQPage. Server `getRouteMeta` gives each sound its own title/description and a real HTTP 404 for unknown/unapproved slugs. List cards link to the page. Route names: `public-sounds`, `public-sound` (slug read from the URL), `report-content`; `'sounds'` is still the ADMIN route. Right-to-left fix: Latin names are wrapped in Unicode isolates (U+2068/2069) for on-screen text only, never in meta/schema.
  - **2d (v38, commit 7e5bbc4):** `SOUNDS_OPEN_TO_SEARCH` in `server/soundsPublic.ts` = **false (the switch)**. OFF: `/sounds` and sound pages work for anyone with the link but are `noindex` (server meta AND client Seo via the API's `indexable` field) and are left out of `sitemap.xml`. ON (tested once locally): `index, follow`, `/sounds` + every approved sound in the sitemap with real `lastmod` (= last day seen trending). MP3 route limited to 60 requests/min per visitor (site-wide `/api` limit of 180/min also applies).
  - **2e (v39, commit 7b832ff):** `/report-content` page (`src/pages/ReportContentPage.tsx`; words in `src/tools/sounds/i18n/*` keys `report*`/`reason*`; footer word `footer.reportContent` in `src/translations/extra/*`). It posts to the existing `/api/contact` with topic `legal` and topicLabel `Sound report: <link>`, so reports appear in Admin -> Messages as "Copyright / DMCA". Hidden honeypot field; no automatic deletion (owner decision). Footer link in 11 languages. Tested: empty form error, successful send saved in `messages.json`, footer link in English and Urdu on a phone.
  - **Owner decisions still open / to do:** (1) deploy v39, press "Run now" in `/admin/sounds`, open `/sounds`, tell whether MP3 files were saved on Hostinger (first real test of TikWM MP3 links from the Hostinger IP; if the admin row says an error, read it). (2) When the owner says so: set `SOUNDS_OPEN_TO_SEARCH = true`, build a small ZIP; then submit the sitemap in Search Console. (3) Header link to `/sounds` NOT added on purpose (it would show the pages to everyone); add when the owner agrees. (4) `robots.txt` has `Disallow: /api/`, so Google cannot fetch the MP3 (`/api/sounds/<slug>/mp3`, also the schema `contentUrl`): pages and text get indexed, the audio file probably not. Small fix idea: serve the MP3 from a path outside `/api/` (e.g. `/sounds/<slug>/file.mp3`) and point `contentUrl` at it. (5) Report emails: reports only show in Admin -> Messages; no email/notification to the owner. (6) Translations of the new texts were written by the AI, no native speaker checked them (ask the owner to look at Urdu). (7) Not checked in a browser: the other 8 languages of the new pages, the admin Messages page with a report in it.
  - **Test setup used (do not repeat blindly):** seed a temp data folder with `soundsData.json` (status approved, a `slug`) and `sounds/<id>.mp3`, run `DATA_DIR=<tmp> NODE_ENV=production PORT=3998 node dist/server.cjs` with the Bash tool's `run_in_background`, stop it with PowerShell `Stop-Process` on the port owner. The server caches the data files in memory: restart it after editing them. In PowerShell 5.1 do not pass multi-line git messages with double quotes; write the message to a file and use `git commit -F`. `Set-Content -Encoding utf8` adds a BOM (remove with `sed -i '1s/^\xEF\xBB\xBF//'`).
- **LATEST PROGRESS (2026-11-07, later) - older than the bullet above, but still true for v35/2a/2b:** owner chose front end first; steps are done ONE at a time, owner says "ok" before each.
  - **v35** (commit 8651765, `releases/ask-downloader-v35-sounds-mp3.zip`): collector saves the MP3 link (`mp3` = `music_info.play`, refreshed each sighting); Approve downloads the MP3 to `<data>/sounds/<id>.mp3` (`server/soundsMp3.ts`: https + TikTok CDN/TikWM hosts only, 8 MB max, MP3 header check, own file name, one download at a time); after every collector run, approved sounds without a file are retried; admin shows "MP3 saved" or the reason. Tested with real TikWM (88 KB MP3 saved; bad host/http/bad id rejected).
  - **Step 2a** (commit b19a30e): `server/soundsPublic.ts` = public read-only API `GET /api/sounds`, `/api/sounds/:slug`, `/api/sounds/:slug/mp3` (Range works, `?dl=1` forces download). Only approved + MP3 saved sounds are visible. Each approved sound gets a permanent `slug` (`<name>-mp3`) once, in `addSlugs()` (`trendingSounds.ts`), at Approve time or at the end of the next collector run.
  - **Step 2b = v36** (commit 37ffa33, `releases/ask-downloader-v36-sounds-list-page.zip`): public `/sounds` list page (`src/pages/SoundsListPage.tsx`, `src/tools/sounds/SoundCard.tsx`, words in `src/tools/sounds/i18n/` for 11 languages), route name `public-sounds` (`'sounds'` is the ADMIN route), server meta for `/sounds` in `getRouteMeta` (noindex while no approved sound exists). Tested in the browser: desktop, 375 px phone, English + Urdu (RTL), play/pause/switch, search. Only checked with 3 sample sounds on a local data folder; the other 8 languages and the admin pages were not opened.
  - **Owner must:** deploy v36 (includes v35), then in `/admin/sounds` press "Run now" so his 4 approved sounds get MP3 + slug, then open `/sounds`. Not confirmed yet that this worked on Hostinger (first real test of TikWM MP3 links from the Hostinger IP).
  - **Next steps, in order:** **2c** single sound page `/sounds/<slug>` (route e.g. `public-sound` + slug, server meta + JSON-LD AudioObject/BreadcrumbList, big player, Download MP3, link to the video downloader, FAQ, >= 150 words of unique text built from the sound's data, related sounds from `/api/sounds/:slug` `related`; make the card title a link; add its strings to all 11 `i18n` files); **2d** sitemap entries (published sounds only, `lastmod`), "Sounds" link in header/footer, rate limit on the MP3 route, check how other languages are routed; **2e** "Report Content" page (footer link, form -> admin inbox, no auto-delete) BEFORE any sound is shown to Google. Code is kept in small files; do not write long code in one go (owner rule).
  - Bash note: very long heredocs with many files failed once in the Bash tool; use the Write tool for many files. Background servers for tests: use the Bash `run_in_background` and stop them with PowerShell `Stop-Process` on the port owner.
- **WHERE WE STOP (2026-11-07, earlier):** v33 and v34 are DEPLOYED (owner pasted admin pages showing the new checkbox and the "Min days seen" box).
  The collector is alive on Hostinger (Last run 8:39 AM and 11:54 AM on 7 Nov, all 8 regions ok), so no hPanel cron is needed. 902 sounds saved, **40 pass the filter**.
  The owner approved 4 sounds: nostalgia.zz (60 s, 150M - doubtful, probably music/edit, he must listen and Reject if so), Abdi (7 s), Eva (8 s), Daisy (15 s).
  **OWNER PRIORITY (2026-11-07): he wants the FRONT END (public pages), not more admin.** I had put admin (Sounds Manager) before public pages and he objected.
  New order, agreed in principle (he had not yet said "yes" to the exact order when this was written, ask once): (1) MP3 download when he clicks Approve (TikWM `music_info.play` link, yt-dlp+ffmpeg fallback, validated, own file name, disk cap, one download at a time) +
  (2) public `/sounds` list and `/sounds/<name>-mp3` pages with player + Download MP3 button + link to the video downloader + FAQ + SEO (server meta, JSON-LD AudioObject, sitemap) in 11 languages +
  (3) "Report Content" page (footer link, reports arrive in admin, no auto-delete) BEFORE any sound page is public. No new admin panels; the existing Approve/Reject buttons are the publish switch. First test with the 4 approved sounds.
  Check first: does the collector save the MP3 link (`music_info.play`)? Not confirmed (it saves `video` {id,user,views}); if not, get it again at Approve time.
  Honest limits: the AI cannot hear audio, so meme vs song is the owner's decision by ear; "meme" does not mean "no owner" (copyright risk, told to the owner). In this session SSH reading of the live server was blocked by the permission system, so server data came only from the admin pages the owner pasted.
  **v34 (deployed, commit d42f5b7, `releases/ask-downloader-v34-sounds-min-days.zip`):** new setting "Min days seen" (default 2, `minDays`; 902 -> 40 rows pass; a 1-day sound such as John Pork 141M is hidden until it returns; set to 1 to see all) and more junk words (famous people/channels, songs, religious pages, some brands).
  **v33 (deployed, commit f2a7f32):** `excludeJunk` checkbox "No brands/news/lyrics" (junk word list in `server/soundsFilter.ts`, matched after NFKC + removing marks so fancy letters work), reason "no creator" for blank creator names, score weighs days seen x8. Filter reasons shown in admin: bad name, no creator, junk word, music, few days, low views, too short, too long, duplicate, same creator. Hidden, never deleted; approved always pass.
- **Earlier stop (2026-11-05):** Trending Sounds step A (collect only, admin only, nothing public) is live and collecting by itself (8 regions, every 6 h, retries after 45 min; switch is ON; no daily "Run now" needed). The owner will look again on **2026-11-07** at `/admin/sounds`. Simple health check for him: the "Last run" date/time must be recent (within ~6 h); most regions `ok` (US `failed` sometimes is normal). What to ask him then: paste the two top lines ("N sounds saved - N pass the filter" and "Last run: ...") and say how many rows have Days 2 or 3 ("Days" counts distinct UTC days a sound was seen). Then decide with him: filter numbers (min 1M views, 3-60 s, no songs, 2 per creator), then Step C/D/E (MP3 pipeline, Sounds Manager with Approve/Reject as publish switch, Report Content page BEFORE any public page, public pages + SEO + 11 languages). Decisions already made: Hostinger stays; only spoken-word memes/dialogues/SFX/AI voices, no commercial music; manual approval first; no extra APIs (RapidAPI/Apify) and no "total videos" number (plan section 12). Known limits: only the free TikWM feed is used (single point of failure; if it blocks us, old data stays, new sounds stop, tell the owner honestly); "Views" = top video's views, not the sound's total use; phone width of the admin page not checked; the Node process staying alive on Hostinger not proven (if "Last run" gets old, add an hPanel cron).
- **Owner decision 2026-11-05: no extra APIs and no "total videos" number (plan section 12; Step B dropped).**
- **Latest (2026-11-05): `releases/ask-downloader-v32-sounds-more-regions.zip`** (DEPLOYED by the owner on 2026-11-05; v26-v31 are deployed too, they are older steps of the same line). Owner asked why the sounds count did not grow after several uploads. Facts from his admin paste: collector ON, last run all 4 regions ok, 86 saved / 28 pass, all rows "Days 1" (only one day of data), so it WAS growing (42 -> 86) and the feed only gives ~4-20 videos per region per run. v32: 8 regions (PK, IN, US, GB, AE, SA, ID, BR; tested 2026-11-05: ~20 regions answer, US/IN worked this time but US sometimes gives HTTP 531, which is retried after 45 min), 4 runs a day (every 6 h), a run takes about 1-2 min. A title that is not a string (Beyonce row showed "[object Object]") is now ignored and old ones are cleared. A run now added ~36-50 new sounds locally. TikWM may start blocking if call volume grows (its other endpoints already sit behind Cloudflare): watch the "Last run" line. v31 below.
- Previous: `releases/ask-downloader-v31-sounds-clean-views.zip`** (built, NOT yet deployed). v31 = clean-up on top of v30: at the end of each run, old sounds that have no saved `video`, no owner decision (status new/empty) and were not seen again are DELETED (their number was unverified; they return when they trend again); approved/rejected old ones are kept and show "?" after the views. Checked on a TikTok page by hand twice (Eva 101.9M, Abdi 48.5M vs 48.6M): feed numbers match TikTok. **Owner asked for the sound's total usage ("N videos", shown on TikTok's sound page) in admin: NOT possible for free today.** Tested 2026-11-05: TikTok's sound page loads it from a signed private API (`/api/music/detail/`, not in the HTML); TikWM `music/info` and `music/posts` are behind Cloudflare; scraping TikTok from the server is fragile (got a bot page) and a request to call the private API was blocked on purpose. Only way left: a RapidAPI TikTok API that returns music info (Step B, owner creates the key). Until then the "Sound" link opens TikTok's page, where the number is visible.
- Previous: `releases/ask-downloader-v30-sounds-views-fix.zip`** (built). BUG FIX found by the owner checking a sound on TikTok (admin showed 203.8M, real top video 101.9M): the TikWM feed repeats 3-4 of 20 videos, and v27-v29 added a repeated video twice. v30: each video counted once (`seenVideo` in `soundsFetch.ts`), and "Views" now means the **top video's views** (the same number the "Video" link shows). Old sounds are marked `vs` and corrected when seen again, or at the end of a run if they have a saved `video`. Sounds from v27/v28 that have no `video` link and were not seen again may still show inflated views. Tested: after a run every sound with a video link has views == its video views (0 mismatches). TikTok's "N videos" on the sound page (usage count) is NOT available from TikWM. v29 below.
- Previous: `releases/ask-downloader-v29-sounds-verify-links.zip`** (built). v28 is deployed (owner's list showed the filter; the owner rejected some sounds by hand, not a bug). v29 = only: each sound keeps its most viewed video (`video` {id,user,views}) and the admin table has a "Check on TikTok" column: "Video" -> `tiktok.com/@user/video/<id>`, "Sound" -> `tiktok.com/music/x-<id>`. Old sounds have only the Sound link until they are seen again. Verified by hand on real TikTok: video play count 876,400 vs saved 876,352, sound id equal, name "original sound - Daisy" equal, sound page opens ("23K videos"). Note: the "Views" column is the sum of the trending VIDEOS' plays in the feed, NOT the sound's total usage; TikWM gives no usage count. v28 = Trending Sounds, on top of v27: filter that hides but never deletes (`server/soundsFilter.ts`: min views 1M, 3-60 s, no songs, bad names, duplicates by name+duration, max 2 per creator; numbers editable in admin); per-sound score; approve/reject/undo buttons (status new/approved/rejected; this is meant to become the publish switch for Step E, owner chose manual approval first, auto-publish later); daily views history (`hist`, 14 days); providers list in `server/soundsFetch.ts` (`PROVIDERS`, each tried twice; only TikWM today); empty list counts as failure; a run with failed regions is repeated after 45 min; red warning in admin if all regions fail; `soundsData`/`soundsState` added to backup. Checked: lint, build, v27 data upgraded in place (42 sounds, 13 pass), a real run, reject/settings/bad-id API calls, admin page on desktop. NOT checked: phone width, Hostinger scheduler staying alive. **Backup source is still missing:** no key-free second source exists (tested 2026-11-05: TikWM `feed/search` is behind a Cloudflare challenge, TikTok Creative Center API says "no permission"). Plan: Step B = free RapidAPI APIs with keys the owner creates, plugged into `PROVIDERS`. Owner wants sounds fetched in every case, so do Step B soon.
- Previous (2026-11-04): `releases/ask-downloader-v27-sounds-collector.zip`** (deployed by the owner; TikWM works from the Hostinger IP: data arrived). v26 is deployed too. v27 = Trending Sounds **Step A**, collect-only, admin-only: `server/soundsFetch.ts` (TikWM feed, 1 region), `server/trendingSounds.ts` (job for PK/BR/GB/ID, 2x/day, catch-up when last run > 12 h, saves `soundsData.json` + `soundsState.json` in the data folder, drops sounds not seen for 60 days), `server/soundsRoutes.ts` (`/api/admin/sounds`, `/enabled`, `/run`), admin page `src/pages/SoundsPage.tsx` (sidebar "Trending Sounds", route `sounds`, switch is OFF by default). No MP3, nothing public, no existing file logic changed. Checked here: lint, build, one real run (4 regions ok, 42 sounds), anon gets 401, admin page opens. NOT checked: phone width, from the Hostinger IP (first thing to check after deploy: switch ON, "Run now", see if regions show "ok"), whether the Node process stays alive for the scheduler. Collections are not in the backup/restore list yet.
- Previous (2026-11-01): `releases/ask-downloader-v26-gradient-restored.zip`** (deployed). Change vs v25: in light mode the two home-page boxes the owner pointed at (the "All-in-One Video Downloader" heading box in `PublicHomePage.tsx` and the "All Platforms" header of the first-load card, `headerGradient` in `ToolPlatformCard.tsx`) have their original gradient back (`from-indigo-600 via-purple-600 to-pink-600`); everything else stays solid `#341d5b`. Original gradients of the other 56 places are in git (`git show b32772a^`). Checked: lint (tsc), build, gradient classes present in the built CSS; not checked in a browser.
- Previous (v25, 2026-10-28): `releases/ask-downloader-v25-first-load-flags-scrollbar.zip`** (built). Changes vs v24: the first-load card (platform `universal`, no tab active) uses solid `#341d5b` in light mode (header, button, border, Paste text, focus ring; dark mode unchanged); page scrollbar in light mode is 12px, `#341d5b` thumb on a light-purple track (`index.css`, rules on `html` and `html body` because Chromium reads the viewport scrollbar from either); the English card in "Browse blogs by language" shows the USA and UK flags together (`BlogLanguagesSection.tsx`, `UsaFlag` exported from `FlagIcon.tsx`). Checked: lint, build, computed styles and scrollbar width on desktop; mobile/Urdu not checked. The blog language dropdown (`LanguageFilterSelect`) still shows the UK flag only (not asked).
- Previous (v24, built, not confirmed deployed): `releases/ask-downloader-v24-solid-color-tabs.zip`** (v23 was deployed by the owner).
  Changes vs v23: home social tabs bigger (text 12/14px, icon 16px) and the active tab icon is white (`PublicHomePage.tsx`);
  in LIGHT mode every public gradient became solid `#341d5b` (58 places: header, footer, tool tiles, blog, contact, About, 404,
  tool pages and tool buttons). Dark mode keeps the old gradients through `dark:` classes. Not changed on purpose: admin pages,
  the downloader card (`ToolPlatformCard`, `VideoResultCard`), black/transparent fades, green success bars, ThemeToggle dots,
  header glow, toasts. Checked: lint, build, home page light/dark computed styles; blog/contact/404/mobile/Urdu not checked.
- Previous (v23): `releases/ask-downloader-v23-header-flags-fonts.zip`** (built, NOT yet confirmed deployed by the owner).
  Changes vs v22: About Us link removed from the header (desktop + mobile); English shows USA + UK flags together in the
  language picker (`LangFlag` in `FlagIcon.tsx`); header "Fast & Safe" badge removed and the line under the logo is now
  "Fast, Free & Safe" (`t.ui.fastFreeSafe`, 11 languages, ignores the admin tagline); bigger fonts in the downloader card
  (`ToolPlatformCard.tsx`). Checked: lint, build, no clipping in 11 languages at 360/768/1024/1280 px. The v22 entry below is the previous release.
- Previous (2026-10-27): `releases/ask-downloader-v22-tiktok-link-fix.zip`** (live, deployed by the owner via hPanel).
  Only change vs v21: `cleanMediaUrl()` in `ask-downloader/server/extractorCommon.ts` now turns `/` into `/`.
  Before, some TikTok videos returned a broken download link (`https:u002Fu002F...`) because the page JSON escapes slashes
  as `/` and the old code stripped the backslash. Verified: server diff vs live v21 = this one file only; after
  deploy Facebook, Instagram and TikTok links still work. Note: after the deploy the two test TikTok links used the
  yt-dlp route (`/api/video/ytdlp-stream/...`), so the live proof of the fix itself is indirect.
- **Live check on 2026-10-27 (real links, `POST /api/video/info`):** Facebook OK, Instagram post + reel OK, TikTok OK.
  Not checked yet: Twitter/X, Pinterest, Reddit, Threads, Dailymotion. Small cosmetic gaps seen: some Facebook videos show a stock
  photo thumbnail; Instagram title is just "#ViralReel" and duration "--:--" when real metadata is missing.
- **Speed:** Google PageSpeed score could not be obtained (API quota, website hung, local Lighthouse got 403 from the host).
  Measured by hand: home HTML 1.3 KB (page is built by JS), ~400 KB brotli JS+CSS, immutable caching. Owner: "speed later".
  Next idea: split the 188 KB `index` chunk, but get a real PageSpeed score first.
- **Audit the owner pasted (CORS, SSL, word counter, 5 MB image, speed, mobile)** was checked against code and live site:
  mostly wrong or outdated. Only real weakness: extractors can break when Instagram/TikTok/Facebook change.

### Server access (SSH) Ã¢â‚¬â€ added 2026-10-27 (OLD account and domain; no SSH key is set up for the new toolytip.com account yet)
- hPanel Ã¢â€ â€™ Websites Ã¢â€ â€™ social.al-marifat.org Ã¢â€ â€™ Advanced Ã¢â€ â€™ **SSH Access** is Active. Port **65002**, user `u770730940`.
  A dedicated key pair was made on the owner's PC (`~/.ssh/ask_hostinger`, public key added in hPanel). Never put a
  password or private key in chat, git or this file.
- Use it to **read only** (logs, files). The server has no `node` in the SSH shell. Hostinger itself runs
  `npm install` + build, copies to `hbuilds/versions/<id>`, switches `hbuilds/current` and restarts, so keep deploying by ZIP.
- Live code: `~/domains/social.al-marifat.org/hbuilds/current/nodejs`. Data (survives redeploys): `.fdownloader-data`.
  Deploy logs: `hbuilds/logs/<id>/`. The home folder also holds the owner's WordPress site and `backup-*.sql`: do not touch.

### Earlier state

- **Latest (2026-10-16): `releases/ask-downloader-v21-light-fonts.zip`** (live).
  v8 (DNS Checker) and v9 (Watermark Remover) were built in other sessions and
  had not been pushed; v20/v21 contain them and everything after. Highlights:
  - Speed: long cache on hashed `/assets`, Google Fonts preloaded (no render
    block), non-English translations lazy-loaded (`src/translations/loadLanguage.ts`,
    entry JS 925 Ã¢â€ â€™ 486 KB), home page chunks modulepreloaded by the server
    (`server/preloadHints.ts`, needs `build.manifest`).
  - v21: the Arabic/Urdu/Hindi Google fonts (~443 KB) load only when `<html lang>`
    or the saved interface language is ur/ar/hi (`src/loadFonts.ts`; index.html
    preloads the Latin fonts only). Measured live, new visitor, mobile home:
    ~1,005 KB Ã¢â€ â€™ ~558 KB. Biggest part now: JS 356 KB.
  - Images: `/thumb/<w>/<file>` gives a sharp WebP copy of `/uploads/<file>`
    (`server/imageResize.ts`, `src/utils/imageSize.ts`). On Hostinger, LiteSpeed
    serves real files under `/uploads/` itself, so query strings there never
    reach Node: use non-existent paths for Node-side image work.
  - Security: `server.cjs`, worker `.cjs` files and `/.vite/` are not served (404).
  - New tool: Grade Calculator - Swift Score at `/grade-calculator-swift-score`
    (`src/tools/grade-calculator/`, tool id `grade-calculator`).
  - Password Generator: the typed length box works (`LengthInput.tsx`).
  - Phones only (desktop checked identical): hero heading in a gradient box with
    a "More info" fold, tools as a 4Ãƒâ€”2 icon grid (`ToolsIconGrid.tsx`) so the
    downloader and all tools fit the first screen, slimmer header (theme in the
    menu), reworked menu drawer (theme at the top, one scroll, language and
    downloader lists folded, its words in 11 languages).
  - Owner rule: no change that could break the live site, even for speed.
  Ask the owner which ZIP is live before building on it.
- Older history follows.

- Last delivered ZIP: `releases/ask-downloader-v7-image-compressor.zip`
  (Image Compressor added on top of v6 = Word Counter). v5 = `ask-downloader-age-calculator-v5.zip`
  (Age Calculator; everything from `ask-downloader-tools.zip` still in it).
  v2 also fixes a crash that was in the site since its first commit: after
  "Download", English and 7 other languages showed "Something went wrong"
  whenever the browser had not yet been asked about notifications
  (`t.notifications` / `t.preview` existed only in ur/hi/ja). Those words now
  live in `translations/extra` (all 11 languages, type-checked).
  v3 also fixes `/api/video/download-proxy` for files found by yt-dlp
  (TikTok, Reddit, Pinterest): it fetched `http://127.0.0.1:${PORT}/api/...`,
  but on Hostinger PORT is not a number, so the app is not on
  127.0.0.1:3000 and every such download failed with "Could not download this
  file from the source". The proxy now reads the token in-process
  (`ytdlpFile()` in `server/ytdlp.ts`). Never make the server call itself
  over HTTP.
- After v3 went live (2026-10-12): Reddit and Pinterest video + MP3, and
  TikTok MP3, download. TikTok VIDEO still got 502: `ytdlpFile()` probed the
  CDN link (OK) and then fetched it again, and TikTok refused the second
  request. v4 uses the first successful response as the download.
- **TOP PRIORITY (owner's order, 2026-10-12):** with v4 live, TikTok VIDEO
  still failed (MP3 worked). v5: when the CDN refuses Node's fetch,
  `ytdlpFile()` falls back to `viaYtdlp()` Ã¢â‚¬â€ yt-dlp downloads the file itself
  (`-f b[height<=H] -o -`) and it is streamed through (max 3 at once).
  Every yt-dlp download response carries `X-Source-Status` ("cdn 200",
  "yt-dlp after cdn 403", "cdn 403; yt-dlp failed") Ã¢â‚¬â€ read it with curl on
  `/api/video/ytdlp-stream/<token>` to see what happened. NOT yet verified
  live; if yt-dlp also fails, its stderr is logged as
  "[yt-dlp] direct download gave no data".
  The previous one, `releases/ask-downloader-tools.zip` (commit `acf0cad`),
  stays as the fallback. Ask the owner whether the newest one is deployed and
  working before building on it.
- Next: the owner will name the next tool. Plan it the same way: check the
  code, research GitHub for compatible MIT/Apache code (no GPL), measure,
  build step by step, add it to the registry so its SEO and FAQ are ready.
