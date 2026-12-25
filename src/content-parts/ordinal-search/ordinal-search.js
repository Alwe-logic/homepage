// 証明論的順序数の検索のページ。結果、順序数、文献の三つの画面を切り替える。katex、データ、一覧のページの URL を渡して呼ぶ
import { SEP, hit, norm, words } from './norm.js';
import { fit, onLayoutChange } from '../ordinal-math/fit.js';

const KIND = { exact: '等号', lower: '下界だけ', upper: '上界だけ', bounds: '上界と下界', conjecture: '予想' };
const GROUND = { theorem: '文献の定理', derived: '文献の結果からの導出', survey: '概説の記述か、証明の概略', stated: '値の記載だけ', conjecture: '予想', unsorted: '未整理' };
const BASIS = { proof: '証明がある', sketch: '証明の概略', cited: '引用', derived: '他の結果から導出', stated: '記載だけ' };
const STATUS = { journal: '雑誌', chapter: '論文集・会議録', book: '書籍', thesis: '学位論文', preprint: 'プレプリント', other: '講究録、要旨など' };
const SCALE = { same: '整列性（WO）', agrees: '別の尺度、WO と一致', judged: '別の尺度、WO と一致すると判断', unknown: 'WO との一致は未確認' };
const BANDS = ['ε₀ 未満', 'ε₀ 以上 φ_ω(0) 未満', 'φ_ω(0) 以上 Γ₀ 未満', 'Γ₀ 以上、小 Veblen 順序数未満', '小 Veblen 順序数以上 BH 未満', 'BH 以上 ψ(Ω_ω) 未満', 'ψ(Ω_ω) 以上 ψ(ε_{I+1}) 未満', 'ψ(ε_{I+1}) 以上'];
const VIEWS = ['results', 'ordinals', 'literature'];

export function initOrdinalSearch(katex, data, listUrl) {
  const root = document.querySelector('.ordinal-search');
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
  const button = (cls, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; b.addEventListener('click', fn); return b; };
  const link = (href, ...kids) => { const a = el('a', '', ...kids); if (/^(https?:|[#/])/.test(href)) a.href = href; return a; };
  const dl = (rows) => { const d = el('dl'); for (const [a, b] of rows) if (b != null && b !== '') d.append(el('dt', '', a), el('dd', '', b)); return d; };
  const by = (xs) => Object.fromEntries(xs.map((x) => [x.id, x]));
  const R = by(data.results), O = by(data.ordinals), F = by(data.references);
  const ordLink = (id, tex) => { const a = link(`#o-${id}`, tx(tex)); a.className = 'val'; return a; };
  const source = (id, loc) => el('span', '', F[id].url ? link(F[id].url, F[id].label) : F[id].label, loc ? ` ${loc}` : '');

  // 結果の詳しい画面
  const dialog = $('dlg');
  const bound = (b) => (b ? el('span', '', BASIS[b.status], b.source || b.locator ? '　' : '', b.source ? source(b.source, b.locator) : b.locator) : '');
  // 上界だけ、下界だけの結果には、もう一方の根拠はない
  const missing = (r, key) => r.kind === (key === 'upper' ? 'lower' : 'upper') || r.kind === 'conjecture';
  const theory = (r) => { const a = link(`#${r.id}`, tx(r.name)); a.className = 'th'; return a; };
  // 導出のもとの結果を、根拠が書かれているところまでたどる
  const side = (r, key) => {
    const b = r[key];
    if (!b) return missing(r, key) ? '' : '未整理';
    if (!b.via) return bound(b);
    return el('div', '', bound(b), el('ul', 'via', ...b.via.map((id) => el('li', '', theory(R[id]), scale(R[id]), el('div', '', side(R[id], key))))));
  };
  const usedBy = (id) => {
    const xs = data.results.filter((r) => ['upper', 'lower'].some((k) => r[k]?.via?.includes(id)));
    return xs.length ? el('ul', '', ...xs.map((r) => el('li', '', theory(r), scale(r)))) : '';
  };
  const showResult = (id) => {
    const r = R[id], src = el('ul');
    for (const k of r.sources) src.append(el('li', '', source(k), el('span', 'm', STATUS[F[k].status] || '')));
    const h = el('h2', '', tx(r.name)); h.id = 'dt';
    $('db').replaceChildren(h, dl([
      ['順序数', ordLink(r.ordinal, r.value)], ['結果の種類', KIND[r.kind]], ['根拠', GROUND[r.ground]], ['上界の根拠', side(r, 'upper')], ['下界の根拠', side(r, 'lower')], ['導いた結果', usedBy(id)],
      ['尺度', r.measure ? tx(r.measure) : ''], ['WO との関係', r.woReason ? tx(r.woReason) : ''], ['分野', r.field], ['出典', src], ['注', r.note ? tx(r.note) : ''],
    ]), el('p', 'more', link(`${listUrl}#${id}`, '公理と定義')));
    if (!dialog.open) dialog.showModal();
    fit($('db'), katex);
    dialog.scrollTop = 0;
  };

  // 結果
  // alt は、文献での書き方
  const theoryNames = (r) => [...r.name.split(/、(?=\$)/).map((t) => norm(t.replace(/\[[^\]$]*\]\s*$/, ''))), ...(r.alt || []).map(norm)];
  const ordinalText = (o) => {
    const xs = [o.tex, ...(o.names || []), ...(o.aliases || [])].map(norm);
    return [...xs, xs[0].replace(/(psi|theta)omega1/g, '$1')]; // ψ_{Ω₁} は、添字を書かなくても見つかるようにする
  };
  // 名前が同じ理論は、注の初めに書いた尺度で区別する
  const plainName = (r) => r.name.replace(/\s*\[[^\]$]*\]\s*$/, ''), count = {};
  for (const r of data.results) count[plainName(r)] = (count[plainName(r)] || 0) + 1;
  const scale = (r) => (count[plainName(r)] > 1 && r.note ? el('span', 'ti', tx(r.note.split('。')[0])) : null);
  const row = (r, short) => {
    const a = link(`#${r.id}`, tx(r.name)); a.className = 'th';
    return el('tr', '', el('td', '', a, scale(r)), ...(short ? [] : [el('td', 'v', ordLink(r.ordinal, r.value)), el('td', 'k', KIND[r.kind])]), el('td', 's', r.sources.map((k) => F[k].label).join('、')));
  };
  const some = (xs, f) => [...new Set(xs.map(f))].map((x) => [x, x]);
  const FILTERS = [
    ['field', '分野', some(data.results, (r) => r.field), (r, v) => r.field === v],
    ['class', '区分', some(data.ordinals, (o) => o.class), (r, v) => O[r.ordinal].class === v],
    ['band', '順序数の範囲', [...BANDS.map((t, i) => [String(i), t]), ['x', '範囲が定まらない']], (r, v) => String(O[r.ordinal].band ?? 'x') === v],
    ['kind', '結果の種類', Object.entries(KIND), (r, v) => r.kind === v],
    ['ground', '根拠', Object.entries(GROUND), (r, v) => r.ground === v],
    ...[['upper', '上界の根拠'], ['lower', '下界の根拠']].map(([k, t]) => [k, t, [...Object.entries(BASIS), ['x', '未整理']], (r, v) => (r[k] ? r[k].status === v : v === 'x' && !missing(r, k))]),
    ['wo', '尺度', Object.entries(SCALE), (r, v) => r.wo === v],
    ['status', '公刊状況', Object.entries(STATUS), (r, v) => r.sources.some((k) => F[k].status === v)],
  ];
  const chosen = {};
  let resultRows;
  const setupResults = () => {
    for (const [key, name, options] of FILTERS) {
      const s = el('select'); s.id = `f-${key}`; s.append(new Option('全て', ''), ...options.map(([v, t]) => new Option(t, v)));
      s.addEventListener('change', () => { chosen[key] = s.value; drawResults(); });
      const l = el('label', '', name); l.htmlFor = s.id; $('fs').append(el('div', '', l, s));
    }
    const years = data.references.map((r) => r.year).filter(Boolean);
    const year = (key, label, hint) => {
      const i = el('input'); i.type = 'number'; i.inputMode = 'numeric'; i.placeholder = hint; i.setAttribute('aria-label', label);
      i.addEventListener('input', () => { chosen[key] = i.value; drawResults(); }); return i;
    };
    $('fs').append(
      el('div', '', el('span', 'lb', '出典の公刊年'), el('span', 'yr', year('from', '公刊年の始め', Math.min(...years)), '〜', year('to', '公刊年の終わり', Math.max(...years)))),
      el('div', 'rs', button('', () => { for (const k of Object.keys(chosen)) delete chosen[k]; for (const e of $('fs').querySelectorAll('select,input')) e.value = ''; drawResults(); }, '条件を外す')),
    );
    resultRows = data.results.map((r) => {
      const exact = [...theoryNames(r), ...ordinalText(O[r.ordinal])], main = [...exact, norm(r.name)].join(SEP);
      return { r, exact, main, row: row(r), text: [main, norm(r.field), norm(r.note || ''), ...r.sources.map((k) => norm([F[k].label, F[k].author, F[k].title].join(' ')))].join(SEP) };
    });
  };
  const drawResults = () => {
    if (!resultRows) setupResults();
    const ws = words($('rq').value), q = ws.join(''), from = +chosen.from || 0, to = +chosen.to || 9999;
    const xs = resultRows.filter(({ r, text }) => hit(text, ws) && FILTERS.every(([k, , , f]) => !chosen[k] || f(r, chosen[k]))
      && (!(chosen.from || chosen.to) || r.sources.some((k) => F[k].year >= from && F[k].year <= to)));
    // 名前か値がちょうど一致するもの、名前か値に含むもの、注や文献だけに含むものの順に並べる
    const rank = (x) => (x.exact.includes(q) ? 0 : hit(x.main, ws) ? 1 : 2);
    if (q) xs.sort((a, b) => rank(a) - rank(b));
    $('rt').tBodies[0].replaceChildren(...xs.map((x) => x.row));
    $('rn').textContent = `${xs.length} 件`;
    const n = Object.values(chosen).filter(Boolean).length;
    $('fn').textContent = n ? `　${n} 件の条件` : '';
  };

  // 順序数
  const having = Object.groupBy ? Object.groupBy(data.results, (r) => r.ordinal) : data.results.reduce((m, r) => ((m[r.ordinal] ??= []).push(r), m), {});
  const others = (o) => [...(o.names || []), ...(o.aliases || []).filter((x) => x !== o.tex)];
  const list = (xs) => { const s = el('span'); xs.forEach((x, i) => s.append(i ? '、' : '', tx(x))); return s; };
  let ordinalRows;
  const drawOrdinals = () => {
    ordinalRows ??= data.ordinals.map((o) => ({ o, text: ordinalText(o).join(SEP), row: el('tr', '', el('td', '', ordLink(o.id, o.tex)), el('td', 's', list(others(o))), el('td', 'k', `${having[o.id].length} 件`)) }));
    const ws = words($('oq').value), xs = ordinalRows.filter((x) => hit(x.text, ws));
    $('on').textContent = `${xs.length} 個`;
    $('ot').replaceChildren(...[...new Set(xs.map((x) => x.o.class))].map((c) => {
      const h = el('th', '', c); h.colSpan = 3; h.scope = 'rowgroup';
      return el('tbody', '', el('tr', 'g', h), ...xs.filter((x) => x.o.class === c).map((x) => x.row));
    }));
  };
  // 前後を比べる年。公開稿や学位論文が先に出ているものは、「著者 年」の年が公刊年より早い
  const yearOf = (r) => Math.min(...[r.year, r.label.match(/\b\d{4}/)?.[0]].filter(Boolean).map(Number));
  const paragraphs = (s) => s.split('\n').filter(Boolean).map((t) => el('p', '', tx(t)));
  const about = (title, items) => { const d = el('details', 'about', el('summary', '', title)); d.append(...items); return d; };
  const oldest = (id) => {
    const xs = [...new Set(having[id].flatMap((r) => r.sources))].map((k) => F[k]).filter((r) => Number.isFinite(yearOf(r))), y = Math.min(...xs.map(yearOf));
    const s = el('span'); xs.filter((r) => yearOf(r) === y).forEach((r, i) => s.append(i ? '、' : '', link(`#l-${r.id}`, r.label))); return xs.length ? s : '';
  };
  const ordinalRow = (r) => {
    const tr = row(r, true);
    tr.lastChild.before(el('td', 'k', r.field), el('td', 'k', { same: 'WO', agrees: 'WO と一致', judged: 'WO と一致すると判断', unknown: 'WO との一致は未確認' }[r.wo]));
    return tr;
  };
  const drawOrdinal = (id) => {
    const o = O[id], parts = [['exact', 'この順序数を持つ理論'], ['lower', '下界として持つ理論'], ['upper', '上界として持つ理論'], ['bounds', '上界と下界に現れる理論'], ['conjecture', '予想']];
    const comb = data.comb.filter(([r]) => R[r].ordinal === id), terms = el('dl', 'terms');
    for (const k of o.symbols || []) { const [t, d] = data.symbols[k]; terms.append(el('dt', '', tx(t)), el('dd', '', ...paragraphs(d))); }
    $('op').replaceChildren(
      el('p', 'back', link('#ordinals', '順序数の一覧')), el('h2', 'big', tx(o.tex)),
      dl([['名前', (o.names || []).join('、')], ['別の表し方', (o.aliases || []).some((x) => x !== o.tex) ? list(o.aliases.filter((x) => x !== o.tex)) : ''], ['基本列の例', o.seq ? tx(o.seq) : ''], ['区分', o.class], ['出典で最も古い文献', oldest(id)]]),
      ...(o.seq ? [el('p', 'm', '基本列と、ϑ を使った表し方は、記号の定義から求めたものです。')] : []),
      ...(o.symbols ? [about('記号の定義', [terms])] : []),
      ...(o.rules ? [about('大小の比べ方', o.rules.flatMap((k) => paragraphs(data.rules[k])))] : []),
      ...(comb.length ? [el('h3', '', '関係する組合せ論の定理'), el('ul', 'comb', ...comb.map(([r, t]) => el('li', '', link(`#${r}`, tx(t)))))] : []),
      ...parts.flatMap(([k, t]) => {
        const xs = having[id].filter((r) => r.kind === k);
        return xs.length ? [el('h3', '', `${t}　${xs.length} 件`), el('div', 'scroll', el('table', 'ro', el('thead', '', el('tr', '', ...['理論', '分野', '尺度', '出典'].map((h) => { const e = el('th', '', h); e.scope = 'col'; return e; }))), el('tbody', '', ...xs.map(ordinalRow))))] : [];
      }),
      ...[['upper', '上界の証明'], ['lower', '下界の証明']].flatMap(([k, t]) => {
        const xs = having[id].filter((r) => r[k]?.source && ['proof', 'sketch'].includes(r[k].status));
        return xs.length ? [el('h3', '', `${t}　${xs.length} 件`), el('ul', 'comb', ...xs.map((r) => el('li', '', link(`#${r.id}`, tx(r.name)), '　', bound(r[k]))))] : [];
      }),
    );
  };

  // 文献
  // 同じ結果の出典になっている文献を、年の前後に分ける
  const related = (r) => {
    const xs = [...new Set((r.results || []).flatMap((id) => R[id].sources))].map((k) => F[k]).filter((x) => x.id !== r.id && Number.isFinite(yearOf(x))).sort((a, b) => yearOf(a) - yearOf(b)), y = yearOf(r);
    const names = (ys) => { const s = el('span'); ys.forEach((x, i) => s.append(i ? '、' : '', link(`#l-${x.id}`, x.label))); return ys.length ? s : ''; };
    return [['同じ結果の出典、前の年', names(xs.filter((x) => yearOf(x) < y))], ['同じ結果の出典、同じ年', names(xs.filter((x) => yearOf(x) === y))], ['同じ結果の出典、後の年', names(xs.filter((x) => yearOf(x) > y))]];
  };
  const referenceBody = (r) => {
    const used = el('ul'), defs = el('ul');
    for (const id of r.results || []) used.append(el('li', '', link(`#${id}`, tx(R[id].name)), el('span', '', tx(R[id].value)), el('span', 'm', R[id].kind === 'exact' ? '' : KIND[R[id].kind])));
    for (const id of r.definitions || []) defs.append(el('li', '', link(`${listUrl}#def-${id}`, tx(data.definitions[id]))));
    const fixes = el('ul'); for (const [t, d] of r.fixes || []) fixes.append(el('li', '', tx(t), ' ', link(`${listUrl}#def-${d}`, '注のある理論')));
    const copy = button('copy', async () => { try { await navigator.clipboard.writeText(r.bib); copy.textContent = 'コピーしました'; } catch { copy.replaceWith(el('pre', '', r.bib)); } }, 'BibTeX をコピー');
    return dl([['掲載', [r.container, r.year].filter(Boolean).join('、')], ['DOI', r.doi ? link(`https://doi.org/${r.doi}`, r.doi) : ''], ['リンク先', r.url ? link(r.url, r.linked ? '公開稿' : new URL(r.url).hostname) : ''],
      ['出典にしている結果', used.children.length ? used : ''], ['定義や注で引く理論', defs.children.length ? defs : ''], ...related(r), ['訂正、書き方のずれ', fixes.children.length ? fixes : ''], ['', copy]]);
  };
  let references, status = '';
  const drawLiterature = () => {
    if (!references) {
      references = data.references.map((r) => {
        const n = (r.results || []).length, d = el('details');
        d.append(el('summary', '', el('span', '', el('b', '', r.label), el('span', 'ti', `${r.author}、`, tx(r.title))), el('span', 'k', STATUS[r.status] || ''), el('span', 'c', n ? `${n} 件の結果` : '')));
        d.addEventListener('toggle', () => { if (d.open && d.children.length === 1) { d.append(referenceBody(r)); fit(d, katex); } });
        return { r, d, item: el('li', '', d), text: [norm([r.label, r.author, r.title, r.container].join(' ')), ...(r.results || []).map((id) => norm(R[id].name))].join(SEP) };
      });
      $('lit').append(...references.map((x) => x.item));
    }
    const ws = words($('lq').value); let n = 0;
    for (const x of references) { const ok = (!status || x.r.status === status) && hit(x.text, ws); x.item.hidden = !ok; n += ok; }
    $('ln').textContent = `${n} 点`;
    $('lf').replaceChildren(...[['', '全て'], ...Object.entries(STATUS)].map(([k, t]) => {
      const b = button('', () => { status = k; drawLiterature(); }, `${t} ${k ? references.filter((x) => x.r.status === k).length : references.length}`);
      b.setAttribute('aria-pressed', status === k); return b;
    }));
  };

  // 番地: #results、#ordinals、#literature、#o-<順序数>、#l-<文献>、#r-<結果>（一覧のページと同じ番号）
  let view = '', behind = 'results';
  const route = () => {
    let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { /* 読めない番地は初めの画面にする */ }
    const result = Object.hasOwn(R, h), ordinal = h.startsWith('o-') && Object.hasOwn(O, h.slice(2)), literature = h.startsWith('l-') && Object.hasOwn(F, h.slice(2));
    if (result && view) { showResult(h); return; }
    if (dialog.open) dialog.close();
    view = ordinal ? 'ordinals' : literature ? 'literature' : VIEWS.includes(h) ? h : 'results';
    if (!result) behind = VIEWS.includes(h) || ordinal || literature ? h : 'results';
    if (view === 'results') drawResults();
    if (literature) { $('lq').value = ''; status = ''; }
    if (view === 'literature') drawLiterature();
    if (view === 'ordinals') { if (ordinal) drawOrdinal(h.slice(2)); else drawOrdinals(); $('ol').hidden = ordinal; $('op').hidden = !ordinal; }
    for (const v of VIEWS) $(`v-${v}`).hidden = v !== view;
    for (const a of root.querySelectorAll('.tabs a')) { if (a.hash === `#${view}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
    fit(root, katex);
    if (ordinal) root.scrollIntoView({ behavior: 'instant' });
    if (literature) { const x = references.find((y) => y.r.id === h.slice(2)); x.d.open = true; x.item.scrollIntoView({ behavior: 'instant' }); }
    if (result) showResult(h);
  };
  $('rq').addEventListener('input', drawResults);
  $('oq').addEventListener('input', drawOrdinals);
  $('lq').addEventListener('input', drawLiterature);
  $('dx').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (Object.hasOwn(R, location.hash.slice(1))) history.replaceState(null, '', `#${behind}`); });
  addEventListener('hashchange', route);
  onLayoutChange(() => fit(root, katex));
  route();
}
