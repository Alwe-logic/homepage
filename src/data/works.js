// 業績・講演・ソフトウェアのデータ。研究ページ・トップページ・CV（日本語と英語）はすべてここから作られます。
//
// 書き方
// - 数式は $...$ で TeX のまま書く（サイトでは KaTeX、CV では LaTeX になる）。
// - date は YYYY-MM-DD。新しい順に自動で並ぶ（date のないものは先頭）。期間は day に '12.26–29' のように。
// - url が / で始まるものはこのサイトの中のページ。
// - invited: true で（招待講演）/ (invited) が付く。place は CV にだけ出る会場。
// - プレプリントは arxiv に番号を書くと、リンク・BibTeX が自動で付く。番号がなければ「準備中」。

const suugakuto = { date: '2026-10-12', url: '/talks/suugakuto-10/' };

export const works = {
  ja: {
    preprints: [
      {
        date: '2026-12-01', title: 'Inverting $\\omega$-model reflection', arxiv: '2611.41676', authorship: '単著',
        abstract: '理論 T の ω-モデル反映原理 ωRFN(T)（どの集合も T の可算な符号化 ω-モデルに含まれる）について、どの Π¹₂ 文が ACA₀ 上で、ある文 ψ による ωRFN(ACA₀ + ψ) と同値になるかを調べる。そのような文はすべて ACA₀⁺ を導く。逆に、ATR₀ を導く Π¹₂ 文はすべてこの形に書け、その構成は文について一様である。一方、ACA₀ + ωRFN(T) の形の理論は Π¹₃ ω-モデル反映の規則版と Σ¹₁ 選択の規則で閉じているので、超算術的集合の ω-モデルで真な Π¹₂ 文には、この形でない帰結が必ずある（ACA₀⁺ や Π⁰ᵦ-CA₀ など）。例として、ATR₀ は Veblen 関数から作る自然な Π¹₂ 文 I について ωRFN(ACA₀ + I) と同値になる。',
      },
      {
        date: '2026-08-04', title: 'Normal Forms and Uniform Reflection under the Arithmetical Church Thesis', arxiv: '2608.03238', authorship: '単著',
        abstract: 'すべての集合が算術的であるという仮定（算術的 Church の提唱、ACT）のもとで、二階算術の解析的階層をより細かく調べる。ACA₀* + ACT の上では二階の量化を算術的集合のコードについての量化に置き換えられ、一階と二階の量化子の交替を精密に区別する標準形が得られる。応用として一様反映に関する Frittaion の問いを扱い、Frittaion の分離定理にある選択の仮定は単純には外せないことを示す。',
      },
      { title: 'Weihrauch Context of Well-Ordering Principles I: The Predicative Case' },
      {
        date: '2026-12-16', title: 'Inverting $\\beta_n$-model reflection', arxiv: '2612.27656', authorship: '単著',
        abstract: 'ACA₀ の有限公理化された拡大 T について、βₙ-モデル反映原理 βₙRFN(T)（どの集合も T の可算な符号化 βₙ-モデルに含まれる）を考え、どの Π¹ₙ₊₂ 文が ACA₀ 上で、ある文 ψ による βₙRFN(ACA₀ + ψ) と同値になるかを調べる。ω-モデル反映（n = 0 の場合）についての先行研究の一般化である。Friedman–Goldfarb–Harrington の定理の類似として、lightface Σ¹ₙ₊₁ 関係の第二分離性の形式版が成り立てば、ACA₀ の βₙ-モデル反映とこの性質を導く Π¹ₙ₊₂ 文はすべてこの形に書けることを示す。逆に n ≥ 1 では、無矛盾な Π¹ₙ₊₂ 文 χ が βₙ-モデル反映の上で lightface Σ¹ₙ₊₁ 関係の一意化性の形式版を導くなら、χ を導く Π¹ₙ₊₂ 文がすべてこの形になるわけではない。とくに n = 1 では、ACA₀ と無矛盾な Π¹₃ 文 χ で、χ を導く Π¹₃ 文がすべてこの形になるものは存在しない。n ≥ 2 では、そのような真の Π¹ₙ₊₂ 文があるかどうかは宇宙に依存する。L では存在せず、L の適当なジェネリック拡大では存在し、n が偶数なら射影的決定性（二階算術のある理論まで弱められる）のもとで存在する。',
      },
      {
        date: '2026-12-29', title: 'Linearity and structural properties in the analytical hierarchy', arxiv: '2612.46299', authorship: '単著',
        abstract: '二階算術の文のクラス Γ が線形であるとは、十分に健全な計算的枚挙可能理論 T をうまく選べば、T に双対クラスの真な文をすべて加えた理論の上で、どの二つの Γ 文も含意によって比較できることをいう（Aguilera–Pakhomov）。この論文では、線形性が点クラスの構造的性質にほかならないことを示す。Γ = Σ¹ₘ と Γ = Π¹ₘ について、線形性は、ω の lightface Γ 部分集合についての還元性、それらの集合の上の Γ ノルムの存在、双対クラスの ω 上の第二分離性のそれぞれと同値である。したがって、ZFC、V = L、射影的決定性のもとでの Aguilera と Pakhomov の線形性と非線形性の定理は、射影的点クラスの古典的な構造論から従い、非線形性の定理は二階算術の部分体系で証明できる。線形性と第二分離性の同値にはある程度の選択が必要で、ZF が無矛盾なら、Γ = Σ¹₃ の場合の同値は ZF では証明できない。Aguilera と Pakhomov の問いも扱う。Σ¹ₘ と Π¹ₘ がともに線形になることはなく、各 m ≥ 3 について、どちらも線形でないことは ZFC と無矛盾である。Π¹₃ が線形で Σ¹₃ が線形でないことから、ZFC の無矛盾性は導かれない。理論 ACA₀ は Σ¹₂ の線形性の証拠となり、射影的決定性のもとでは、ほかの線形なクラス Σ¹ₘ、Π¹ₘ すべてについても証拠となる。ただし ACA₀ は、どの二つの Σ¹₂ 文も、ACA₀ に真な Π¹₂ 文をすべて加えた理論の上で比較できることを証明しない。実数の集合については、Π¹ₙ が還元性をもつことと、ノルムをもつことが同値であることを示す。このとき Σ¹ₙ₊₁ もノルムをもち、Π¹ₙ₊₁ は還元性をもたない。これは Hoffelner の問いに答える。',
      },
      { title: 'An autonomous Kripke semantics for the Bracket Calculus' },
    ],
    papers: [],
    software: [
      { year: '2026', title: 'wormlab', url: 'https://alwe-logic.github.io/wormlab/', source: 'https://github.com/Alwe-logic/wormlab', license: 'MIT / Apache-2.0', short: 'worm・Reflection Calculus・順序数表記を計算するブラウザのアプリ', meta: 'Beklemishev の worm、Reflection Calculus、Bachmann–Howard 順序数までの順序数表記を計算するライブラリとブラウザのアプリ。Rust・WebAssembly、MIT / Apache-2.0。' },
    ],
    talks: [
      { date: '2026-12-08', title: 'Inverting reflection', meta: '証明論・計算論シンポジウム 2026', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/proof_theory_2026/' },
      { date: '2026-11-26', title: 'Separating Cauchy and Dedekind reals by parameterized realizability', meta: '第1回 名古屋ロジックシンポジウム', url: 'https://maths.gerardglow.com/nls2026/' },
      { date: '2026-11-19', title: 'Kruskal-type theorems via reflection principles', meta: 'Oberwolfach Workshop on Mathematical Logic: Proof Theory, Constructive Mathematics' },
      { date: '2026-11-04', title: '位相的 Galois 理論から見た Ahlbrandt–Ziegler の定理', meta: '第3回 Categories in Tokyo', url: 'https://categories.tokyo/meetings/3.html' },
      { date: '2026-10-24', title: 'Proof Theory vs. Computability Theory for Predicative Theories', meta: 'MLG 2026', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/MLG2026/' },
      { date: '2026-10-16', title: '弱い二階算術における保存性と反映原理', meta: '数学基礎論若手の会 2026', url: 'https://drive.google.com/file/d/1dY2q4VbwV0Tf6fEDnQVCWf1zABVPX7QB/view', linkLabel: 'スライド', event: 'https://sites.google.com/view/wakatenokai2026/プログラム' },
      { ...suugakuto, title: '群は基点付き連結1-型だよ。何か問題でも？', meta: '第10回すうがく徒のつどい', linkLabel: '講演ページ' },
      { date: '2026-06-30', title: 'A Survey of Higher Proof Theory', meta: 'IMS Graduate Summer School in Logic 2026（Student Talk）', place: 'シンガポール国立大学', url: 'https://ims.nus.edu.sg/wp-content/uploads/2026/07/LogicSS-abs-v7.pdf', linkLabel: '要旨' },
      { date: '2026-06-21', title: '相対 Diers スペクトラムの構成', meta: '第1回小淵沢若手数学者勉強会', url: 'https://kobuchisawa-math-seminar.jp/en/past' },
      { date: '2026-02-20', title: '算術の無矛盾性証明への統一的手法', meta: '第9回数理新人', url: 'https://sites.google.com/view/math-graduate/MATHSCI-FRESHMAN-SEMINAR/2026' },
      { date: '2026-02-08', title: '一様Kruskalの定理と、整擬順序論に対する始代数の応用', meta: 'Categories in Tokyo 第2回集会', url: 'https://sites.google.com/view/categoriesintokyo/第2回集会' },
      { date: '2025-12-22', title: 'Hyperations for Ptykes and the Bachmann–Howard Hierarchy', meta: 'RIMS共同研究「証明論と計算論の新地平」', place: '京都大学数理解析研究所', url: 'https://sites.google.com/view/computability-2025/home' },
      { date: '2025-12-21', title: '二階算術に於ける Kreisel–Lévy の本質的非有界性', meta: 'MLG 2025', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/MLG2025/' },
      { date: '2025-10-30', title: '$\\Pi^1_2$-logicの今昔', invited: true, meta: 'SLACS 2025', url: 'https://sites.google.com/view/slacs2025akita/home' },
      { date: '2025-10-17', title: '一階算術と二階算術に於ける反映原理', meta: '数学基礎論若手の会 2025', url: 'https://sites.google.com/view/mlwakatenokai2025/home' },
      { date: '2025-09-08', title: 'A Modular Ordinal Analysis for Fragments of Induction Principles', meta: 'Asian Logic Conference 2025', url: 'https://www2.kobe-u.ac.jp/~brendle/alc2025/main.html' },
      { date: '2025-09-04', title: 'A Modular Ordinal Analysis for Fragments of Induction Principles', meta: 'Proof Society 2025', place: 'ゲント大学', url: 'https://proof2025.ugent.be/' },
      { date: '2025-02-23', title: '$\\omega$-反映原理の成す様相論理', meta: 'MLG 59', url: 'https://sites.google.com/view/mlg59/home' },
      { date: '2024-12-17', title: 'Modular Ordinal Analysis via Iterated $\\omega$-Model Reflection and Dilators', meta: '証明論・計算論シンポジウム2024', url: 'https://sites.google.com/view/proof-theory-2024/home' },
      { date: '2023-12-26', day: '12.26–29', title: '可述的な体系の証明論', invited: true, meta: 'Logic Winter School II', url: 'https://tenasaku.com/LWS-2/' },
    ],
  },
  en: {
    preprints: [
      {
        date: '2026-12-01', title: 'Inverting $\\omega$-model reflection', arxiv: '2611.41676', authorship: 'Single-authored',
        abstract: 'For the ω-model reflection principle ωRFN(T), stating that every set lies in a countable coded ω-model of T, we ask which Π¹₂-sentences are equivalent over ACA₀ to ωRFN(ACA₀ + ψ) for some sentence ψ. Every such sentence implies ACA₀⁺. Conversely, every Π¹₂-sentence implying ATR₀ has this form, uniformly in the sentence. On the other hand, theories ACA₀ + ωRFN(T) are closed under a rule form of Π¹₃ ω-model reflection and under a Σ¹₁-choice rule, so every Π¹₂-sentence true in the ω-model of the hyperarithmetical sets has a consequence not of this form (for instance ACA₀⁺ and Π⁰ᵦ-CA₀). As an example, ATR₀ is equivalent to ωRFN(ACA₀ + I) for a natural Π¹₂-sentence I built from the Veblen functions.',
      },
      {
        date: '2026-08-04', title: 'Normal Forms and Uniform Reflection under the Arithmetical Church Thesis', arxiv: '2608.03238', authorship: 'Single-authored',
        abstract: 'Assuming that every set of natural numbers is arithmetical (the arithmetical Church thesis, ACT), we take a finer look at the analytic hierarchy of second-order arithmetic. Over ACA₀* + ACT, second-order quantifiers can be replaced by quantifiers over codes of arithmetical sets, which gives normal forms separating first- and second-order quantifier alternations more precisely. As an application we address a question of Frittaion on uniform reflection and show that the choice assumption in his separation theorem cannot simply be dropped.',
      },
      { title: 'Weihrauch Context of Well-Ordering Principles I: The Predicative Case' },
      {
        date: '2026-12-16', title: 'Inverting $\\beta_n$-model reflection', arxiv: '2612.27656', authorship: 'Single-authored',
        abstract: 'For a finitely axiomatized extension T of ACA₀, the βₙ-model reflection principle βₙRFN(T) states that every set lies in a countable coded βₙ-model of T. Generalizing the earlier work on ω-model reflection (the case n = 0), we ask which Π¹ₙ₊₂-sentences are equivalent over ACA₀ to βₙRFN(ACA₀ + ψ) for some sentence ψ. As an analogue of the Friedman–Goldfarb–Harrington theorem, if a formal second separation property for lightface Σ¹ₙ₊₁-relations holds, then every Π¹ₙ₊₂-sentence implying βₙ-model reflection for ACA₀ together with this property has this form. In the other direction, for n ≥ 1, if a consistent Π¹ₙ₊₂-sentence χ implies a formal uniformization property for lightface Σ¹ₙ₊₁-relations over βₙ-model reflection for ACA₀, then some Π¹ₙ₊₂-sentence implying χ is not of this form. Hence for n = 1 no Π¹₃-sentence χ consistent with ACA₀ has the property that every Π¹₃-sentence implying it is of this form. For n ≥ 2 the existence of such a true Π¹ₙ₊₂-sentence depends on the set-theoretic universe: it fails in L, holds in suitable generic extensions of L, and for even n holds under projective determinacy, which can be weakened to a theory of second-order arithmetic.',
      },
      {
        date: '2026-12-29', title: 'Linearity and structural properties in the analytical hierarchy', arxiv: '2612.46299', authorship: 'Single-authored',
        abstract: 'Aguilera and Pakhomov call a class Γ of sentences of second-order arithmetic linear if, for some sufficiently sound computably enumerable theory T, any two Γ-sentences are comparable under implication over T together with all true sentences of the dual class. We show that linearity is just a structural property of pointclasses: for Γ = Σ¹ₘ and Γ = Π¹ₘ, it is equivalent to the reduction property for lightface Γ-subsets of ω, to the existence of Γ-norms on these sets, and to the second separation property on ω for the dual class. Hence the linearity and non-linearity theorems of Aguilera and Pakhomov in ZFC, under V = L and under projective determinacy follow from the classical structure theory of the projective pointclasses, and the non-linearity theorems are provable in subsystems of second-order arithmetic. Some choice is needed for the equivalence of linearity with second separation: for Γ = Σ¹₃ it is not provable in ZF, if ZF is consistent. We also address questions of Aguilera and Pakhomov. The classes Σ¹ₘ and Π¹ₘ are never both linear, and for each m ≥ 3 it is consistent with ZFC that neither is. The linearity of Π¹₃ together with the non-linearity of Σ¹₃ does not imply the consistency of ZFC. The theory ACA₀ witnesses the linearity of Σ¹₂ and, under projective determinacy, that of all other linear classes Σ¹ₘ and Π¹ₘ, but it does not prove that any two Σ¹₂-sentences are comparable over ACA₀ together with all true Π¹₂-sentences. For sets of reals, we show that Π¹ₙ has the reduction property if and only if it is normed. In this case Σ¹ₙ₊₁ is normed as well, and Π¹ₙ₊₁ does not have the reduction property; this answers questions of Hoffelner.',
      },
      { title: 'An autonomous Kripke semantics for the Bracket Calculus' },
    ],
    papers: [],
    software: [
      { year: '2026', title: 'wormlab', url: 'https://alwe-logic.github.io/wormlab/', source: 'https://github.com/Alwe-logic/wormlab', license: 'MIT / Apache-2.0', short: 'A browser app for computing with worms, the Reflection Calculus and ordinal notations', meta: "Computing with Beklemishev's worms, the Reflection Calculus and ordinal notations up to the Bachmann–Howard ordinal: a Rust library, CLI and browser app (WebAssembly). MIT / Apache-2.0." },
    ],
    talks: [
      { date: '2026-12-08', title: 'Inverting reflection', meta: 'Proof Theory and Computability Symposium 2026', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/proof_theory_2026/' },
      { date: '2026-11-26', title: 'Separating Cauchy and Dedekind reals by parameterized realizability', meta: '1st Nagoya Logic Symposium', url: 'https://maths.gerardglow.com/nls2026/' },
      { date: '2026-11-19', title: 'Kruskal-type theorems via reflection principles', meta: 'Oberwolfach Workshop on Mathematical Logic: Proof Theory, Constructive Mathematics' },
      { date: '2026-11-04', title: 'The Ahlbrandt–Ziegler Theorem from the Viewpoint of Topological Galois Theory', meta: 'Categories in Tokyo, 3rd Meeting', url: 'https://categories.tokyo/meetings/3.html' },
      { date: '2026-10-24', title: 'Proof Theory vs. Computability Theory for Predicative Theories', meta: 'MLG 2026', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/MLG2026/' },
      { date: '2026-10-16', title: 'Conservativity and Reflection Principles for Weak Subsystems of Second-Order Arithmetic', meta: 'Mathematical Logic Young Researchers Meeting 2026', url: 'https://drive.google.com/file/d/1dY2q4VbwV0Tf6fEDnQVCWf1zABVPX7QB/view', linkLabel: 'Slides', event: 'https://sites.google.com/view/wakatenokai2026/プログラム' },
      { ...suugakuto, url: '/en/talks/suugakuto-10/', title: 'A group is just a pointed connected 1-type, what\'s the problem?', meta: '10th Suugakuto no Tsudoi · Group Theory in HoTT/UF (in Japanese)', linkLabel: 'Talk page' },
      { date: '2026-06-30', title: 'A Survey of Higher Proof Theory', meta: 'IMS Graduate Summer School in Logic 2026 (Student Talk)', place: 'National University of Singapore', url: 'https://ims.nus.edu.sg/wp-content/uploads/2026/07/LogicSS-abs-v7.pdf', linkLabel: 'Abstract' },
      { date: '2026-06-21', title: 'Construction of Relative Diers Spectra', meta: '1st Kobuchisawa Young Mathematicians Study Meeting', url: 'https://kobuchisawa-math-seminar.jp/en/past' },
      { date: '2026-02-20', title: 'A Unified Framework for Consistency Proofs in Arithmetic', meta: 'MATHSCI FRESHMAN SEMINAR', url: 'https://sites.google.com/view/math-graduate/MATHSCI-FRESHMAN-SEMINAR/2026' },
      { date: '2026-02-08', title: 'The Uniform Kruskal Theorem: an Application of Initial Algebras for Well-Quasi-Order Theory', meta: 'Categories in Tokyo, 2nd Meeting', url: 'https://sites.google.com/view/categoriesintokyo/第2回集会' },
      { date: '2025-12-22', title: 'Hyperations for Ptykes and the Bachmann–Howard Hierarchy', meta: 'RIMS Workshop: New Horizons in Proof Theory and Computability Theory', place: 'RIMS, Kyoto University', url: 'https://sites.google.com/view/computability-2025/home' },
      { date: '2025-12-21', title: 'Kreisel–Lévy’s Essential Unboundedness in Second-Order Arithmetic', meta: 'MLG 2025', url: 'https://www2.kobe-u.ac.jp/~tk/jp/workshop/MLG2025/' },
      { date: '2025-10-30', title: '$\\Pi^1_2$-logic, Then and Now', invited: true, meta: 'SLACS 2025', url: 'https://sites.google.com/view/slacs2025akita/home' },
      { date: '2025-10-17', title: 'Reflection Principles in First- and Second-Order Arithmetic', meta: 'Mathematical Logic Young Researchers Meeting 2025', url: 'https://sites.google.com/view/mlwakatenokai2025/home' },
      { date: '2025-09-08', title: 'A Modular Ordinal Analysis for Fragments of Induction Principles', meta: 'Asian Logic Conference 2025', url: 'https://www2.kobe-u.ac.jp/~brendle/alc2025/main.html' },
      { date: '2025-09-04', title: 'A Modular Ordinal Analysis for Fragments of Induction Principles', meta: 'Proof Society 2025', place: 'Ghent University', url: 'https://proof2025.ugent.be/' },
      { date: '2025-02-23', title: 'The Modal Logic of $\\omega$-Model Reflection Principles', meta: 'MLG 59', url: 'https://sites.google.com/view/mlg59/home' },
      { date: '2024-12-17', title: 'Modular Ordinal Analysis via Iterated $\\omega$-Model Reflection and Dilators', meta: 'Proof Theory and Computability Symposium 2024', url: 'https://sites.google.com/view/proof-theory-2024/home' },
      { date: '2023-12-26', day: '12.26–29', title: 'Proof Theory of Predicative Systems', invited: true, meta: 'Logic Winter School II', url: 'https://tenasaku.com/LWS-2/' },
    ],
  },
};

export const newestFirst = (items) => [...items].sort((a, b) => {
  if (!a.date && b.date) return -1;
  if (a.date && !b.date) return 1;
  return (b.date ?? '').localeCompare(a.date ?? '');
});

/** arXiv の番号から BibTeX を作る。 */
export const arxivBibtex = (item, author = 'Koshiro Ichikawa') => {
  const year = item.date ? item.date.slice(0, 4) : '';
  const firstWord = item.title.replace(/\$[^$]*\$/g, '').match(/[A-Za-z]+/)?.[0] ?? 'preprint';
  const key = `Ichikawa${year}${firstWord[0].toUpperCase()}${firstWord.slice(1)}`;
  const title = item.title.replace(/Church/g, '{C}hurch');
  return `@misc{${key},
  author        = {${author}},
  title         = {${title}},
  year          = {${year}},
  eprint        = {${item.arxiv}},
  archivePrefix = {arXiv},
  primaryClass  = {math.LO}
}`;
};
