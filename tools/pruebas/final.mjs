import { chromium, devices } from 'playwright';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
// Prueba completa en navegador: rutas, enlaces, WhatsApp, formulario, menú móvil, preguntas frecuentes, cinta de lemas, consola sin errores.
// Uso: node build.mjs && node tools/pruebas/final.mjs   (requiere: npm i --no-save playwright && npx playwright install chromium)
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const SP = process.env.CAPTURAS || `${tmpdir()}/kokoro-capturas`;
mkdirSync(`${SP}/shots`, { recursive: true });
import { spawn } from 'node:child_process';
const PORT = 8101;
const srv = spawn('node', ['tools/servir.mjs', 'dist', String(PORT)], { cwd: ROOT, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const B = `http://localhost:${PORT}`;
const b = await chromium.launch();
let fails = 0;
const errs = [];
const ck = (name, ok, extra = '') => { console.log((ok ? 'OK   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); if (!ok) fails++; };
const noise = /fonts\.(googleapis|gstatic)|ERR_TUNNEL|ERR_|Failed to load resource|waze/i;
const watch = (pg, tag) => {
  pg.on('pageerror', (e) => errs.push(`${tag} pageerror: ${e.message}`));
  pg.on('console', (m) => { if (m.type() === 'error' && !noise.test(m.text())) errs.push(`${tag}: ${m.text()}`); });
};
const EXPECT = (n, e) => `Hola, me gustaría recibir información sobre las clases de Karate-Do Shotokan en Dojo Kokoro.\n\nNombre del estudiante: ${n}\nEdad: ${e}\n\nQuisiera consultar las próximas fechas disponibles para asistir a la primera clase gratuita.`;

// ---------------- FORMULARIO (escritorio y móvil) ----------------
for (const [label, opts] of [['escritorio', { viewport: { width: 1440, height: 900 } }], ['iPhone 13', { ...devices['iPhone 13'] }]]) {
  const ctx = await b.newContext(opts);
  await ctx.route('https://wa.me/**', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>wa</title>' }));
  const pg = await ctx.newPage();
  watch(pg, 'form-' + label);
  const reqs = [];
  pg.on('request', (r) => { if (!r.url().startsWith(B)) reqs.push(r.url()); });
  await pg.goto(B + '/', { waitUntil: 'load' });
  await pg.addStyleTag({ content: 'html{scroll-behavior:auto!important} html.js body{animation:none!important}' });
  await pg.evaluate(() => document.querySelector('#clase-gratis').scrollIntoView({ block: 'center' }));
  const name = pg.locator('#ask-nombre');
  const age = pg.locator('#ask-edad');
  const submit = pg.locator('#clase-gratis button[type=submit]');
  // vacío
  await submit.click();
  ck(`[${label}] vacío: error de nombre visible`, await pg.locator('#ask-nombre-err').isVisible());
  ck(`[${label}] vacío: error de edad visible`, await pg.locator('#ask-edad-err').isVisible());
  ck(`[${label}] vacío: foco en el nombre`, await pg.evaluate(() => document.activeElement.id) === 'ask-nombre');
  ck(`[${label}] vacío: aria-invalid + describedby`, (await name.getAttribute('aria-invalid')) === 'true' && (await name.getAttribute('aria-describedby')) === 'ask-nombre-err');
  // nombre ok, edad inválida
  await name.fill('Valeria');
  for (const bad of ['0', '100', '-3', '12.5', '1e1']) {
    await pg.evaluate((v) => { const i = document.querySelector('#ask-edad'); i.value = v; }, bad);
    await submit.click();
    const vis = await pg.locator('#ask-edad-err').isVisible();
    ck(`[${label}] edad inválida «${bad}» rechazada`, vis);
  }
  // letras en input number
  await pg.evaluate(() => { document.querySelector('#ask-edad').value = 'abc'; });
  await submit.click();
  ck(`[${label}] edad «abc» rechazada`, await pg.locator('#ask-edad-err').isVisible());
  // nombre de 1 letra
  await name.fill('A'); await age.fill('9'); await submit.click();
  ck(`[${label}] nombre de 1 letra rechazado`, await pg.locator('#ask-nombre-err').isVisible());
  // válido con nombre normal
  await name.fill('  Valeria   Gómez '); await age.fill('9');
  const [pop] = await Promise.all([pg.waitForEvent('popup', { timeout: 5000 }).catch(() => null), submit.click()]);
  ck(`[${label}] válido: se abre WhatsApp en pestaña nueva`, !!pop);
  if (pop) {
    await pop.waitForLoadState('load').catch(() => {}); const u = new URL(pop.url());
    ck(`[${label}] destino wa.me/50685145922`, u.hostname === 'wa.me' && u.pathname === '/50685145922', u.origin + u.pathname);
    ck(`[${label}] mensaje exacto con nombre y edad`, u.searchParams.get('text') === EXPECT('Valeria Gómez', '9 años'), JSON.stringify(u.searchParams.get('text')));
    await pop.close();
  }
  ck(`[${label}] errores se ocultan al corregir`, !(await pg.locator('#ask-nombre-err').isVisible()) && !(await pg.locator('#ask-edad-err').isVisible()));
  ck(`[${label}] estado visible con enlace de respaldo`, (await pg.locator('[data-ask-status] a').count()) === 1);
  // nombre con llaves y símbolos: no se interpreta como plantilla
  await name.fill('{edad} & Ana=1'); await age.fill('1');
  const [pop2] = await Promise.all([pg.waitForEvent('popup', { timeout: 5000 }).catch(() => null), submit.click()]);
  if (pop2) {
    await pop2.waitForLoadState('load').catch(() => {});
    const t = new URL(pop2.url()).searchParams.get('text');
    ck(`[${label}] texto del usuario no se interpreta (llaves, &, =)`, t === EXPECT('{edad} & Ana=1', '1 año'), JSON.stringify(t));
    await pop2.close();
  } else ck(`[${label}] segundo envío abre WhatsApp`, false);
  // regresión: el botón no se mueve al salir del campo de edad (el primer toque siempre cuenta)
  for (const a of ['6', '12', '5', '30', '7']) {
    await name.fill('Mateo'); await age.fill(a);
    const [p3] = await Promise.all([pg.waitForEvent('popup', { timeout: 4000 }).catch(() => null), submit.click()]);
    ck(`[${label}] edad ${a}: el primer toque en el botón abre WhatsApp`, !!p3);
    if (p3) await p3.close();
  }
  ck(`[${label}] la nota de grupos siempre visible y asociada al campo`, (await pg.locator('#ask-edad-note').isVisible()) && /ask-edad-note/.test((await age.getAttribute('aria-describedby')) || ''));
  // sin almacenamiento
  const stor = await pg.evaluate(() => ({ ls: localStorage.length, ss: sessionStorage.length, ck: document.cookie.length }));
  ck(`[${label}] no guarda datos (localStorage/sessionStorage/cookies vacíos)`, stor.ls === 0 && stor.ss === 0 && stor.ck === 0, JSON.stringify(stor));
  ck(`[${label}] sin peticiones a terceros al enviar`, reqs.filter((u) => !/fonts\.(googleapis|gstatic)|waze|wa\.me/.test(u)).length === 0, JSON.stringify(reqs.slice(0, 3)));
  // tamaño táctil
  const sizes = await pg.evaluate(() => ['#ask-nombre', '#ask-edad', '#clase-gratis button[type=submit]'].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().height)));
  ck(`[${label}] campos y botón ≥ 44 px de alto`, sizes.every((h) => h >= 44), sizes.join(','));
  const hs = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  ck(`[${label}] sin scroll horizontal`, hs <= 0, String(hs));
  await ctx.close();
}

// ---------------- FAQ con teclado ----------------
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage(); watch(pg, 'faq');
  await pg.goto(B + '/', { waitUntil: 'load' });
  await pg.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  await pg.evaluate(() => document.querySelector('#preguntas').scrollIntoView());
  const sums = pg.locator('.faq summary');
  ck('FAQ: 5 preguntas', (await sums.count()) === 5);
  await sums.nth(0).focus();
  await pg.keyboard.press('Enter');
  ck('FAQ: Enter abre la 1', await pg.evaluate(() => document.querySelectorAll('.faq details')[0].open));
  await pg.keyboard.press('Tab'); await pg.keyboard.press('Space');
  const st = await pg.evaluate(() => [...document.querySelectorAll('.faq details')].map((d) => d.open));
  ck('FAQ: Espacio abre la 2 y cierra la 1 (una a la vez)', st[1] && !st[0], JSON.stringify(st));
  const fo = await pg.evaluate(() => { const s = document.querySelectorAll('.faq summary')[1]; const cs = getComputedStyle(s); return cs.outlineStyle + ' ' + cs.outlineWidth; });
  ck('FAQ: foco visible', !/none/.test(fo) && !/^0px/.test(fo.split(' ')[1] || ''), fo);
  await pg.keyboard.press('Enter');
  ck('FAQ: Enter cierra', await pg.evaluate(() => !document.querySelectorAll('.faq details')[1].open));
  // las respuestas no inventan precios
  const txt = await pg.evaluate(() => document.querySelector('.faq').textContent);
  ck('FAQ: sin precios ni montos inventados', !/[₡$]\s?\d|\d+\s?(colones|dólares|usd)/i.test(txt));
  await ctx.close();
}

// ---------------- Todas las páginas: consola, h1, lang, enlaces externos seguros, imágenes ----------------
for (const path of ['/', '/nuestro-dojo/', '/programa-educativo/', '/ruta-que-no-existe/']) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const pg = await ctx.newPage(); watch(pg, path);
  const r = await pg.goto(B + path, { waitUntil: 'load' });
  await pg.evaluate(async () => { const h = document.documentElement.scrollHeight; for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } window.scrollTo(0, 0); });
  await pg.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; }); await Promise.all([...document.images].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))); });
  await pg.waitForTimeout(300);
  const info = await pg.evaluate(() => ({
    lang: document.documentElement.lang,
    h1: document.querySelectorAll('h1').length,
    broken: [...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.getAttribute('src')),
    ext: [...document.querySelectorAll('a[target=_blank]')].filter((a) => !/noopener/.test(a.rel)).length,
    emptyLinks: [...document.querySelectorAll('a')].filter((a) => !(a.textContent.trim() || a.getAttribute('aria-label') || a.querySelector('img[alt]'))).length,
    emptyBtns: [...document.querySelectorAll('button')].filter((a) => !(a.textContent.trim() || a.getAttribute('aria-label'))).length,
    dupIds: (() => { const m = {}; document.querySelectorAll('[id]').forEach((e) => (m[e.id] = (m[e.id] || 0) + 1)); return Object.entries(m).filter(([, n]) => n > 1).map(([k]) => k); })(),
    heads: [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => +h.tagName[1]),
  }));
  const jumps = []; for (let i = 1; i < info.heads.length; i++) if (info.heads[i] - info.heads[i - 1] > 1) jumps.push(`${info.heads[i - 1]}→${info.heads[i]}`);
  const is404 = path.includes('ruta-que');
  ck(`${path}: lang=es`, info.lang === 'es');
  if (!is404) ck(`${path}: HTTP 200`, r.status() === 200, String(r.status()));
  ck(`${path}: un solo h1`, info.h1 === 1, String(info.h1));
  ck(`${path}: sin imágenes rotas`, info.broken.length === 0, JSON.stringify(info.broken));
  ck(`${path}: enlaces _blank con noopener`, info.ext === 0);
  ck(`${path}: sin enlaces/botones sin nombre accesible`, info.emptyLinks === 0 && info.emptyBtns === 0, `${info.emptyLinks}/${info.emptyBtns}`);
  ck(`${path}: sin ids duplicados`, info.dupIds.length === 0, JSON.stringify(info.dupIds));
  if (jumps.length) console.log(`  (aviso) saltos de nivel de encabezado en ${path}: ${[...new Set(jumps)].join(', ')}`);
  await ctx.close();
}

// ---------------- Menú móvil + navegación ----------------
{
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const pg = await ctx.newPage(); watch(pg, 'menu');
  await pg.goto(B + '/', { waitUntil: 'load' });
  const btn = pg.locator('.menu-btn');
  ck('menú móvil: botón visible', await btn.isVisible());
  await btn.click();
  ck('menú móvil: aria-expanded=true', (await btn.getAttribute('aria-expanded')) === 'true');
  await pg.keyboard.press('Escape');
  ck('menú móvil: Escape cierra', (await btn.getAttribute('aria-expanded')) === 'false');
  await btn.click();
  await Promise.all([pg.waitForURL('**/nuestro-dojo/', { timeout: 5000 }).catch(() => {}), pg.locator('.mnav a', { hasText: /nuestro dojo/i }).first().click()]);
  ck('menú móvil: navega a Nuestro dojo', pg.url().endsWith('/nuestro-dojo/'), pg.url());
  await ctx.close();
}

// ---------------- Cinta de lemas: pausa automática (cursor, foco de teclado) y manual (botón) ----------------
// P1–P17. Cada paso comprueba además que is-still coincide con la pausa real y que «presionado» implica pausa.
{
  const CSS = 'html{scroll-behavior:auto!important;scroll-snap-type:none!important} html.js body{animation:none!important}';
  const IMG = '- img "Disciplina, respeto, constancia, corazón"';
  const read = (pg) => pg.evaluate(() => {
    const t = document.querySelector('[data-ticker]'), tr = t.querySelector('.ticker__track'), bt = t.querySelector('.ticker__btn');
    const cs = getComputedStyle(tr), a = document.activeElement;
    return { ready: t.classList.contains('is-ready'), still: t.classList.contains('is-still'), anim: cs.animationName,
      play: cs.animationName === 'none' ? 'quieta' : cs.animationPlayState, pressed: bt.getAttribute('aria-pressed'),
      btn: getComputedStyle(bt).display, x: new DOMMatrix(cs.transform).m41, enBoton: a === bt, fv: a === bt && a.matches(':focus-visible') };
  });
  const open = async (opts, prep) => {
    const ctx = await b.newContext(opts); if (prep) await prep(ctx);
    const pg = await ctx.newPage(); watch(pg, 'cinta');
    await pg.goto(B + '/', { waitUntil: 'load' });
    if (opts.javaScriptEnabled !== false) await pg.addStyleTag({ content: CSS });   // sin JavaScript, addStyleTag no termina
    await pg.evaluate(() => document.querySelector('[data-ticker]').scrollIntoView({ block: 'center' }));
    await pg.waitForTimeout(200);
    return { ctx, pg };
  };
  const band = (pg) => pg.locator('.ticker__view').boundingBox();
  const into = async (pg) => { const r = await band(pg); await pg.mouse.move(r.x + 120, r.y + r.height / 2); };
  const out = async (pg) => { const r = await band(pg); await pg.mouse.move(r.x + 120, r.y > 200 ? r.y - 100 : r.y + r.height + 100); };
  const toBtn = async (pg) => { await pg.evaluate(() => document.querySelector('.hero__go').focus({ preventScroll: true })); await pg.keyboard.press('Tab'); };
  const step = async (pg, tag, label, act, play, pressed) => {
    await act(); await pg.waitForTimeout(150);
    const s = await read(pg);
    const inv = s.anim === 'none' || (s.still === (s.play === 'paused') && (s.pressed !== 'true' || s.play === 'paused'));
    ck(`cinta ${tag}: ${label} → ${play}, presionado=${pressed}`, s.play === play && s.pressed === pressed && inv, `${s.play} presionado=${s.pressed} is-still=${s.still}`);
    return s;
  };

  // Escritorio: P1, P13, P2–P5 (cursor), P6–P8 (teclado), P15 (orden de Tab), P14 (continuidad)
  {
    const { ctx, pg } = await open({ viewport: { width: 1440, height: 900 } });
    const s = await read(pg);
    const dim = await pg.evaluate(() => { const r = document.querySelector('.ticker__btn').getBoundingClientRect(); return { w: r.width, h: r.height, alto: document.querySelector('[data-ticker]').getBoundingClientRect().height }; });
    ck('cinta P1: preparada, en marcha y sin presionar', s.ready && s.anim === 'tick' && s.play === 'running' && s.pressed === 'false' && s.btn === 'grid', JSON.stringify(s));
    ck('cinta P1: botón de 44 × 44 px y banda de 61 px', dim.w === 44 && dim.h === 44 && dim.alto === 61, JSON.stringify(dim));
    const a1 = (await pg.locator('.ticker__btn').ariaSnapshot()).trim();
    ck('cinta P13: botón con nombre fijo, sin presionar', a1 === '- button "Pausar la cinta de lemas"', a1);
    const img = (await pg.locator('.ticker__view').ariaSnapshot()).trim();
    ck('cinta P13: la frase se expone una sola vez, como imagen', img === IMG, img);

    const C = 'cursor';
    await step(pg, C, 'P2 entra', () => into(pg), 'paused', 'false');
    await step(pg, C, 'P2 sale', () => out(pg), 'running', 'false');
    await step(pg, C, 'P3 entra', () => into(pg), 'paused', 'false');
    const c1 = await step(pg, C, 'P3 clic en pausar', () => pg.click('.ticker__btn'), 'paused', 'true');
    ck('cinta P5: el clic deja el foco en el botón sin :focus-visible', c1.enBoton && !c1.fv, JSON.stringify({ enBoton: c1.enBoton, fv: c1.fv }));
    const a2 = (await pg.locator('.ticker__btn').ariaSnapshot()).trim();
    ck('cinta P13: mismo nombre, presionado tras pausar', a2 === '- button "Pausar la cinta de lemas" [pressed]', a2);
    await step(pg, C, 'P3 sale (la pausa manual se mantiene)', () => out(pg), 'paused', 'true');
    await step(pg, C, 'P4 entra', () => into(pg), 'paused', 'true');
    await step(pg, C, 'P4 clic en reanudar con el cursor dentro', () => pg.click('.ticker__btn'), 'running', 'false');
    await step(pg, C, 'P5 sale (no queda pegada)', () => out(pg), 'running', 'false');
    await step(pg, C, 'P4 vuelve a entrar (pausa automática)', () => into(pg), 'paused', 'false');
    await step(pg, C, 'P4 sale', () => out(pg), 'running', 'false');

    const K = 'teclado';
    await pg.mouse.move(5, 5);   // fuera de la cinta durante los pasos de teclado
    const k1 = await step(pg, K, 'P6 Tab llega al botón (pausa automática)', () => toBtn(pg), 'paused', 'false');
    ck('cinta P6: foco de teclado en el botón, con :focus-visible', k1.enBoton && k1.fv, JSON.stringify({ enBoton: k1.enBoton, fv: k1.fv }));
    await step(pg, K, 'P6 Enter (pausar)', () => pg.keyboard.press('Enter'), 'paused', 'true');
    await step(pg, K, 'P6 Tab sale', () => pg.keyboard.press('Tab'), 'paused', 'true');
    await step(pg, K, 'P6 Shift+Tab vuelve', () => pg.keyboard.press('Shift+Tab'), 'paused', 'true');
    await step(pg, K, 'P6 Enter (reanudar) con el foco dentro', () => pg.keyboard.press('Enter'), 'running', 'false');
    await step(pg, K, 'P7 el cursor entra y sale con el foco dentro', async () => { await into(pg); await pg.mouse.move(5, 5); }, 'running', 'false');
    await step(pg, K, 'P6 Tab sale', () => pg.keyboard.press('Tab'), 'running', 'false');
    await step(pg, K, 'P6 Shift+Tab vuelve a entrar (pausa automática)', () => pg.keyboard.press('Shift+Tab'), 'paused', 'false');
    await step(pg, K, 'P8 Espacio (pausar)', () => pg.keyboard.press('Space'), 'paused', 'true');
    await step(pg, K, 'P8 Espacio (reanudar)', () => pg.keyboard.press('Space'), 'running', 'false');

    await toBtn(pg);
    const o1 = await pg.evaluate(() => document.activeElement.matches('.ticker__btn'));
    await pg.keyboard.press('Tab');
    const o2 = await pg.evaluate(() => !!document.activeElement.closest('#filosofia'));
    await pg.keyboard.press('Shift+Tab'); await pg.keyboard.press('Shift+Tab');
    const o3 = await pg.evaluate(() => document.activeElement.matches('.hero__go'));
    ck('cinta P15: orden de Tab «Ver horarios» → botón → Filosofía, y de vuelta', o1 && o2 && o3, JSON.stringify([o1, o2, o3]));

    await pg.evaluate(() => document.querySelector('.hero__go').blur());
    await pg.evaluate(() => document.querySelector('[data-ticker]').scrollIntoView({ block: 'center' }));
    await pg.waitForTimeout(800);
    await pg.click('.ticker__btn'); await pg.waitForTimeout(150);
    const p1 = (await read(pg)).x; await pg.waitForTimeout(1000); const p2 = (await read(pg)).x;
    await pg.click('.ticker__btn');
    const r1 = (await read(pg)).x; await pg.waitForTimeout(500); const r2 = (await read(pg)).x;
    ck('cinta P14: en pausa no se mueve', p1 < 0 && Math.abs(p2 - p1) < 0.5, `${p1.toFixed(1)} → ${p2.toFixed(1)}`);
    ck('cinta P14: al reanudar sigue desde el mismo punto, sin salto', Math.abs(r1 - p2) < 15 && r2 < r1, `${p2.toFixed(1)} → ${r1.toFixed(1)} → ${r2.toFixed(1)}`);
    await ctx.close();
  }

  // P16 (anillo de foco, medidas y barra lateral en seis anchos) y P17 (contraste del control)
  for (const w of [360, 390, 768, 1024, 1280, 1440]) {
    const { ctx, pg } = await open({ viewport: { width: w, height: 800 } });
    await pg.evaluate(() => window.scrollBy(0, 1)); await pg.waitForTimeout(400);   // la barra lateral aparece al desplazarse
    await toBtn(pg); await pg.waitForTimeout(150);
    const g = await pg.evaluate(() => {
      const t = document.querySelector('[data-ticker]').getBoundingClientRect(), bt = document.querySelector('.ticker__btn');
      const r = bt.getBoundingClientRect(), cs = getComputedStyle(bt), ext = parseFloat(cs.outlineWidth) + parseFloat(cs.outlineOffset);
      return { fv: bt.matches(':focus-visible'), ext, estilo: cs.outlineStyle, w: r.width, h: r.height, alto: t.height,
        arriba: +(r.top - ext - t.top).toFixed(1), abajo: +(t.bottom - r.bottom - ext).toFixed(1), derecha: +(Math.min(t.right, innerWidth) - r.right - ext).toFixed(1),
        pista: Math.round(document.querySelector('.ticker__view').getBoundingClientRect().width), hs: document.documentElement.scrollWidth - document.documentElement.clientWidth };
    });
    ck(`cinta P16 (${w} px): anillo de foco completo dentro de la banda`, g.fv && g.estilo !== 'none' && g.ext >= 5 && g.arriba >= 0 && g.abajo >= 0 && g.derecha >= 0, JSON.stringify(g));
    ck(`cinta P16 (${w} px): botón 44 × 44, banda de 61 px, pista visible y sin scroll horizontal`, g.w === 44 && g.h === 44 && g.alto === 61 && g.pista > 200 && g.hs <= 0, JSON.stringify(g));
    if (w > 700) {   // barra lateral en columna: no debe cruzarse con el botón ni con su anillo de foco
      const sv = await pg.evaluate(() => { const s = document.querySelector('.snav'), r = s.getBoundingClientRect(), bt = document.querySelector('.ticker__btn').getBoundingClientRect(); return { visible: s.classList.contains('on'), libre: +(r.left - (bt.right + 6)).toFixed(1) }; });
      ck(`cinta P16 (${w} px): la barra lateral no tapa el botón ni su anillo`, sv.visible && sv.libre >= 4, JSON.stringify(sv));
    }
    if (w === 1440) {
      const c = await pg.evaluate(() => {
        const rgb = (s) => s.match(/[\d.]+/g).map(Number);
        const lum = ([r, g2, b2]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g2) + 0.0722 * f(b2); };
        const ratio = (x, y) => { const p = lum(x), q = lum(y); return +((Math.max(p, q) + 0.05) / (Math.min(p, q) + 0.05)).toFixed(2); };
        const over = (c2, bg) => { const al = c2.length > 3 ? c2[3] : 1; return [0, 1, 2].map((i) => c2[i] * al + bg[i] * (1 - al)); };
        const bt = document.querySelector('.ticker__btn'), cs = getComputedStyle(bt), bg = rgb(getComputedStyle(document.querySelector('[data-ticker]')).backgroundColor);
        return { icono: ratio(rgb(cs.color), bg), borde: ratio(over(rgb(cs.borderTopColor), bg), bg), foco: ratio(rgb(cs.outlineColor), bg) };
      });
      ck('cinta P17: contraste ≥ 3:1 del ícono, el borde y el anillo de foco', c.icono >= 3 && c.borde >= 3 && c.foco >= 3, JSON.stringify(c));
    }
    await ctx.close();
  }

  // P9: pantalla táctil (iPhone 13 emulado)
  {
    const { ctx, pg } = await open({ ...devices['iPhone 13'] });
    const T = 'táctil';
    await step(pg, T, 'P9 tocar la banda', async () => { const r = await band(pg); await pg.touchscreen.tap(r.x + 60, r.y + r.height / 2); }, 'running', 'false');
    await step(pg, T, 'P9 tocar el botón', () => pg.tap('.ticker__btn'), 'paused', 'true');
    await step(pg, T, 'P9 tocar el botón otra vez', () => pg.tap('.ticker__btn'), 'running', 'false');
    await ctx.close();
  }

  // P10: movimiento reducido desde la carga
  {
    const { ctx, pg } = await open({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const s = await read(pg);
    await toBtn(pg);
    const next = await pg.evaluate(() => !!document.activeElement.closest('#filosofia'));
    ck('cinta P10: con movimiento reducido queda quieta, sin botón y sin parada de Tab', s.ready && s.anim === 'none' && s.btn === 'none' && next, JSON.stringify({ ...s, next }));
    await ctx.close();
  }

  // P11: la preferencia cambia con la página abierta y el foco en el botón, con y sin pausa manual previa
  for (const manualPrevia of [false, true]) {
    const { ctx, pg } = await open({ viewport: { width: 1440, height: 900 } });
    const T = manualPrevia ? 'cambio en vivo con pausa manual' : 'cambio en vivo';
    const p = manualPrevia ? 'true' : 'false';
    await step(pg, T, 'P11 Tab al botón', () => toBtn(pg), 'paused', 'false');
    if (manualPrevia) await step(pg, T, 'P11 Enter (pausar)', () => pg.keyboard.press('Enter'), 'paused', 'true');
    const r1 = await step(pg, T, 'P11 se activa movimiento reducido', () => pg.emulateMedia({ reducedMotion: 'reduce' }), 'quieta', p);
    ck(`cinta ${T}: P11 el botón se oculta y suelta el foco`, r1.btn === 'none' && !r1.enBoton, JSON.stringify(r1));
    const r2 = await step(pg, T, 'P11 se desactiva movimiento reducido', () => pg.emulateMedia({ reducedMotion: 'no-preference' }), manualPrevia ? 'paused' : 'running', p);
    ck(`cinta ${T}: P11 el botón reaparece`, r2.btn === 'grid', r2.btn);
    await ctx.close();
  }

  // P12: sin JavaScript y con site.js bloqueado
  for (const [tag, opts, prep] of [['sin JavaScript', { javaScriptEnabled: false }], ['sin site.js', {}, (c) => c.route('**/js/site.js*', (r) => r.abort())]]) {
    const { ctx, pg } = await open({ viewport: { width: 1440, height: 900 }, ...opts }, prep);
    const s = await read(pg);
    const img = (await pg.locator('.ticker__view').ariaSnapshot()).trim();
    ck(`cinta P12 (${tag}): quieta, sin botón y con la frase accesible`, !s.ready && s.anim === 'none' && s.btn === 'none' && img === IMG, JSON.stringify({ ...s, img }));
    await ctx.close();
  }
}

console.log('errores de consola/JS:', JSON.stringify(errs));
console.log('FALLOS:', fails + errs.length);
await b.close(); srv.kill();
process.exit(fails + errs.length ? 1 : 0);
