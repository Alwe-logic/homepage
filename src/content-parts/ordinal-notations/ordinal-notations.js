// 順序数の記法と尺度のページ。katex、データ、一覧のページの URL を渡して呼ぶ
import { ui } from '../ordinal-en/ui.js';
const WO = { same: '', agrees: ui('WO と一致'), judged: ui('WO と一致すると判断'), unknown: ui('WO との一致は未確認') };
const VIEWS = ['notations', 'correspondence', 'scales'];

export function initOrdinalNotations(katex, data, listUrl) {
  const root = document.querySelector('.ordinal-notations');
  if (!root) return;
  const $ = (id) => root.querySelector(`#${id}`);
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const k of kids) if (k != null) e.append(k); return e; };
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
  const link = (href, ...kids) => { const a = el('a', '', ...kids); a.href = href; return a; };
  const dl = (rows) => { const d = el('dl'); for (const [a, b] of rows) if (b != null && b !== '') d.append(el('dt', '', a), el('dd', '', b)); return d; };
  const joined = (xs) => { const s = el('span', 'many'); xs.forEach((x) => s.append(x)); return s; };
  const paragraphs = (s) => s.split('\n').filter((t) => t.trim()).map((t) => el('p', '', tx(t.trim())));
  const fold = (title, ...items) => el('details', 'about', el('summary', '', title), ...items);
  const ordinal = (id) => { const a = link(`${listUrl}search/#o-${id}`, tx(data.ordinals[id])); a.className = 'val'; return a; };

  // 記法
  for (const n of data.notations) {
    const terms = el('dl', 'terms');
    for (const k of n.terms) { const [t, d] = data.terms[k]; terms.append(el('dt', '', tx(t)), el('dd', '', ...paragraphs(d))); }
    const uses = n.source ? [] : data.used[n.terms[0]] || [];
    const card = el('article', 'card', el('h3', '', el('span', '', tx(n.tex)), n.source ? el('span', 'm', n.source) : null),
      dl([[ui('始めに含む'), n.start && tx(n.start)], [ui('操作'), n.close && tx(n.close)], [ui('値'), n.value && tx(n.value)], [ui('引数の範囲'), n.domain && tx(n.domain)]]),
      fold(ui('定義'), terms), uses.length ? fold(ui('この記号を使う順序数　{1} 個', uses.length), joined(uses.map(ordinal))) : null);
    if (!n.value) card.querySelector('details').open = true; // 表がないものは、定義の文を出しておく
    card.id = `n-${n.id}`; $('nl').append(card);
  }

  // 対応
  const pairs = (xs) => { const d = dl(xs.map(([a, b]) => [tx(a), tx(b)])); d.className = 'pairs'; return d; };
  $('rel').append(pairs(data.relations)); $('dif').append(pairs(data.different));
  $('plus').append(tx('$\\vartheta^{+}$')); $('vth').append(tx('$\\vartheta$'));
  const heads = $('ct').tHead.rows[0].cells; heads[1].append(tx('$\\vartheta$')); heads[2].append(tx('$\\vartheta^{+}$'));
  $('ct').tBodies[0].append(...data.table.map((x) => el('tr', '', el('td', '', ordinal(x.id), x.names ? el('span', 'ti', x.names.join(ui('、'))) : null), el('td', '', tx(x.theta)), el('td', '', x.plus ? tx(x.plus) : ''))));

  // 尺度
  for (const s of data.scales) {
    const groups = s.groups.map((g) => el('div', 'item', el('p', '', el('b', '', WO[g.wo]), ui('　'), tx(g.reason.replace(ui.reason, ''))), joined(g.results.map((id) => link(`${listUrl}search/#${id}`, tx(data.names[id]))))));
    const card = el('article', 'card', el('h3', '', el('span', '', tx(s.name)), el('span', 'm', ui('{1} 件', s.count))), s.formula ? el('p', 'fm', tx(s.formula)) : null, ...paragraphs(s.text), groups.length ? fold(ui('WO との関係と、その根拠'), ...groups) : null);
    card.id = `s-${s.id}`; $('sl').append(card);
  }

  // 番地: #notations、#correspondence、#scales、#n-<記法>、#s-<尺度>
  const route = () => {
    const h = location.hash.slice(1), item = /^[ns]-[a-z0-9]+$/.test(h) ? $(h) : null;
    const view = item ? (h[0] === 'n' ? 'notations' : 'scales') : VIEWS.includes(h) ? h : VIEWS[0];
    for (const v of VIEWS) $(`v-${v}`).hidden = v !== view;
    for (const a of root.querySelectorAll('.tabs a')) { if (a.hash === `#${view}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
    item?.scrollIntoView({ behavior: 'instant' });
  };
  addEventListener('hashchange', route);
  route();
}
