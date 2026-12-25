// 証明論的順序数の比較のページ。理論の比較と、公理と強さの二つの画面を切り替える。katex、データ、検索のページの URL を渡して呼ぶ
import { ui } from '../ordinal-en/ui.js';
import { hit, norm, words } from '../ordinal-search/norm.js';

const KIND = { exact: ui('等号'), lower: ui('下界だけ'), upper: ui('上界だけ'), bounds: ui('上界と下界'), conjecture: ui('予想') };
const BASIS = { proof: ui('証明がある'), sketch: ui('証明の概略'), cited: ui('引用'), derived: ui('他の結果から導出'), stated: ui('記載だけ') };
const RELATION = { 'equivalent-theories': ui('同値な理論'), conservation: ui('保存拡大'), 'equivalent-principles': ui('同値な原理'), strength: ui('強さ') };
const MAX = 4;
// 名前だけでは何の公理か分からないものは、分類の名前を付けて書く
const NAMED = { induction: ui('数学的帰納法'), 'set-n': ui('数学的帰納法'), 'set-f': ui('$\\in$ 帰納法'), 'em-n': ui('数学的帰納法'), 'id-n': ui('数学的帰納法'), 'id-min': ui('最小性'), 'id-it': ui('反復'), 't-n': ui('帰納法') };
// 組の比較に出さない公理: 言語の選び方だけの違いと、相手の公理から出るもの
const BASE = ['ca-arith', 'n-from', 's-base-omega', 's-base-atom'];
const hidden = (id, other) => BASE.includes(id) || (id === 'n-full' && other.includes('f-full')) || (id === 'in-full' && other.includes('ir-acc'));

export function initOrdinalCompare(katex, data, searchUrl) {
  const root = document.querySelector('.ordinal-compare');
  if (!root) return;
  const $ = (id) => root.querySelector(`#${id}`);
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const k of kids) if (k != null) e.append(k); return e; };
  // 「文 $TeX$ 文」を DOM にする。データは文字列として扱い、HTML としては読まない
  const tx = (s, display = false) => {
    const f = document.createDocumentFragment();
    for (const p of String(s ?? '').split(/(\$[^$]*\$)/)) {
      if (!p) continue;
      if (p[0] !== '$') { f.append(p); continue; }
      const e = el('span'); katex.render(p.slice(1, -1), e, { throwOnError: false, displayMode: display }); f.append(e);
    }
    return f;
  };
  const button = (cls, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; b.addEventListener('click', fn); return b; };
  const link = (href, ...kids) => { const a = el('a', '', ...kids); if (/^(https?:|[#/])/.test(href)) a.href = href; return a; };
  const dl = (rows) => { const d = el('dl'); for (const [a, b] of rows) if (b != null && b !== '') d.append(el('dt', '', a), el('dd', '', b)); return d; };
  const by = (xs) => Object.fromEntries(xs.map((x) => [x.id, x]));
  const T = by(data.theories), A = by(data.axioms), G = by(data.groups), F = data.references;
  const resultOf = (id) => data.results[T[id].result];
  const value = (id) => el('span', 'val', tx(T[id].value || resultOf(id).value));
  const fullName = (id) => (NAMED[A[id].category] ? ui('{1}（{2}）', NAMED[A[id].category], A[id].name) : A[id].name);
  const source = (id, loc) => el('span', '', F[id].url ? link(F[id].url, F[id].label) : F[id].label, loc ? ` ${loc}` : '');
  const has = (id, axiom) => T[id].axioms.includes(axiom);

  // 公理と理論の詳しい画面
  const dialog = $('dlg');
  const show = (title, ...body) => {
    const h = el('h2', '', tx(title)); h.id = 'dt';
    $('db').replaceChildren(h, ...body);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  };
  const showAxiom = (id) => {
    const a = A[id], users = el('ul');
    for (const t of data.theories) if (has(t.id, id)) users.append(el('li', '', button('th', () => showTheory(t.id), tx(t.name))));
    show(fullName(id), el('div', 'f', tx(`$${a.formula}$`, true)), ...(a.condition ? [el('p', '', tx(`$${a.condition}$`))] : []), ...(a.note ? [el('p', '', tx(a.note))] : []), dl([[ui('この公理を置く理論'), users]]));
  };
  const bound = (b) => (b ? el('span', '', BASIS[b.status], b.source || b.locator ? ui('　') : '', b.source ? source(b.source, b.locator) : b.locator) : '');
  const showTheory = (id) => {
    const t = T[id], r = resultOf(id), src = el('ul'), axioms = el('div'), row = link(`${searchUrl}#${t.result}`, tx(r.name));
    for (const k of r.sources) src.append(el('li', '', source(k)));
    for (const a of t.axioms) axioms.append(button('ax', () => showAxiom(a), tx(fullName(a))));
    show(t.name, dl([[ui('順序数'), value(id)], [ui('結果の種類'), KIND[r.kind]], [ui('上界'), bound(t.upper)], [ui('下界'), bound(t.lower)], [ui('公理'), axioms], [ui('補足'), t.remark ? tx(t.remark) : ''], [ui('一覧の結果'), row], [ui('出典'), src], [ui('注'), r.note ? tx(r.note) : '']]));
  };

  // 理論の比較
  let group = data.groups[0].id;
  const selected = Object.fromEntries(data.groups.map((g) => [g.id, g.first]));
  // 選んだ理論と「違うところだけ」を番地に残し、同じ比較を URL で開けるようにする
  const keep = () => { const ids = selected[group]; history.replaceState(null, '', `#c-${ids.length ? ids.join(',') : group}${$('only').checked ? '&diff' : ''}`); };
  const setSelected = (ids) => { selected[group] = ids; keep(); drawCompare(); };
  const names = data.theories.map((t) => ({ t, text: norm(t.name) }));
  const drawChoices = () => {
    const ws = words($('tq').value), ids = selected[group];
    $('chips').replaceChildren(...names.filter(({ t, text }) => t.group === group && hit(text, ws)).map(({ t }) => {
      const on = ids.includes(t.id), b = button('', () => setSelected(on ? ids.filter((x) => x !== t.id) : [...ids, t.id]), tx(t.name));
      b.setAttribute('aria-pressed', on); b.disabled = !on && ids.length >= MAX; return b;
    }));
  };
  const drawCompare = () => {
    drawChoices();
    const ids = selected[group], only = $('only').checked, head = el('tr', '', el('td')), body = el('tbody');
    const row = (name, cells) => { const h = el('th', '', name); h.scope = 'row'; body.append(el('tr', '', h, ...cells.map((c) => el('td', '', c)))); };
    for (const id of ids) { const h = el('th', '', button('th', () => showTheory(id), tx(T[id].name))); h.scope = 'col'; head.append(h); }
    const differs = (a) => ids.some((id) => !has(id, a));
    if (ids.length) row(ui('順序数'), ids.map(value));
    for (const c of G[group].categories) {
      const own = (id) => T[id].axioms.filter((a) => A[a].category === c), all = new Set(ids.flatMap(own));
      if (!all.size || (only && ![...all].some(differs))) continue;
      row(tx(data.categories[c]), ids.map((id) => {
        const xs = own(id);
        return xs.length ? el('div', '', ...xs.map((a) => button(differs(a) ? 'ax d' : 'ax', () => showAxiom(a), tx(A[a].name)))) : el('span', 'none', '—');
      }));
    }
    $('cmp').replaceChildren(el('thead', '', head), body);
    $('cmpbox').hidden = !ids.length;
    const results = new Set(ids.map((id) => T[id].result)), related = data.relations.filter((r) => results.has(r.a) && results.has(r.b));
    $('rel').replaceChildren(...(related.length ? [el('h3', '', ui('理論の関係')), el('ul', 'rel', ...related.map((r) => el('li', '',
      el('span', '', tx(r.left), ui(' と '), tx(r.right)), el('span', 'm', RELATION[r.type]), r.scope ? el('span', 'm', tx(r.scope)) : null, ...r.sources.map((k) => el('span', 'm', source(k))))))] : []));
  };

  // 公理と強さ
  const drawStrength = () => {
    const box = $('grids'); box.replaceChildren();
    for (const g of G[group].grids) {
      const head = el('tr', '', el('td'), ...g.columns.map((c) => { const h = el('th', '', tx(c)); h.scope = 'col'; return h; }));
      const body = el('tbody', '', ...g.rows.map((r) => {
        const h = el('th', '', tx(r.name)); h.scope = 'row';
        return el('tr', '', h, ...r.cells.map((id) => el('td', '', id ? button('cell', () => showTheory(id), value(id), el('span', 'n', tx(T[id].name))) : el('span', 'none', '—'))));
      }));
      box.append(...(g.name ? [el('h3', '', tx(g.name))] : []), el('div', 'scroll', el('table', 'grid', el('thead', '', head), body)));
    }
    const side = (id) => button('th', () => showTheory(id), el('span', 'n', tx(T[id].name)), value(id));
    $('pairs').replaceChildren(...G[group].pairs.flatMap((p) => [el('h3', '', tx(p.name)), ...p.pairs.map(([x, y]) => {
      const a = T[x].axioms, b = T[y].axioms, change = el('span', 'chg');
      for (const k of a) if (!hidden(k, b) && !b.includes(k)) change.append(button('ax minus', () => showAxiom(k), el('span', 'sr', ui('除く公理: ')), tx(fullName(k))));
      for (const k of b) if (!hidden(k, a) && !a.includes(k)) change.append(button('ax d', () => showAxiom(k), el('span', 'sr', ui('加える公理: ')), tx(fullName(k))));
      return el('div', 'pair', side(x), change, side(y), link(`#c-${x},${y}`, ui('比べる')));
    })]));
  };

  // 番地: #compare、#strength、#c-<理論>,<理論>（選んだ理論。何も選んでいないときは分野）、&diff（違うところだけ）、#s-<分野>
  const VIEWS = { compare: drawCompare, strength: drawStrength };
  let view = '';
  const draw = () => {
    for (const box of root.querySelectorAll('[data-groups]')) {
      box.replaceChildren(...data.groups.map((g) => {
        const b = button('', () => { group = g.id; $('tq').value = ''; if (view === 'strength') history.replaceState(null, '', `#s-${g.id}`); else keep(); draw(); }, g.name);
        b.setAttribute('aria-pressed', g.id === group); return b;
      }));
    }
    VIEWS[view]();
    for (const v of Object.keys(VIEWS)) $(`v-${v}`).hidden = v !== view;
    for (const a of root.querySelectorAll('.tabs a')) { if (a.hash === `#${view}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  };
  const route = () => {
    let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { /* 読めない番地は初めの画面にする */ }
    const [key, ...options] = h.split('&'), names = key.startsWith('c-') ? key.slice(2) : '';
    const ids = names ? [...new Set(names.split(','))].filter((id) => Object.hasOwn(T, id)) : [];
    const moved = view && ids.length;
    if (dialog.open) dialog.close();
    view = h === 'strength' || h.startsWith('s-') ? 'strength' : 'compare';
    if (h.startsWith('s-') && Object.hasOwn(G, h.slice(2))) group = h.slice(2);
    if (ids.length) { group = T[ids[0]].group; selected[group] = ids.filter((id) => T[id].group === group).slice(0, MAX); }
    if (names && Object.hasOwn(G, names)) { group = names; selected[group] = []; }
    if (names) $('only').checked = options.includes('diff');
    draw();
    if (moved) root.scrollIntoView({ behavior: 'instant' });
  };
  $('tq').addEventListener('input', drawChoices);
  $('only').addEventListener('change', () => { keep(); drawCompare(); });
  $('dx').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  addEventListener('hashchange', route);
  route();
}
