# CV

`cv-ja.tex`（日本語）と `cv-en.tex`（英語）が CV のソースで、見た目は `cv-style.tex` で共有しています。
業績や講演を `src/data/research.js` に足したときは、ここにも同じものを足してください。

LuaLaTeX でビルドして、できた PDF を `public/cv/` にコピーするとサイトに載ります。

```sh
cd cv
lualatex cv-ja.tex && lualatex cv-en.tex
cp cv-ja.pdf cv-en.pdf ../public/cv/
```

日本語版には luatexja（TeX Live の collection-langjapanese）と原ノ味フォントが要ります。
