// 名前・所属・連絡先・外部リンク。所属が変わったらここだけ直せば、
// 左の欄・自己紹介・連絡先・共有用の説明（OGP）がまとめて変わります。

export const supervisorUrl = 'https://www.math.mi.i.nagoya-u.ac.jp/~kihara/index-j.html';

export const profile = {
  ja: {
    name: '市川航士郎',
    nameSub: 'ICHIKAWA KOSHIRO',
    // 左の欄に 1 行ずつ出す
    affiliationLines: ['名古屋大学大学院', '情報学研究科 修士2年'],
    // 文の中で使う形
    affiliation: '名古屋大学大学院情報学研究科の修士2年生',
    supervisorLabel: '指導教員',
    supervisor: '木原貴行',
    description: '市川航士郎の研究者ホームページ。証明論、とくに順序数解析と反映原理。',
  },
  en: {
    name: 'Ichikawa Koshiro',
    nameSub: '市川航士郎',
    affiliationLines: ['Graduate School of Informatics', 'Nagoya University, M2'],
    affiliation: "a second-year master's student in the Graduate School of Informatics at Nagoya University",
    supervisorLabel: 'Supervisor:',
    supervisor: 'Takayuki Kihara',
    description: 'Research homepage of Ichikawa Koshiro: proof theory, ordinal analysis and reflection principles.',
  },
};

// メールは画像ではなく文字で。@ を [at] と書いて、収集ボットを少しだけ避ける。
export const emails = [
  { user: 'ichikawa.koshiro.k2', domain: 's.mail.nagoya-u.ac.jp', note: { ja: '大学', en: 'University' } },
  { user: 'ichikoshiro4677', domain: 'gmail.com', note: { ja: '個人', en: 'Personal' } },
];

// 外部のプロフィール。researchmap や ORCID を作ったら、ここに足すと左の欄に出ます。
//   { label: 'researchmap', url: 'https://researchmap.jp/…' },
//   { label: 'ORCID', url: 'https://orcid.org/0000-…' },
export const links = [
  { label: 'arXiv', url: 'https://arxiv.org/search/?searchtype=author&query=Ichikawa%2C+Koshiro' },
  { label: 'GitHub', url: 'https://github.com/Alwe-logic' },
];

// CV にだけ出る項目。数式は $...$ の TeX で書く。
export const cv = {
  ja: {
    affiliation: '名古屋大学大学院 情報学研究科 修士課程2年',
    interests: '証明論（とくに順序数解析），反映原理，$\\Pi^1_2$-logic（dilator と ptykes）．',
    education: [
      { when: '2025年4月 -- 現在', what: '名古屋大学大学院 情報学研究科 修士課程', detail: '指導教員：木原貴行 教授' },
      { when: '2025年3月', what: '東京理科大学 理学部第二部 数学科 卒業' },
    ],
  },
  en: {
    affiliation: 'Graduate School of Informatics, Nagoya University',
    interests: 'Proof theory, especially ordinal analysis; reflection principles; $\\Pi^1_2$-logic (dilators and ptykes).',
    education: [
      { when: '2025 -- present', what: "Master's program, Graduate School of Informatics, Nagoya University.", detail: 'Supervisor: Takayuki Kihara' },
      { when: '2025', what: 'B.Sc. in Mathematics, Faculty of Science Division II, Tokyo University of Science.' },
    ],
  },
};
