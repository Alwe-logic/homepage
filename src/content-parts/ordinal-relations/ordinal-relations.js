// 理論の関係と年表のページ。katex、データ、一覧のページの URL を渡して呼ぶ
import { ui } from '../ordinal-en/ui.js';
import { hit, norm, words } from '../ordinal-search/norm.js';

const ROLE = { u: ui('上界の証明|役割'), l: ui('下界の証明|役割'), lu: ui('上界と下界の証明'), '': ui('出典（上界と下界の別は書いていない）') };
const LANDMARKS = { epsilon0: '$\\varepsilon_0$', 'phi-omega0': '$\\varphi_\\omega(0)$', gamma0: '$\\Gamma_0$', 'theta-omega-omega': '$\\vartheta(\\Omega^\\omega)$', bh: '$\\mathsf{BH}$', 'psi-omega1-omega-omega': '$\\psi_{\\Omega_1}(\\Omega_\\omega)$', 'psi-omega1-epsiloni-plus-1': '$\\psi_{\\Omega_1}(\\varepsilon_{I+1})$' };
const SVG = 'http://www.w3.org/2000/svg';

export function initOrdinalRelations(katex, data, listUrl) {
  const root = document.querySelector('.ordinal-relations');
  if (!root) return;
  const $ = (id) => root.querySelector(`#${id}`);
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const k of kids) if (k != null) e.append(k); return e; };
  const svg = (tag, attrs, ...kids) => { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); e.append(...kids); return e; };
  // 「文 $TeX$ 文」を DOM にする。データは文字列として扱い、HTML としては読まない
  const tx = (s) => {
    const f = document.createDocumentFragment();
    for (const p of String(s ?? '').split(/(\$[^$]*\$)/)) {
      if (!p) continue;
      if (p[0] !== '$') { f.append(p); continue; }
      const e = el('span'); katex.render(p.slice(1, -1), e, { throwOnError: false }); f.append(e);
    }
    return f;
  };
  const button = (cls, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; b.addEventListener('click', fn); return b; };
  const link = (href, ...kids) => { const a = el('a', '', ...kids); if (/^(https?:|[#/])/.test(href)) a.href = href; return a; };
  const N = Object.fromEntries(data.nodes.map((x) => [x.id, x])), F = data.references;
  const reference = (k) => link(`${listUrl}search/#l-${k}`, F[k].label);
  const joined = (xs) => { const s = el('span'); xs.forEach((x, i) => s.append(i ? ui('、') : '', x)); return s; };
  const dialog = $('dlg');
  const show = (title, ...body) => {
    const h = el('h2', '', title); h.id = 'dt'; $('db').replaceChildren(h, ...body);
    if (!dialog.open) dialog.showModal(); dialog.scrollTop = 0;
  };
  const dl = (rows) => { const d = el('dl'); for (const [a, b] of rows) if (b != null && b !== '') d.append(el('dt', '', a), el('dd', '', b)); return d; };

  // 理論の関係
  const off = new Set();
  let current = 'atr-0';
  const other = (e, id) => (e.a === id ? e.b : e.a);
  // 親の理論から見て、子の理論が何に当たるか
  const role = (e, parent) => {
    const P = N[parent].tex, child = e.a !== parent; // 子が左側（保存拡大する側、含む側、解釈する側）
    if (e.type === 'eq') return ui('同値');
    if (e.type === 'str' || e.type === 'ord') return data.types[e.type];
    if (e.type === 'same') return e.scope[0] === '$' ? ui('同じ {1}', e.scope) : ui('同じ{1}', e.scope);
    if (e.type === 'incl') return child ? ui('{1} を含む', P) : ui('{1} に含まれる', P);
    if (e.type === 'interp') return e.scope === ui('互いに') ? ui('互いに解釈できる') : child ? ui('{1} を解釈できる', P) : ui('{1} の中で解釈できる', P);
    return child ? ui('{1} の保存拡大', P) : ui('{1} が保存拡大', P);
  };
  const showEdge = (e) => show(ui('関係'),
    dl([[ui('理論'), joined([tx(N[e.a].tex), tx(N[e.b].tex)])], [ui('種類'), data.types[e.type]], [ui('向き'), e.type === 'cons' ? joined([tx(ui('{1} が、{2} の保存拡大', N[e.a].tex, N[e.b].tex))]) : e.type === 'incl' ? tx(ui('{1} が {2} を含む', N[e.a].tex, N[e.b].tex)) : e.type === 'interp' && e.scope !== ui('互いに') ? tx(ui('{1} が {2} を解釈', N[e.a].tex, N[e.b].tex)) : ''],
      [ui('範囲'), e.scope && e.scope !== ui('互いに') && e.type !== 'interp' ? tx(e.scope) : ''], [ui('一覧の文'), tx(e.text)], [ui('出典'), joined(e.sources.map(reference))]]),
    el('p', 'more', link(`${listUrl}#${e.src}`, ui('公理と定義'))));
  const edgeButton = (e, parent) => { const b = button(`e ${e.type}`, () => showEdge(e), tx(role(e, parent))); b.title = data.types[e.type]; return b; };
  const card = (id, selected) => {
    const n = N[id], a = selected ? el('span', 'th', tx(n.tex)) : link(`#t-${id}`, tx(n.tex));
    if (!selected) a.className = 'th';
    return el('div', selected ? 'node on' : 'node', a, n.value ? (() => { const v = link(`${listUrl}search/#${n.result}`, tx(n.value)); v.className = 'val'; return v; })() : null);
  };
  const drawTree = () => {
    const live = data.edges.filter((e) => !off.has(e.type)), seen = new Set([current]), used = new Set();
    const branch = (id, depth) => {
      const li = el('li', '', card(id, id === current));
      if (depth) {
        const next = live.filter((e) => (e.a === id || e.b === id) && !seen.has(other(e, id)));
        const groups = new Map();
        for (const e of next) { const o = other(e, id); if (!groups.has(o)) groups.set(o, []); groups.get(o).push(e); }
        return { li, id, depth, groups };
      }
      return { li, id, depth, groups: new Map() };
    };
    // 近いものから順に広げる
    const top = branch(current, $('far').checked ? 2 : 1); let level = [top];
    while (level.length) {
      const below = [];
      for (const b of level) {
        const ul = el('ul');
        for (const [o, es] of b.groups) {
          if (seen.has(o)) continue;
          seen.add(o); es.forEach((e) => used.add(e));
          const c = branch(o, 0); c.depth = b.depth - 1;
          c.li.prepend(el('div', 'es', ...es.map((e) => edgeButton(e, b.id)))); ul.append(c.li); below.push(c);
        }
        if (ul.children.length) b.li.append(ul);
      }
      level = below.filter((b) => b.depth > 0).map((b) => {
        for (const e of live) { const o = e.a === b.id ? e.b : e.b === b.id ? e.a : null; if (o && !seen.has(o)) { if (!b.groups.has(o)) b.groups.set(o, []); b.groups.get(o).push(e); } }
        return b;
      });
    }
    $('tree').replaceChildren(el('ul', 'tree', top.li));
    const rest = live.filter((e) => !used.has(e) && seen.has(e.a) && seen.has(e.b));
    $('more').replaceChildren(...(rest.length ? [el('h3', '', ui('図の理論どうしの、ほかの関係')), el('ul', 'rest', ...rest.map((e) => el('li', '', el('span', '', tx(N[e.a].tex)), button(`e ${e.type}`, () => showEdge(e), data.types[e.type], e.scope && e.type === 'same' ? tx(ui('（{1}）', e.scope)) : null), el('span', '', tx(N[e.b].tex)))))] : []));
    for (const b of $('names').children) b.setAttribute('aria-pressed', b.dataset.id === current);
  };
  const names = data.nodes.map((n) => { const b = button('', () => { location.hash = `t-${n.id}`; }, tx(n.tex)); b.dataset.id = n.id; return { b, text: norm(n.tex) }; });
  const filterNames = () => {
    const ws = words($('tq').value); let k = 0;
    for (const x of names) { x.b.hidden = !hit(x.text, ws); k += !x.b.hidden; }
    $('tn').textContent = ui('{1} 個|理論', k);
  };
  $('names').append(...names.map((x) => x.b));
  for (const [k, t] of Object.entries(data.types)) {
    const b = button(`e ${k}`, () => { if (!off.delete(k)) off.add(k); b.setAttribute('aria-pressed', !off.has(k)); drawTree(); }, t);
    b.setAttribute('aria-pressed', 'true'); $('kinds').append(b);
  }

  // 年表
  const mark = (kind, x, y) => {
    const g = svg('g', { transform: `translate(${x} ${y})`, class: 'mk' });
    if (kind === '') g.append(svg('circle', { r: 4, class: 'o' }));
    if (kind === 'lu') g.append(svg('path', { d: 'M0-6 6 0 0 6-6 0Z', class: 'f' }));
    if (kind === 'u') g.append(svg('path', { d: 'M-5.5-4.5h11L0 5Z', class: 'f' }));
    if (kind === 'l') g.append(svg('path', { d: 'M-5.5 4.5h11L0-5Z', class: 'f' }));
    return g;
  };
  const cells = new Map();
  for (const [o, k, kind, rs] of data.points) {
    const key = `${F[k].year},${o}`, c = cells.get(key) || { year: F[k].year, o, items: [] };
    c.items.push({ k, kind, rs }); cells.set(key, c);
  }
  const strongest = (c) => { const s = new Set(c.items.flatMap((x) => [...x.kind])); return s.has('l') && s.has('u') ? 'lu' : [...s][0] || ''; };
  const showCell = (c) => show(ui('{1}年', c.year), dl([[ui('順序数'), (() => { const a = link(`${listUrl}search/#o-${data.ordinals[c.o].id}`, tx(data.ordinals[c.o].tex)); a.className = 'val'; return a; })()]]),
    ...c.items.map((x) => el('div', 'item', el('p', '', reference(x.k), el('span', 'ti', tx(F[x.k].title))), dl([[ui('役割'), ROLE[x.kind]], [ui('理論'), joined(x.rs.map((r) => link(`${listUrl}search/#${r}`, tx(data.names[r]))))]]))));
  let drawn = 0;
  const drawTimeline = () => {
    const box = $('plot'), W = Math.max(box.clientWidth, 640); if (drawn === W) return; drawn = W;
    const ys = Object.values(F).map((r) => r.year).filter(Boolean), y0 = 1960, y1 = Math.max(...data.points.map((p) => F[p[1]].year)) + 1;
    const L = 104, R = 12, T = 26, row = 11, n = data.ordinals.length, H = T + n * row + 30;
    const X = (y) => L + ((y - y0) / (y1 - y0)) * (W - L - R), Y = (o) => T + (n - 1 - o) * row + row / 2;
    const s = svg('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': ui('文献の年と順序数の散布図。{1}年から{2}年まで', Math.min(...ys), y1 - 1) });
    for (let y = y0; y <= y1; y += 10) {
      s.append(svg('line', { x1: X(y), x2: X(y), y1: T, y2: H - 26, class: 'grid' }));
      for (const yy of [14, H - 8]) { const t = svg('text', { x: X(y), y: yy, 'text-anchor': 'middle' }); t.textContent = y; s.append(t); }
    }
    const wrap = el('div', 'canvas'); wrap.style.width = `${W}px`; wrap.style.height = `${H}px`;
    data.ordinals.forEach((o, i) => {
      if (!LANDMARKS[o.id]) return;
      s.append(svg('line', { x1: L, x2: W - R, y1: Y(i), y2: Y(i), class: 'land' }));
      const t = el('span', 'lm', tx(LANDMARKS[o.id])); t.style.top = `${Y(i)}px`; wrap.append(t);
    });
    const all = [...cells.values()], tip = el('div', 'tip'); tip.hidden = true;
    for (const c of all) { c.x = X(c.year); c.y = Y(c.o); c.g = mark(strongest(c), c.x, c.y); s.append(c.g); }
    let near = null;
    const pick = (ev) => {
      const r = s.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      let best = null, d = 22 * 22;
      for (const c of all) { const q = (c.x - x) ** 2 + (c.y - y) ** 2; if (q < d) { d = q; best = c; } }
      if (best === near) return;
      near?.g.classList.remove('hot'); near = best; tip.hidden = !best; s.style.cursor = best ? 'pointer' : '';
      if (!best) return;
      best.g.classList.add('hot'); s.append(best.g);
      tip.replaceChildren(el('b', '', tx(data.ordinals[best.o].tex)), el('span', '', ui('{1}年', best.year)), ...best.items.map((i) => el('span', '', F[i.k].label + (i.kind ? ui('：{1}', ROLE[i.kind]) : ''))));
      tip.style.top = `${best.y + 12}px`; tip.style.left = `${Math.min(Math.max(best.x - 110, 0), W - 250)}px`;
    };
    s.addEventListener('pointermove', pick); s.addEventListener('pointerleave', () => { near?.g.classList.remove('hot'); near = null; tip.hidden = true; });
    s.addEventListener('click', (ev) => { near = null; pick(ev); if (near) { const c = near; tip.hidden = true; showCell(c); } });
    wrap.prepend(s); wrap.append(tip); box.replaceChildren(wrap);
  };
  let tabled = false;
  const drawTable = () => {
    if (tabled) return; tabled = true;
    const xs = [...data.points].sort((a, b) => F[a[1]].year - F[b[1]].year || F[a[1]].label.localeCompare(F[b[1]].label) || a[0] - b[0]);
    $('pt').tBodies[0].append(...xs.map(([o, k, kind]) => el('tr', '', el('td', '', String(F[k].year)), el('td', '', reference(k)), el('td', '', tx(data.ordinals[o].tex)), el('td', 's', kind ? ROLE[kind] : ui('出典|役割')))));
  };
  $('legend').append(...['lu', 'u', 'l', ''].map((k) => { const s = svg('svg', { width: 16, height: 16, 'aria-hidden': 'true' }); s.append(mark(k, 8, 8)); return el('span', '', s, ROLE[k]); }));

  // 番地: #graph、#timeline、#t-<理論>
  const route = () => {
    let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { /* 読めない番地は初めの画面にする */ }
    if (dialog.open) dialog.close();
    const theory = h.startsWith('t-') && Object.hasOwn(N, h.slice(2)), view = h === 'timeline' ? 'timeline' : 'graph';
    if (theory) current = h.slice(2);
    for (const v of ['graph', 'timeline']) $(`v-${v}`).hidden = v !== view;
    for (const a of root.querySelectorAll('.tabs a')) { if (a.hash === `#${view}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
    if (view === 'graph') { drawTree(); filterNames(); } else drawTimeline();
    if (theory) $('kinds').scrollIntoView({ behavior: 'instant', block: 'nearest' });
  };
  $('tq').addEventListener('input', filterNames);
  $('far').addEventListener('change', drawTree);
  root.querySelector('#v-timeline details').addEventListener('toggle', drawTable);
  $('dx').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  addEventListener('resize', () => { if (!$('v-timeline').hidden) drawTimeline(); });
  addEventListener('hashchange', route);
  route();
}
