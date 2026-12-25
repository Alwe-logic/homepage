import fs from 'node:fs';
// 日本語のページの部品（HTML、データの文字列）を、対訳表 dictionary.json で英語にする。
// 文ごとに引くので、日本語版を直すと、直した文だけが対訳表に足りなくなる。
// 式とリンクは {1}、{2} の形にして引く。式、値、リンク先は日本語版のものがそのまま入る。
const JA = /[\u3005\u3040-\u30ff\u3400-\u9fff]/;
export const hasJa = (s) => JA.test(s);
const BLOCK = /(<\/?(?:div|p|li|ul|ol|dl|dt|dd|h1|h2|h3|h4|section|article|br|table|thead|tbody|tr|td|th|details|summary|template|nav|noscript|pre|dialog|label|button|output|input|time|svg|path)\b[^>]*>)/;
const TOKEN = /\uE000(\d+)\uE001/g;

// 番号や年だけの表記は、対訳表に入れずに直す
const LOC = { 定理: 'Theorem', 系: 'Corollary', 命題: 'Proposition', 補題: 'Lemma', 定義: 'Definition', 注意: 'Remark', 例: 'Example', 表: 'Table', 図: 'Figure', 問題: 'Problem', 予想: 'Conjecture', 事実: 'Fact', 主張: 'Claim' };
const LOCS = Object.keys(LOC).join('|');
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const pre = (s) => s
  .replace(/(?<=[^\s\u3040-\u9fff])\s他(?=\s\d{4})/g, ' et al.')
  .replace(/(\d{4}[a-z]?)（公開稿）/g, '$1 (preprint)')
  .replace(/(\d{4}年\d{1,2}月\d{1,2}日)の版/g, 'Version of $1').replace(/最終更新 /g, 'Last updated ')
  .replace(/(\d{4})年(\d{1,2})月(\d{1,2})日/g, (_, y, m, d) => `${d} ${MONTH[m - 1]} ${y}`);
// 日本語の文字がない部分の句読点
const marks = (s) => s.replace(/\b(pp?)\.(?=\d)/g, '$1. ').replace(/（/g, ' (').replace(/）/g, ')').replace(/、/g, ', ').replace(/。(?=\S)/g, '. ').replace(/。/g, '.').replace(/：/g, ': ').replace(/／/g, '/');
// 参照箇所と書誌だけの文
function auto(k) {
  const t = k
    .replace(new RegExp(`(${LOCS})\\s?(?=[A-Z0-9{(IVX])`, 'g'), (_, w) => ` ${LOC[w]} `)
    .replace(/第(\d+)章/g, ' Chapter $1 ').replace(/第(\d+)節/g, ' §$1 ')
    .replace(/(?<=\d|\))と(?= )/g, ' and')
    .replace(/（/g, ' (').replace(/）/g, ') ').replace(/、/g, ', ').replace(/。$/, '.').replace(/：/g, ': ')
    .replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ ([),.:])/g, '$1').trim();
  return hasJa(t) ? null : t;
}

export function sentences(text) {
  const out = []; let depth = 0, cur = '';
  for (const c of text) {
    cur += c;
    if ('（「('.includes(c)) depth++; else if ('）」)'.includes(c)) depth--;
    else if (c === '。' && depth <= 0) { out.push(cur); cur = ''; }
  }
  return [...out, cur].map((s) => s.trim()).filter(Boolean);
}

// dictionary は { sentences: {日本語: 英語}, formulas: {日本語を含む TeX: 英語} }
export function createTranslator(dictionary, { katex } = {}) {
  const missing = new Map(), used = new Set();
  const lack = (kind, key, note) => { if (!missing.has(kind + key)) missing.set(kind + key, { kind, key, note }); };
  const tex = (s) => {
    if (!hasJa(s)) return s;
    used.add('f' + s);
    if (dictionary.formulas[s] == null) { lack('formula', s); return s; }
    return dictionary.formulas[s];
  };
  // 式やリンクが token になっている文字列を訳す
  const text = (run, store) => {
    if (!hasJa(run)) return marks(run).replace(/ {2,}/g, ' ');
    const lead = run.match(/^\s*/)[0], tail = run.match(/\s*$/)[0];
    return lead + sentences(run).map((s) => {
      const list = [];
      const slot = (x) => { let i = list.indexOf(x); if (i < 0) i = list.push(x) - 1; return `{${i + 1}}`; };
      const key = s.replace(TOKEN, (t, i) => slot(store[i])).replace(/\d+(?= ?(?:件|項目)|の順序数、|点の書誌|点$)/g, slot);
      // 句点の有無だけが違う文は、同じ訳を使う
      // 終わりに並ぶリンクの数だけが違う文も、同じ訳を使う
      const links = key.match(/^(.*?[^\s{}])\s*((?:\{\d+\}){2,})$/);
      const other = key.endsWith('。') ? key.slice(0, -1) : key + '。', S = dictionary.sentences;
      let en = S[key];
      if (en != null) used.add('s' + key);
      else if (S[other] != null) { used.add('s' + other); en = key.endsWith('。') ? S[other] + '.' : S[other].replace(/\.$/, ''); }
      else if (links && S[links[1]] != null) { used.add('s' + links[1]); en = `${S[links[1]]} ${links[2]}`; }
      else en = hasJa(key) ? auto(key) : marks(key).trim();
      if (en == null) { lack('sentence', key, list); en = key; }
      return en.replace(/\b(pp?)\.(?=\d)/g, '$1. ').replace(/\{(\d+)\}/g, (_, i) => list[i - 1]);
    }).join(' ') + tail;
  };
  // katex で組んだ式を TeX に戻して扱う HTML
  const html = (source) => {
    const store = [], token = (x) => `\uE000${store.push(x) - 1}\uE001`;
    let out = '', at = 0;
    source = source.replace(/<(script|style)\b.*?<\/\1>/gs, token);
    for (;;) {
      const j = source.indexOf('<span class="katex">', at);
      if (j < 0) { out += source.slice(at); break; }
      out += source.slice(at, j);
      const tag = /<span\b|<\/span>/g; tag.lastIndex = j;
      let depth = 0, m;
      do { m = tag.exec(source); depth += m[0] === '</span>' ? -1 : 1; } while (depth);
      at = tag.lastIndex;
      const block = source.slice(j, at), raw = unescape(block.match(/<annotation[^>]*>(.*?)<\/annotation>/s)[1]), en = tex(raw);
      out += token(en === raw ? block : katex.renderToString(en, { throwOnError: false }));
    }
    out = pre(out)
      .replace(/<span class="t">([^<]*)<\/span>/g, (_, s) => token(`<span class="t">${escape(tex(unescape(s)))}</span>`))
      .replace(/(aria-label|placeholder|title|data-label)="([^"]*)"/g, (_, a, s) => `${a}="${text(s, store)}"`);
    const inline = /<(a|b|span|small|i|em|code)\b([^>]*)>((?:(?!<\/?(?:a|b|span|small|i|em|code)\b).)*)<\/\1>/s;
    out = out.split(BLOCK).map((run) => {
      if (run.startsWith('<') && BLOCK.test(run)) return run;
      while (inline.test(run)) run = run.replace(inline, (_, t, attr, inner) => token(`<${t}${attr}>${text(inner, store)}</${t}>`));
      return text(run, store);
    }).join('');
    while (/\uE000/.test(out)) out = out.replace(TOKEN, (_, i) => store[i]);
    return out;
  };
  // $…$ で式を書いたデータの文字列
  const string = (s) => s.split('\n').map(line).join('\n');
  const line = (s) => {
    const store = [];
    let out = text(pre(s).replace(/\$([^$]*)\$/g, (_, x) => `\uE000${store.push(`$${tex(x)}$`) - 1}\uE001`), store);
    while (/\uE000/.test(out)) out = out.replace(TOKEN, (_, i) => store[i]);
    return out;
  };
  // 訳の足りない文があれば、一覧を出して build を止める
  const check = (page) => {
    if (!missing.size) return;
    // 足りない文を全てのページから集めるときは、書き出す場所を ORDINAL_EN_MISSING で渡す（1行に1件の JSON。build は止めない）
    if (process.env.ORDINAL_EN_MISSING) { fs.appendFileSync(process.env.ORDINAL_EN_MISSING, [...missing.values()].map((m) => `${JSON.stringify([page, m.kind, m.key])}\n`).join('')); return; }
    throw new Error(`${page}: 英訳のない文が ${missing.size} 件あります。src/content-parts/ordinal-en/dictionary.json に足してください\n${[...missing.values()].map((m) => `[${m.kind}] ${m.key}`).join('\n')}`);
  };
  // データの中の、日本語を含む文字列を全て訳す。番号、URL、BibTeX はそのままにする
  const data = (x, key) => {
    if (Array.isArray(x)) return x.map((y) => data(y, key));
    if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, data(y, k)]));
    if (typeof x === 'string' && x.includes('\\text{') && !x.includes('$')) return tex(x); // 式だけの欄
    return typeof x === 'string' && key !== 'bib' && (hasJa(x) || /[、。（）：]/.test(x)) ? string(x) : x;
  };
  return { html, string, data, tex, check, missing, used };
}
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unescape = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&');
