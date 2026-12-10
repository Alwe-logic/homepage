// サイト用の業績データ。中身は works.js にあり、ここでは数式を KaTeX にし、リンクや表示を整えるだけ。
import katex from 'katex';
import { works, newestFirst, arxivBibtex } from './works.js';

export { newestFirst };

const base = import.meta.env.BASE_URL;
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** $...$ の部分を KaTeX にした HTML を返す。 */
export const renderTitle = (source) => source
  .split(/(\$[^$]+\$)/)
  .map((part) => (part.startsWith('$') && part.endsWith('$') && part.length > 1
    ? katex.renderToString(part.slice(1, -1), { throwOnError: false })
    : escapeHtml(part)))
  .join('');

const siteUrl = (url) => (url && url.startsWith('/') ? `${base}${url.replace(/^\//, '')}` : url);

/** 新しい順に並べて、年ごとにまとめる。 */
export const byYear = (items) => {
  const groups = [];
  for (const item of newestFirst(items)) {
    const year = item.date ? item.date.slice(0, 4) : '—';
    const last = groups.at(-1);
    if (last && last.year === year) last.items.push(item);
    else groups.push({ year, items: [item] });
  }
  return groups;
};

/** '2026-06-30' → '06.30'。期間の表示（day）があればそちらを使う。 */
export const monthDay = (item) => item.day ?? (item.date ? item.date.slice(5).replace('-', '.') : '');

const site = (lang) => {
  const w = works[lang];
  const inPrep = lang === 'en' ? 'In preparation' : '準備中';
  const invited = lang === 'en' ? ' (Invited Talk)' : '（招待講演）';
  const preprint = (item) => ({
    ...item,
    titleHtml: renderTitle(item.title),
    meta: item.arxiv ? [item.authorship, item.date?.slice(0, 4), 'math.LO'].filter(Boolean).join(' · ') : inPrep,
    url: item.arxiv ? `https://arxiv.org/abs/${item.arxiv}` : undefined,
    linkLabel: item.arxiv ? `arXiv:${item.arxiv}` : undefined,
    bibtex: item.arxiv ? arxivBibtex(item) : undefined,
  });
  return {
    preprints: w.preprints.map(preprint),
    papers: w.papers.map(preprint),
    software: w.software,
    talks: w.talks.map((talk) => ({
      ...talk,
      titleHtml: renderTitle(talk.title) + (talk.invited ? invited : ''),
      url: siteUrl(talk.url),
    })),
  };
};

const pi12 = katex.renderToString('\\Pi^1_2', { throwOnError: false });

export const research = {
  ja: {
    lead: `形式体系を証明論の観点から研究しています。とくに ${pi12}-logic、反映原理、順序数解析に関心があります。`,
    intro: '形式的な証明そのものや、理論の強さを順序数などの不変量で理解する順序数解析に興味があります。いまは反映原理の諸変種と、dilator・ptykes などの高次の証明論的不変量との関係を考えています。',
    ...site('ja'),
  },
  en: {
    lead: `I study formal systems from the viewpoint of proof theory, with a particular interest in ${pi12}-logic, reflection principles and ordinal analysis.`,
    intro: 'I am interested in formal proofs themselves and in ordinal analysis, which measures the strength of theories by invariants such as ordinals. I am currently studying how variants of reflection principles relate to higher proof-theoretic invariants such as dilators and ptykes.',
    ...site('en'),
  },
};
