# ちどり書店 ホームページ

島根県松江市の本屋「ちどり書店」の公式ホームページです。
Next.js ＋ Tailwind CSS で作成しています。Vercel でそのまま公開できます。

---

## 文章を書き換えるには

文章やお知らせは、ほぼすべて **`data/site.ts`** の1ファイルにまとまっています。

GitHub の画面で次のように編集できます。

1. GitHub でこのリポジトリを開く
2. `data` フォルダ → `site.ts` をクリック
3. 右上の鉛筆マーク（Edit this file）をクリック
4. `"` と `"` で囲まれた文字だけを書き換える
5. 右上の緑色の「Commit changes...」→「Commit changes」をクリック

保存すると、数分で Vercel の公開ページに自動で反映されます。

| 変えたいもの | `data/site.ts` の場所 |
|---|---|
| 営業時間・定休日・駐車場・電話番号など | `shop` |
| トップのキャッチコピー | `hero` |
| ジャンルの名前・色・説明 | `genres` |
| お知らせ | `news`（新しいものを一番上に追加） |
| 新刊・店長のおすすめ | `books` |
| サービス紹介 | `services` |

> 注意：`"`（ダブルクォーテーション）や `,`（カンマ）を消してしまうと表示されなくなります。
> うまくいかないときは、GitHub の「History」から元に戻せます。

---

## 画像を差し替えるには

画像はすべて **`public/images/`** に入っています。

| ファイル | 使われている場所 |
|---|---|
| `hero.svg` | トップの大きな画像 |
| `books/book-1.svg`〜`book-6.svg` | 新刊・おすすめの表紙 |
| `ogp.png` | SNS で共有したときに表示される画像（1200×630） |

### 差し替え手順（GitHub の画面で）

1. `public/images` フォルダを開く
2. 右上の「Add file」→「Upload files」で新しい画像をアップロード
3. `data/site.ts` の画像の名前を、アップロードした名前に書き換える
   - 例：トップ画像を `hero.jpg` にした場合 → `image: "/images/hero.jpg"`
   - 例：本の表紙を `books/natsu.jpg` にした場合 → `image: "/images/books/natsu.jpg"`

写真のサイズの目安：トップ画像は横1920×縦1080程度、本の表紙は縦長（横240×縦340程度）。

---

## パソコンで動かす場合（開発者向け）

```bash
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

## 公開（Vercel）

Vercel で「Add New → Project」からこのリポジトリを Import し、「Deploy」を押すだけで公開できます（設定の変更は不要）。
