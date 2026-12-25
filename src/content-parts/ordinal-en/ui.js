// 一覧と関連ページの JavaScript が出す表示の言葉。英語のページでは、下の表の英語にする。
// 「|」の後は、同じ言葉を訳し分けるための印で、表示しない。値が二つ並ぶものは、最後の数が 1 のときと、それ以外のとき
const en = typeof document !== 'undefined' && document.documentElement.lang === 'en';
export const UI = {
  '、': ', ', '　': ' · ', '〜': '–', ' と ': ' and ', '（{1}）': ' ({1})', '：{1}': ': {1}', '{1}（{2}）': '{1} ({2})', '{1}年': '{1}',
  '{1} 件': ['{1} result', '{1} results'], '{1} 個': ['{1} ordinal', '{1} ordinals'], '{1} 個|理論': ['{1} theory', '{1} theories'], '{1} 点': ['{1} reference', '{1} references'],
  '{1} 件の結果': ['{1} result', '{1} results'], '　{1} 件の条件': [' · {1} condition', ' · {1} conditions'], '{1}　{2} 件': ['{1} · {2} result', '{1} · {2} results'],
  見つかりません: 'No matches',
  // 結果の種類と根拠
  等号: 'exact', 下界だけ: 'lower bound only', 上界だけ: 'upper bound only', 上界と下界: 'upper and lower bounds', 予想: 'conjecture',
  文献の定理: 'theorem in the literature', 文献の結果からの導出: 'derived from results in the literature', '概説の記述か、証明の概略': 'survey or sketch of a proof', 値の記載だけ: 'value stated without proof', 未整理: 'not yet sorted',
  証明がある: 'proved', 証明の概略: 'sketch of a proof', 引用: 'cited', 他の結果から導出: 'derived from other results', 記載だけ: 'stated without proof',
  雑誌: 'journal', '論文集・会議録': 'collection or proceedings', 書籍: 'book', 学位論文: 'thesis', プレプリント: 'preprint', '講究録、要旨など': 'reports, abstracts and others',
  '整列性（WO）': 'well-foundedness (WO)', '別の尺度、WO と一致': 'another measure, agrees with WO', '別の尺度、WO と一致すると判断': 'another measure, judged to agree with WO', 'WO との一致は未確認': 'agreement with WO not confirmed',
  'WO と一致': 'agrees with WO', 'WO と一致すると判断': 'judged to agree with WO',
  'ε₀ 未満': 'below ε₀', 'ε₀ 以上 φ_ω(0) 未満': 'from ε₀ to below φ_ω(0)', 'φ_ω(0) 以上 Γ₀ 未満': 'from φ_ω(0) to below Γ₀', 'Γ₀ 以上、小 Veblen 順序数未満': 'from Γ₀ to below the small Veblen ordinal',
  '小 Veblen 順序数以上 BH 未満': 'from the small Veblen ordinal to below BH', 'BH 以上 ψ(Ω_ω) 未満': 'from BH to below ψ(Ω_ω)', 'ψ(Ω_ω) 以上 ψ(ε_{I+1}) 未満': 'from ψ(Ω_ω) to below ψ(ε_{I+1})', 'ψ(ε_{I+1}) 以上': 'ψ(ε_{I+1}) and above', 範囲が定まらない: 'no fixed range',
  // 欄の名前
  順序数: 'Ordinal', 結果の種類: 'Kind of result', 根拠: 'Grounds', 上界の根拠: 'Grounds for the upper bound', 下界の根拠: 'Grounds for the lower bound', 導いた結果: 'Results derived from this', 尺度: 'Measure', 'WO との関係': 'Relation to WO', 分野: 'Area', 出典: 'Source', 注: 'Note', 公理と定義: 'Axioms and definition',
  区分: 'Class', 順序数の範囲: 'Range of ordinals', 公刊状況: 'Publication', 全て: 'All', 出典の公刊年: 'Year of the source', 公刊年の始め: 'From year', 公刊年の終わり: 'To year', 条件を外す: 'Clear the conditions',
  理論: 'Theory', 公理と規則: 'Axioms and rules', 同じ定義を使う他の理論: 'Other theories with the same definition', この定義を使う理論: 'Theories with this definition', 一覧に値を載せていない: 'no value in the list',
  名前で書いた公理の論理式: 'Formulas for the axioms written by name', '上の式に名前で現れる公理、体系、記法の中身です。': 'These are the axioms, systems and notations that appear by name in the formulas above.',
  // 順序数と文献
  この順序数を持つ理論: 'Theories with this ordinal', 下界として持つ理論: 'Theories with this lower bound', 上界として持つ理論: 'Theories with this upper bound', 上界と下界に現れる理論: 'Theories with this ordinal as one of two bounds',
  順序数の一覧: 'All ordinals', 名前: 'Name', 別の表し方: 'Other forms', 基本列の例: 'A fundamental sequence', 出典で最も古い文献: 'Earliest source', '基本列と、ϑ を使った表し方は、記号の定義から求めたものです。': 'Fundamental sequences and forms using ϑ were worked out from the definitions of the symbols.',
  記号の定義: 'Definitions of the symbols', 大小の比べ方: 'How to compare ordinals', 関係する組合せ論の定理: 'Related theorems in combinatorics', 上界の証明: 'Proofs of the upper bound', 下界の証明: 'Proofs of the lower bound',
  '同じ結果の出典、前の年': 'Sources for the same results, earlier', '同じ結果の出典、同じ年': 'Sources for the same results, same year', '同じ結果の出典、後の年': 'Sources for the same results, later',
  注のある理論: 'theory with the note', コピーしました: 'Copied', 'BibTeX をコピー': 'Copy BibTeX', 掲載: 'Published in', リンク先: 'Link', 公開稿: 'preprint', 出典にしている結果: 'Results with this source', 定義や注で引く理論: 'Theories citing this in definitions or notes', '訂正、書き方のずれ': 'Corrections and differences in notation',
  // 比較
  同値な理論: 'equivalent theories', 保存拡大: 'conservative extension', 同値な原理: 'equivalent principles', 強さ: 'strength', 数学的帰納法: 'Induction', '$\\in$ 帰納法': '$\\in$-induction', 最小性: 'Minimality', 反復: 'Iteration', 帰納法: 'Induction',
  この公理を置く理論: 'Theories with this axiom', 上界: 'Upper bound', 下界: 'Lower bound', 公理: 'Axioms', 補足: 'Further remarks', 一覧の結果: 'Result in the list', 理論の関係: 'Relations between the theories', '除く公理: ': 'Remove: ', '加える公理: ': 'Add: ', 比べる: 'Compare',
  // 関係と年表
  '上界の証明|役割': 'proof of the upper bound', '下界の証明|役割': 'proof of the lower bound', 上界と下界の証明: 'proof of both bounds', '出典（上界と下界の別は書いていない）': 'source (bounds not specified)', '出典|役割': 'source',
  同値: 'equivalent', '同じ {1}': 'same {1}', '同じ{1}': 'same {1}', '{1} を含む': 'contains {1}', '{1} に含まれる': 'contained in {1}', 互いに: 'mutually', 互いに解釈できる: 'mutually interpretable', '{1} を解釈できる': 'interprets {1}', '{1} の中で解釈できる': 'interpretable in {1}', '{1} の保存拡大': 'conservative over {1}', '{1} が保存拡大': '{1} is conservative over it',
  関係: 'Relation', 種類: 'Kind', 向き: 'Direction', '{1} が、{2} の保存拡大': '{1} is a conservative extension of {2}', '{1} が {2} を含む': '{1} contains {2}', '{1} が {2} を解釈': '{1} interprets {2}', 範囲: 'Scope', 一覧の文: 'Text in the list', '図の理論どうしの、ほかの関係': 'Other relations between the theories in the diagram',
  '文献の年と順序数の散布図。{1}年から{2}年まで': 'Scatter plot of ordinals against the years of the references, from {1} to {2}', 役割: 'Role',
  // 記法と尺度
  始めに含む: 'Initial ordinals', 操作: 'Operations', 値: 'Value', 引数の範囲: 'Range of arguments', 定義: 'Definition', 'この記号を使う順序数　{1} 個': ['{1} ordinal using this symbol', '{1} ordinals using this symbol'], 'WO との関係と、その根拠': 'Relation to WO, with grounds',
};
export const ui = (ja, ...values) => {
  let s = en ? UI[ja] : ja.split('|')[0];
  if (Array.isArray(s)) s = s[values.at(-1) === 1 ? 0 : 1];
  return s.replace(/\{(\d)\}/g, (_, i) => values[i - 1]);
};
// 尺度の説明の初めにある、結論だけの文
ui.reason = en ? /^(They agree|Judged to agree|Not confirmed)\. / : /^(一致する|一致すると判断した|未確認)。/;
