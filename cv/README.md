# CV

CV（日本語と英語）は `src/data` のデータから自動で作られます。手で書いた .tex はありません。

- 業績・講演・ソフトウェア：`src/data/works.js`（研究ページ・トップページと共通）
- 名前・メール：`src/data/profile.js` の `profile` と `emails`
- 研究分野・学歴など CV だけの項目：`src/data/profile.js` の `cv`
- 見た目：`cv/cv-style.tex`

main に push すると、GitHub Actions が LuaLaTeX で CV を作ってサイトと一緒に公開します（`public/cv/` は git には入れません）。

手元で作るとき：

```sh
pnpm cv   # cv/build/ に .tex を書き、public/cv/cv-ja.pdf と cv-en.pdf を作る
```

LuaLaTeX がなければ .tex だけ書いて終わります。日本語版には luatexja（Ubuntu では texlive-lang-japanese）が要ります。
