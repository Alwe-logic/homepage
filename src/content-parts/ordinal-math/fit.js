// 狭い画面で枠からはみ出す数式を、折り返せる形に組み直す。
// KaTeX は、読点の後、\text の中、aligned の行の中、分数の中では折り返さないので、はみ出した式だけを直す
const TOKEN = /\\[a-zA-Z]+|\\[^]|[^]/gu;
const CJK = /[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/;
// 行の初めに置かない文字と、行の終わりに置かない文字
const NO_START = /[、。，．）」』】〕・ー々ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ]/, NO_END = /[（「『【〔]/;
const GAP = /^(?:\\q?quad|\\allowbreak|\\[ ,;:]|\s)$/;

const tokens = (tex) => tex.match(TOKEN) || [];
// 括弧 {} と \begin…\end の外にある字句だけを、top を真にして渡す
const walk = (tex, f) => {
  let depth = 0, env = 0;
  for (const t of tokens(tex)) {
    if (t === '\\end') env--;
    if (t === '}') depth--;
    f(t, depth === 0 && env === 0);
    if (t === '{') depth++;
    if (t === '\\begin') env++;
  }
};
const splitTop = (tex, sep) => {
  const out = [''];
  walk(tex, (t, top) => { if (top && sep(t)) out.push(''); else out[out.length - 1] += t; });
  return out;
};
// tex の i 文字目の { に対応する } の次の位置
const groupEnd = (tex, i) => {
  let depth = 0;
  for (const t of tokens(tex.slice(i))) { i += t.length; if (t === '{') depth++; if (t === '}' && --depth === 0) return i; }
  return -1;
};

// 日本語か、二つ以上の英単語を含む \text を、折り返してよい所で区切る
const splitText = (s) => {
  const parts = [''];
  const cs = [...s];
  cs.forEach((c, i) => {
    const p = cs[i - 1];
    if (p && (p === ' ' || CJK.test(p) || CJK.test(c)) && c !== ' ' && !NO_START.test(c) && !NO_END.test(p)) parts.push('');
    parts[parts.length - 1] += c;
  });
  return parts.map((x) => `\\text{${x}}`).join('\\allowbreak ');
};
export const breakText = (tex) => {
  let out = '', depth = 0, i = 0;
  while (i < tex.length) {
    const t = tokens(tex.slice(i, i + 40))[0];
    if (t === '\\text' && depth === 0 && tex[i + 5] === '{' && !/[_^]\s*$/.test(out)) {
      const end = groupEnd(tex, i + 5), s = tex.slice(i + 6, end - 1);
      if (end > 0) { out += (CJK.test(s) || / [a-z]/.test(s)) && !/[\\{}$]/.test(s) ? splitText(s) : tex.slice(i, end); i = end; continue; }
    }
    if (t === '{') depth++; if (t === '}') depth--;
    out += t; i += t.length;
  }
  return out;
};
const breakCommas = (tex) => {
  let out = '', comma = false;
  walk(tex, (t, top) => {
    if (comma && !GAP.test(t)) { out += '\\allowbreak '; comma = false; }
    out += t;
    if (top && t === ',') comma = true;
  });
  return out;
};
// 長い式を、中ほどの論理記号の前で二つに分ける
const halve = (tex) => {
  let i = 0, at = 0;
  walk(tex, (t, top) => { if (top && /^\\(?:land|lor|to|leftrightarrow)$/.test(t) && Math.abs(i - tex.length / 2) < Math.abs(at - tex.length / 2)) at = i; i += t.length; });
  return at ? [tex.slice(0, at), `{}${tex.slice(at)}`] : [tex];
};
// 横に並べた仮定を縦に積む
const stackFraction = (tex) => {
  const at = tex.indexOf('\\dfrac{');
  if (at < 0) return tex;
  const a = groupEnd(tex, at + 6), b = groupEnd(tex, a);
  if (a < 0 || b < 0 || tex[a] !== '{') return tex;
  const stack = (s) => {
    let xs = splitTop(s, (t) => /^\\q?quad$/.test(t)).map((x) => x.replace(/^\s*\\allowbreak(?![a-zA-Z])\s*/, '').trim()).filter(Boolean);
    if (xs.length === 1 && s.length > 60) xs = halve(s);
    return xs.length > 1 ? `\\begin{gathered}${xs.join('\\\\')}\\end{gathered}` : s;
  };
  return `${tex.slice(0, at)}\\dfrac{${stack(tex.slice(at + 7, a - 1))}}{${stack(tex.slice(a + 1, b - 1))}}\\allowbreak ${stackFraction(tex.slice(b))}`;
};
// 組み直した式を、行ごとの [TeX, 続きの行かどうか] で返す
export const lines = (tex, commas) => {
  const m = tex.match(/^\s*\\begin\{aligned\}([^]*)\\end\{aligned\}\s*$/);
  const rows = m ? splitTop(m[1], (t) => t === '\\\\') : [tex];
  const inner = m && !/^\s*&/.test(rows[0]) && splitTop(rows[0], (t) => t === '&').length > 1;
  return rows.map((r) => {
    const cont = /^\s*&?\s*\\q?quad/.test(r) || (inner && /^\s*&/.test(r));
    const s = splitTop(r, (t) => t === '&').join('').replace(/\\(?:left|right)(?=[()[\]])/g, '').replace(/^(?:\s|\\q?quad(?![a-zA-Z])|\\allowbreak(?![a-zA-Z]))+/, '');
    const t = breakText(stackFraction(s));
    return [commas ? breakCommas(t) : t, cont];
  }).filter(([s]) => s);
};

const originals = new WeakMap(); // 組み直した式から、元の式へ
const BOX = 'dd,dt,li,td,th,h2,h4,p,.val,.nm,.nt';
const over = (e, limit) => [...e.querySelectorAll('.base')].some((b) => b.getBoundingClientRect().right > limit + 1);
export function fit(scope, katex) {
  for (const e of scope.querySelectorAll('.math-fit')) if (originals.has(e)) e.replaceWith(originals.get(e));
  const limits = new Map(), wide = [];
  for (const k of scope.querySelectorAll('.katex')) {
    const box = k.closest(BOX);
    if (!box || !scope.contains(box) || !k.getClientRects().length) continue;
    if (!limits.has(box)) limits.set(box, box.getBoundingClientRect().right - parseFloat(getComputedStyle(box).paddingRight));
    if (over(k, limits.get(box))) wide.push(k);
  }
  for (const k of wide) {
    const tex = k.querySelector('annotation')?.textContent, limit = limits.get(k.closest(BOX));
    if (!tex) continue;
    const e = document.createElement('span');
    e.className = 'math-fit';
    originals.set(e, k); k.replaceWith(e);
    try {
      // 読点の後では、ほかの所で折り返しても収まらない行だけを折り返す
      const plain = lines(tex), more = lines(tex, true);
      plain.forEach(([s, cont], i) => {
        const r = document.createElement('span');
        if (plain.length > 1) r.className = cont ? 'row cont' : 'row';
        e.append(r); katex.render(s, r);
        if (over(r, limit)) katex.render(more[i][0], r);
      });
    } catch { e.replaceWith(k); continue; } // 組み直せない式は、元のまま横に送って読む
    // 絞り込みは式の元の TeX を探すので、区切りを足す前のものに戻す
    e.querySelectorAll('annotation').forEach((a, i) => { a.textContent = i ? '' : tex; });
  }
}
// 画面の幅が変わったときと、数式の書体が届いたときに、もう一度合わせる
export function onLayoutChange(f) {
  let w = innerWidth, timer;
  const later = () => { clearTimeout(timer); timer = setTimeout(f, 100); };
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; later(); } });
  document.fonts?.addEventListener('loadingdone', later);
}
