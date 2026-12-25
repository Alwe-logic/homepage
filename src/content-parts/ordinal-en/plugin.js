import fs from 'node:fs';
import katex from 'katex';
import { createTranslator } from './translate.js';

const DICTIONARY = new URL('./dictionary.json', import.meta.url).pathname;
// 英語のページの JavaScript で使うデータ。`data.json?en` を読み込むと、文字列を英訳したものになる
export const ordinalEnglishData = () => ({
  name: 'ordinal-english-data',
  enforce: 'pre',
  load(id) {
    if (!id.endsWith('.json?en')) return null;
    const file = id.slice(0, -3), translator = createTranslator(JSON.parse(fs.readFileSync(DICTIONARY, 'utf8')), { katex });
    this.addWatchFile(file); this.addWatchFile(DICTIONARY);
    const data = translator.data(JSON.parse(fs.readFileSync(file, 'utf8')));
    translator.check(file.slice(file.indexOf('src/')));
    return JSON.stringify(data);
  },
});
