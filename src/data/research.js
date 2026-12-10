// 研究ページとトップページが共有する業績のデータ。
// 各項目に YYYY-MM-DD の `date` を付けると、新しい順に自動で並びます（date のないものは先頭）。
import katex from 'katex';
import { suugakuto10 as talk } from './suugakuto-10';

const tex = (source) => katex.renderToString(source, { throwOnError: false });
const pi12 = tex('\\Pi^1_2');
const omega = tex('\\omega');
const base = import.meta.env.BASE_URL;

export const newestFirst = (items) => [...items].sort((a, b) => {
  if (!a.date && b.date) return -1;
  if (a.date && !b.date) return 1;
  return (b.date ?? '').localeCompare(a.date ?? '');
});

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

const arxivBibtex = (key, title, eprint) => `@misc{${key},
  author        = {Koshiro Ichikawa},
  title         = {${title}},
  year          = {2026},
  eprint        = {${eprint}},
  archivePrefix = {arXiv},
  primaryClass  = {math.LO}
}`;
const actBibtex = arxivBibtex('Ichikawa2026ACT', 'Normal Forms and Uniform Reflection under the Arithmetical {C}hurch Thesis', '2608.03238');
const invertingBibtex = arxivBibtex('Ichikawa2026Inverting', 'Inverting $\\omega$-model reflection', '2611.41676');
const betaN = tex('\\beta_n');

export const research = {
  ja: {
    lead: `形式体系を証明論の観点から研究しています。とくに ${pi12}-logic、反映原理、順序数解析に関心があります。`,
    intro: '形式的な証明そのものや、理論の強さを順序数などの不変量で理解する順序数解析に興味があります。いまは反映原理の諸変種と、dilator・ptykes などの高次の証明論的不変量との関係を考えています。',
    preprints: [
      {
        date: '2026-12-01', titleHtml: `Inverting ${omega}-model reflection`, title: 'Inverting ω-model reflection',
        meta: '単著 · 2026 · math.LO', url: 'https://arxiv.org/abs/2611.41676', linkLabel: 'arXiv:2611.41676',
        abstract: '理論 T の ω-モデル反映原理 ωRFN(T)（どの集合も T の可算な符号化 ω-モデルに含まれる）について、どの Π¹₂ 文が ACA₀ 上で、ある文 ψ による ωRFN(ACA₀ + ψ) と同値になるかを調べる。そのような文はすべて ACA₀⁺ を導く。逆に、ATR₀ を導く Π¹₂ 文はすべてこの形に書け、その構成は文について一様である。一方、ACA₀ + ωRFN(T) の形の理論は Π¹₃ ω-モデル反映の規則版と Σ¹₁ 選択の規則で閉じているので、超算術的集合の ω-モデルで真な Π¹₂ 文には、この形でない帰結が必ずある（ACA₀⁺ や Π⁰ᵦ-CA₀ など）。例として、ATR₀ は Veblen 関数から作る自然な Π¹₂ 文 I について ωRFN(ACA₀ + I) と同値になる。',
        bibtex: invertingBibtex,
      },
      {
        date: '2026-08-04', title: 'Normal Forms and Uniform Reflection under the Arithmetical Church Thesis',
        meta: '単著 · 2026 · math.LO', url: 'https://arxiv.org/abs/2608.03238', linkLabel: 'arXiv:2608.03238',
        abstract: 'すべての集合が算術的であるという仮定（算術的 Church の提唱、ACT）のもとで、二階算術の解析的階層をより細かく調べる。ACA₀* + ACT の上では二階の量化を算術的集合のコードについての量化に置き換えられ、一階と二階の量化子の交替を精密に区別する標準形が得られる。応用として一様反映に関する Frittaion の問いを扱い、Frittaion の分離定理にある選択の仮定は単純には外せないことを示す。',
        bibtex: actBibtex,
      },
      { title: 'Weihrauch Context of Well-Ordering Principles I: The Predicative Case', meta: '準備中' },
      { titleHtml: `Inverting ${betaN}-model reflection`, title: 'Inverting βn-model reflection', meta: '準備中' },
      { title: 'Linearity and second separation in the analytical hierarchy', meta: '準備中' },
      { title: 'An autonomous Kripke semantics for the Bracket Calculus', meta: '準備中' },
    ],
    papers: [],
    software: [
      { title: 'wormlab', url: 'https://alwe-logic.github.io/wormlab/', short: 'worm・Reflection Calculus・順序数表記を計算するブラウザのアプリ', meta: 'Beklemishev の worm、Reflection Calculus、Bachmann–Howard 順序数までの順序数表記を計算するライブラリとブラウザのアプリ。Rust・WebAssembly、MIT / Apache-2.0。', source: 'https://github.com/Alwe-logic/wormlab' },
    ],
    talks: [
      { date: '2026-12-08', title: 'Inverting reflection', meta: '証明論・計算論シンポジウム 2026', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/proof_theory_2026/' },
      { date: '2026-11-26', title: 'Separating Cauchy and Dedekind reals by parameterized realizability', meta: '第1回 名古屋ロジックシンポジウム', url: 'https://maths.gerardglow.com/nls2026/' },
      { date: '2026-11-19', title: 'Kruskal-type theorems via reflection principles', meta: 'Oberwolfach Workshop on Mathematical Logic: Proof Theory, Constructive Mathematics' },
      { date: '2026-11-04', title: '位相的 Galois 理論から見た Ahlbrandt–Ziegler の定理', meta: '第3回 Categories in Tokyo', url: 'https://categories.tokyo/meetings/3.html' },
      { date: '2026-10-24', title: 'Proof Theory vs. Computability Theory for Predicative Theories', meta: 'MLG 2026', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/MLG2026/' },
      { date: '2026-10-16', title: '弱い二階算術における保存性と反映原理', meta: '数学基礎論若手の会 2026', url: 'https://drive.google.com/file/d/1dY2q4VbwV0Tf6fEDnQVCWf1zABVPX7QB/view', linkLabel: 'スライド', event: 'https://sites.google.com/view/wakatenokai2026/プログラム' },
      { date: talk.date, title: talk.title, meta: talk.event, url: `${base}${talk.pagePath.replace(/^\//, '')}`, linkLabel: '講演ページ' },
      { date: '2026-06-30', title: 'A Survey of Higher Proof Theory', meta: 'IMS Graduate Summer School in Logic 2026（Student Talk）', url: 'https://ims.nus.edu.sg/wp-content/uploads/2026/07/LogicSS-abs-v7.pdf', linkLabel: '要旨' },
      { date: '2026-06-21', title: '相対 Diers スペクトラムの構成', meta: '第1回小淵沢若手数学者勉強会', url: 'https://kobuchisawa-math-seminar.jp/en/past' },
      { date: '2026-02-20', title: '算術の無矛盾性証明への統一的手法', meta: '第9回数理新人', url: 'https://sites.google.com/view/math-graduate/MATHSCI-FRESHMAN-SEMINAR/2026' },
      { date: '2026-02-08', title: '一様Kruskalの定理と、整擬順序論に対する始代数の応用', meta: 'Categories in Tokyo 第2回集会', url: 'https://sites.google.com/view/categoriesintokyo/第2回集会' },
      { date: '2025-12-22', title: 'Hyperations for Ptykes and the Bachmann–Howard Hierarchy', meta: 'RIMS共同研究「証明論と計算論の新地平」', url: 'https://sites.google.com/view/computability-2025/home' },
      { date: '2025-12-21', title: '二階算術に於ける Kreisel–Lévy の本質的非有界性', meta: 'MLG 2025', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/MLG2025/' },
      { date: '2025-10-30', titleHtml: `${pi12}-logicの今昔（招待講演）`, meta: 'SLACS 2025', url: 'https://sites.google.com/view/slacs2025akita/home' },
      { date: '2025-10-17', title: '一階算術と二階算術に於ける反映原理', meta: '数学基礎論若手の会', url: 'https://sites.google.com/view/mlwakatenokai2025/home' },
      { date: '2025-09-08', title: 'A Modular Ordinal Analysis for Fragments of Induction Principles', meta: 'Asian Logic Conference 2025', url: 'https://www2.kobe-u.ac.jp/~brendle/alc2025/main.html' },
      { date: '2025-09-04', title: 'A Modular Ordinal Analysis for Fragments of Induction Principles', meta: 'Proof Society 2025', url: 'https://proof2025.ugent.be/' },
      { date: '2025-02-23', titleHtml: `${omega}-反映原理の成す様相論理`, meta: 'MLG 59', url: 'https://sites.google.com/view/mlg59/home' },
      { date: '2024-12-17', titleHtml: `Modular Ordinal Analysis via Iterated ${omega}-Model Reflection and Dilators`, meta: '証明論・計算論シンポジウム2024', url: 'https://sites.google.com/view/proof-theory-2024/home' },
      { date: '2023-12-26', day: '12.26–29', title: '可述的な体系の証明論（招待講演）', meta: 'Logic Winter School II', url: 'https://tenasaku.com/LWS-2/' },
    ],
  },
  en: {
    lead: `I study formal systems from the viewpoint of proof theory, with a particular interest in ${pi12}-logic, reflection principles and ordinal analysis.`,
    intro: 'I am interested in formal proofs themselves and in ordinal analysis, which measures the strength of theories by invariants such as ordinals. I am currently studying how variants of reflection principles relate to higher proof-theoretic invariants such as dilators and ptykes.',
    preprints: [
      {
        date: '2026-12-01', titleHtml: `Inverting ${omega}-model reflection`, title: 'Inverting ω-model reflection',
        meta: 'Single-authored · 2026 · math.LO', url: 'https://arxiv.org/abs/2611.41676', linkLabel: 'arXiv:2611.41676',
        abstract: 'For the ω-model reflection principle ωRFN(T), stating that every set lies in a countable coded ω-model of T, we ask which Π¹₂-sentences are equivalent over ACA₀ to ωRFN(ACA₀ + ψ) for some sentence ψ. Every such sentence implies ACA₀⁺. Conversely, every Π¹₂-sentence implying ATR₀ has this form, uniformly in the sentence. On the other hand, theories ACA₀ + ωRFN(T) are closed under a rule form of Π¹₃ ω-model reflection and under a Σ¹₁-choice rule, so every Π¹₂-sentence true in the ω-model of the hyperarithmetical sets has a consequence not of this form (for instance ACA₀⁺ and Π⁰ᵦ-CA₀). As an example, ATR₀ is equivalent to ωRFN(ACA₀ + I) for a natural Π¹₂-sentence I built from the Veblen functions.',
        bibtex: invertingBibtex,
      },
      {
        date: '2026-08-04', title: 'Normal Forms and Uniform Reflection under the Arithmetical Church Thesis',
        meta: 'Single-authored · 2026 · math.LO', url: 'https://arxiv.org/abs/2608.03238', linkLabel: 'arXiv:2608.03238',
        abstract: 'Assuming that every set of natural numbers is arithmetical (the arithmetical Church thesis, ACT), we take a finer look at the analytic hierarchy of second-order arithmetic. Over ACA₀* + ACT, second-order quantifiers can be replaced by quantifiers over codes of arithmetical sets, which gives normal forms separating first- and second-order quantifier alternations more precisely. As an application we address a question of Frittaion on uniform reflection and show that the choice assumption in his separation theorem cannot simply be dropped.',
        bibtex: actBibtex,
      },
      { title: 'Weihrauch Context of Well-Ordering Principles I: The Predicative Case', meta: 'In preparation' },
      { titleHtml: `Inverting ${betaN}-model reflection`, title: 'Inverting βn-model reflection', meta: 'In preparation' },
      { title: 'Linearity and second separation in the analytical hierarchy', meta: 'In preparation' },
      { title: 'An autonomous Kripke semantics for the Bracket Calculus', meta: 'In preparation' },
    ],
    papers: [],
    software: [
      { title: 'wormlab', url: 'https://alwe-logic.github.io/wormlab/', short: 'A browser app for computing with worms, the Reflection Calculus and ordinal notations', meta: "Computing with Beklemishev's worms, the Reflection Calculus and ordinal notations up to the Bachmann–Howard ordinal: a Rust library, CLI and browser app (WebAssembly). MIT / Apache-2.0.", source: 'https://github.com/Alwe-logic/wormlab' },
    ],
    talks: [
      { date: '2026-12-08', title: 'Inverting reflection', meta: 'Proof Theory and Computability Symposium 2026', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/proof_theory_2026/' },
      { date: '2026-11-26', title: 'Separating Cauchy and Dedekind reals by parameterized realizability', meta: '1st Nagoya Logic Symposium', url: 'https://maths.gerardglow.com/nls2026/' },
      { date: '2026-11-19', title: 'Kruskal-type theorems via reflection principles', meta: 'Oberwolfach Workshop on Mathematical Logic: Proof Theory, Constructive Mathematics' },
      { date: '2026-11-04', title: 'The Ahlbrandt–Ziegler Theorem from the Viewpoint of Topological Galois Theory', meta: 'Categories in Tokyo, 3rd Meeting', url: 'https://categories.tokyo/meetings/3.html' },
      { date: '2026-10-24', title: 'Proof Theory vs. Computability Theory for Predicative Theories', meta: 'MLG 2026', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/MLG2026/' },
      { date: '2026-10-16', title: 'Conservativity and Reflection Principles for Weak Subsystems of Second-Order Arithmetic', meta: 'Mathematical Logic Young Researchers Meeting 2026', url: 'https://drive.google.com/file/d/1dY2q4VbwV0Tf6fEDnQVCWf1zABVPX7QB/view', linkLabel: 'Slides', event: 'https://sites.google.com/view/wakatenokai2026/プログラム' },
      { date: talk.date, title: 'Groups Are Pointed Connected 1-Types. Any Questions?', meta: '10th Suugakuto no Tsudoi · Group Theory in HoTT/UF (in Japanese)', url: `${base}en${talk.pagePath}`, linkLabel: 'Talk page' },
      { date: '2026-06-30', title: 'A Survey of Higher Proof Theory', meta: 'IMS Graduate Summer School in Logic 2026 (Student Talk)', url: 'https://ims.nus.edu.sg/wp-content/uploads/2026/07/LogicSS-abs-v7.pdf', linkLabel: 'Abstract' },
      { date: '2026-06-21', title: 'Construction of Relative Diers Spectra', meta: '1st Kobuchisawa Young Mathematicians Study Meeting', url: 'https://kobuchisawa-math-seminar.jp/en/past' },
      { date: '2026-02-20', title: 'A Unified Framework for Consistency Proofs in Arithmetic', meta: 'MATHSCI FRESHMAN SEMINAR', url: 'https://sites.google.com/view/math-graduate/MATHSCI-FRESHMAN-SEMINAR/2026' },
      { date: '2026-02-08', title: 'The Uniform Kruskal Theorem: an Application of Initial Algebras for Well-Quasi-Order Theory', meta: 'Categories in Tokyo, 2nd Meeting', url: 'https://sites.google.com/view/categoriesintokyo/第2回集会' },
      { date: '2025-12-22', title: 'Hyperations for Ptykes and the Bachmann–Howard Hierarchy', meta: 'RIMS Workshop: New Horizons in Proof Theory and Computability Theory', url: 'https://sites.google.com/view/computability-2025/home' },
      { date: '2025-12-21', title: 'Kreisel–Lévy’s Essential Unboundedness in Second-Order Arithmetic', meta: 'MLG 2025', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/MLG2025/' },
      { date: '2025-10-30', titleHtml: `${pi12}-logic, Then and Now (Invited Talk)`, meta: 'SLACS 2025', url: 'https://sites.google.com/view/slacs2025akita/home' },
      { date: '2025-10-17', title: 'Reflection Principles in First- and Second-Order Arithmetic', meta: 'Mathematical Logic Young Researchers Meeting', url: 'https://sites.google.com/view/mlwakatenokai2025/home' },
      { date: '2025-09-08', title: 'A Modular Ordinal Analysis for Fragments of Induction Principles', meta: 'Asian Logic Conference 2025', url: 'https://www2.kobe-u.ac.jp/~brendle/alc2025/main.html' },
      { date: '2025-09-04', title: 'A Modular Ordinal Analysis for Fragments of Induction Principles', meta: 'Proof Society 2025', url: 'https://proof2025.ugent.be/' },
      { date: '2025-02-23', titleHtml: `The Modal Logic of ${omega}-Model Reflection Principles`, meta: 'MLG 59', url: 'https://sites.google.com/view/mlg59/home' },
      { date: '2024-12-17', titleHtml: `Modular Ordinal Analysis via Iterated ${omega}-Model Reflection and Dilators`, meta: 'Proof Theory and Computability Symposium 2024', url: 'https://sites.google.com/view/proof-theory-2024/home' },
      { date: '2023-12-26', day: '12.26–29', title: 'Proof Theory of Predicative Systems (Invited Talk)', meta: 'Logic Winter School II', url: 'https://tenasaku.com/LWS-2/' },
    ],
  },
};
