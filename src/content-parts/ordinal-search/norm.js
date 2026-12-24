// 一覧、検索、比較、関係の欄で共通の、検索用の文字列の処理。
// 表記の揺れをそろえる。Pi11CA0、Π11-CA0、\Pi^1_1-CA_0、Π¹₁-CA₀ は、どれも pi11ca0 になる
const GREEK = { Π: 'pi', Σ: 'sigma', Δ: 'delta', Γ: 'gamma', Ω: 'omega', Φ: 'phi', Ψ: 'psi', Θ: 'theta', ω: 'omega', ε: 'epsilon', ϵ: 'epsilon', ϑ: 'theta', θ: 'theta', φ: 'phi', ϕ: 'phi', ψ: 'psi', χ: 'chi', α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', κ: 'kappa', λ: 'lambda', μ: 'mu', ν: 'nu', ξ: 'xi', π: 'pi', ρ: 'rho', σ: 'sigma' };
const TEX = { varepsilon: 'epsilon', vartheta: 'theta', varphi: 'phi', widehat: 'hat', prime: "'" };
const SUB = String.raw`_(\{[^{}]*\}|[^\s{}\\])`, SUP = String.raw`\^(\{[^{}]*\}|[^\s{}\\])`;
// 上付きと下付きの順をそろえる。Π、Σ、Δ は上付きが先、他は下付きが先
const CLASS_ORDER = new RegExp(String.raw`(\\(?:Pi|Sigma|Delta)|Pi|Sigma|Delta|[ΠΣΔ])${SUB}${SUP}`, 'gi');
const SUP_FIRST = new RegExp(String.raw`(\\?(?:Pi|Sigma|Delta)|[ΠΣΔ])?${SUP}${SUB}`, 'gi');

export const norm = (s) => String(s)
  .replace(/([₀-₉]+)([⁰¹²³⁴-⁹]+)/g, '$2$1')
  .normalize('NFKC')
  .replace(/[′’]/g, "'")
  .replace(/\\(mathsf|mathrm|text|operatorname|mathbf|mathcal|mathbb|mathit)(?![a-zA-Z])/g, '')
  .replace(/\^\{?\\prime\}?/g, "'")
  .replace(CLASS_ORDER, '$1^$3_$2')
  .replace(SUP_FIRST, (m, c, sup, sub) => (c ? m : `_${sub}^${sup}`))
  .replace(/\\([a-zA-Z]+)/g, (_, x) => TEX[x] || x)
  .replace(/[Α-Ωα-ωϑϕϵ]/g, (c) => GREEK[c] || c)
  .replace(/[\s\\{}$^_\-–‐−(),、。.:;/*「」『』[\]!|]/g, '')
  .replace(/'(\d+)/g, "$1'")
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const words = (s) => s.trim().split(/\s+/).map(norm).filter(Boolean);
export const hit = (text, ws) => ws.every((w) => text.includes(w));
export const SEP = '\u0001';
