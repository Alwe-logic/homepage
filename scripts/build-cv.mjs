// CV（日本語と英語）を src/data のデータから作る。
//   pnpm cv          … cv/build/ に .tex を書いて LuaLaTeX でビルドし、public/cv/ に PDF を置く
// LuaLaTeX がないときは何もせずに終わる（CI では CV_REQUIRED=1 で失敗させる）。
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { works, newestFirst } from '../src/data/works.js';
import { profile, emails, cv } from '../src/data/profile.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = join(root, 'cv', 'build');
const outDir = join(root, 'public', 'cv');
const siteUrl = 'https://alwe-logic.github.io/homepage';

// ---------- TeX の書き出し ----------
const escapeText = (s) => s
  .replace(/\\/g, '\\textbackslash{}')
  .replace(/([{}&%#_])/g, '\\$1')
  .replace(/\^/g, '\\textasciicircum{}')
  .replace(/~/g, '\\textasciitilde{}')
  .replace(/–/g, '--');
/** $...$ はそのまま、それ以外はエスケープする。 */
const tex = (s) => s.split(/(\$[^$]+\$)/).map((p) => (p.startsWith('$') && p.endsWith('$') && p.length > 1 ? p : escapeText(p))).join('');
const url = (u) => u.replace(/([%#])/g, '\\$1');
const dateLabel = (item) => {
  const [y, m, d] = item.date.split('-');
  return item.day ? `${y}.${item.day.replace('–', '--')}` : `${y}.${m}.${d}`;
};

const now = new Date(Date.now() + 9 * 3600 * 1000); // 日本時間
const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const t = {
  ja: {
    preamble: String.raw`\documentclass[11pt]{article}
\usepackage{mathpazo}
\usepackage[no-math]{fontspec}
\usepackage{luatexja-fontspec}
\setmainfont{TeX Gyre Pagella}
\setmainjfont{HaranoAjiMincho-Regular.otf}[BoldFont=HaranoAjiGothic-Medium.otf]
\setsansjfont{HaranoAjiGothic-Regular.otf}
\ltjsetparameter{jacharrange={-2,-3}}
\input{../cv-style}
\renewcommand{\cvsectionfont}{\bfseries\sffamily}`,
    footerLeft: `${profile.ja.name}　業績一覧`,
    footerRight: `${now.getUTCFullYear()}年${now.getUTCMonth() + 1}月現在`,
    head: `{\\LARGE ${profile.ja.name}}\\hspace{.6em}{\\large\\color{muted}${profile.en.name}}`,
    email: 'メール', web: 'ウェブ', webUrl: `${siteUrl}/`,
    interests: '研究分野', education: '学歴', preprints: 'プレプリント', papers: '論文', inPrep: '準備中の論文',
    talks: '講演', software: 'ソフトウェア', invited: '（招待講演）', sep: '，', end: '',
  },
  en: {
    preamble: String.raw`\documentclass[11pt]{article}
\usepackage{mathpazo}
\usepackage[no-math]{fontspec}
\setmainfont{TeX Gyre Pagella}
\newfontfamily\jp{HaranoAjiMincho-Regular.otf}
\input{../cv-style}`,
    footerLeft: `${profile.en.name} --- Curriculum Vitae`,
    footerRight: `Last updated: ${monthsEn[now.getUTCMonth()]} ${now.getUTCFullYear()}`,
    head: `{\\LARGE ${profile.en.name}}\\hspace{.4em}{\\large\\color{muted}({\\jp ${profile.ja.name}})}`,
    email: 'Email', web: 'Web', webUrl: `${siteUrl}/en/`,
    interests: 'Research interests', education: 'Education', preprints: 'Preprints', papers: 'Papers', inPrep: 'In preparation',
    talks: 'Talks', software: 'Software', invited: ' (invited)', sep: ', ', end: '.',
  },
};

const document = (lang) => {
  const L = t[lang];
  const w = works[lang];
  const c = cv[lang];
  const mail = emails[0];
  const lines = [];
  const push = (...xs) => lines.push(...xs);

  push(L.preamble,
    `\\fancyfoot[L]{\\color{muted}\\footnotesize ${L.footerLeft}}`,
    `\\fancyfoot[R]{\\color{muted}\\footnotesize ${L.footerRight}\\quad\\thepage}`,
    '\\begin{document}', '',
    `${L.head}\\\\[4pt]`,
    `{\\color{muted}${escapeText(c.affiliation)}}\\\\[6pt]`,
    '\\begin{tabular}{@{}l@{\\hspace{1em}}l@{}}',
    `${L.email} & ${escapeText(mail.user)} [at] ${escapeText(mail.domain)}\\\\`,
    `${L.web} & \\link{${L.webUrl}}{${L.webUrl.replace(/^https:\/\//, '').replace(/\/(en\/)?$/, '')}}\\\\`,
    '\\end{tabular}', '');

  push(`\\section{${L.interests}}`, tex(c.interests), '');

  push(`\\section{${L.education}}`, '\\begin{cvlist}[7.4em]');
  for (const e of c.education) push(`\\item[${escapeText(e.when)}] ${escapeText(e.what)}${e.detail ? `\\where{${escapeText(e.detail)}}` : ''}`);
  push('\\end{cvlist}', '');

  const onArxiv = (items) => newestFirst(items.filter((p) => p.arxiv));
  const listPublished = (heading, items) => {
    if (items.length === 0) return;
    push(`\\section{${heading}}`, '\\begin{cvnumbered}');
    for (const p of items) push(`\\item \\emph{${tex(p.title)}}. ${p.date.slice(0, 4)}. \\link{https://arxiv.org/abs/${p.arxiv}}{arXiv:${p.arxiv}}.`);
    push('\\end{cvnumbered}', '');
  };
  listPublished(L.papers, onArxiv(w.papers));
  listPublished(L.preprints, onArxiv(w.preprints));

  const prep = w.preprints.filter((p) => !p.arxiv);
  if (prep.length > 0) {
    push(`\\section{${L.inPrep}}`, '\\begin{cvbullets}');
    for (const p of prep) push(`\\item \\emph{${tex(p.title)}}.`);
    push('\\end{cvbullets}', '');
  }

  push(`\\section{${L.talks}}`, '\\begin{cvlist}[6.9em]');
  for (const k of newestFirst(w.talks)) {
    const where = [k.meta, k.place].filter(Boolean).map(escapeText).join(L.sep);
    const end = !k.invited && /[?!.？！。]$/.test(k.title) ? '' : L.end;
    push(`\\item[${dateLabel(k)}] ${tex(k.title)}${k.invited ? L.invited : ''}${end}\\where{${where}}`);
  }
  push('\\end{cvlist}', '');

  if (w.software.length > 0) {
    push(`\\section{${L.software}}`, '\\begin{cvlist}[6.4em]');
    for (const s of w.software) {
      const link = `\\link{${url(s.url)}}{${escapeText(s.url.replace(/^https:\/\//, '').replace(/\/$/, ''))}}`;
      push(`\\item[${s.year}] \\textbf{${escapeText(s.title)}} --- ${escapeText(s.meta)}\\where{${link}}`);
    }
    push('\\end{cvlist}', '');
  }

  push('\\end{document}', '');
  return lines.join('\n');
};

// ---------- ビルド ----------
const hasLuaLaTeX = spawnSync('lualatex', ['--version'], { stdio: 'ignore' }).status === 0;
mkdirSync(buildDir, { recursive: true });
for (const lang of ['ja', 'en']) writeFileSync(join(buildDir, `cv-${lang}.tex`), document(lang));

if (!hasLuaLaTeX) {
  const message = 'build-cv: LuaLaTeX が見つからないので PDF は作りませんでした（.tex は cv/build/ にあります）。';
  if (process.env.CV_REQUIRED) { console.error(message); process.exit(1); }
  console.warn(message);
  process.exit(0);
}

mkdirSync(outDir, { recursive: true });
for (const lang of ['ja', 'en']) {
  try {
    execFileSync('lualatex', ['-interaction=nonstopmode', '-halt-on-error', `cv-${lang}.tex`], { cwd: buildDir, stdio: 'pipe' });
  } catch (error) {
    console.error(`build-cv: cv-${lang}.tex のビルドに失敗しました。`);
    console.error(String(error.stdout ?? '').split('\n').filter((l) => l.startsWith('!')).slice(0, 10).join('\n'));
    process.exit(1);
  }
  copyFileSync(join(buildDir, `cv-${lang}.pdf`), join(outDir, `cv-${lang}.pdf`));
  console.log(`build-cv: public/cv/cv-${lang}.pdf`);
}
