// トップページの「研究資料」の欄。wormlab の説明は works.js から取る。
import fs from 'node:fs';
import { works } from './works.js';

/** 証明論的順序数の一覧の、公開しているデータ */
export const ordinals = JSON.parse(fs.readFileSync('public/notes/proof-theoretic-ordinals/data/proof-theoretic-ordinals.json', 'utf8'));

const count = ordinals.results.length;
const software = (lang) => works[lang].software.map(({ title, url, short }) => ({ title, url, meta: short }));

// path はサイトの中のページ、url は外のページ
export const resources = {
  ja: [
    { title: '証明論的順序数の一覧', path: '/notes/proof-theoretic-ordinals/', meta: `文献に載っている${count}件の結果を、理論の定義、理論の間の関係、出典と共にまとめたデータベース` },
    ...software('ja'),
  ],
  en: [
    { title: 'Proof-theoretic ordinals', path: '/en/notes/proof-theoretic-ordinals/', meta: `A database of ${count} results from the literature, with definitions of the theories, relations between them, and references` },
    ...software('en'),
  ],
};
