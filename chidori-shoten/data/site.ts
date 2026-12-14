// =====================================================================
//  ちどり書店 ホームページの文章・データ
//  ---------------------------------------------------------------------
//  このファイルを書き換えると、ホームページの内容が変わります。
//  「" "」（ダブルクォーテーション）で囲まれた文字だけを書き換えてください。
// =====================================================================

// ---------------------------------------------------------------------
//  店舗情報
// ---------------------------------------------------------------------
export const shop = {
  name: "ちどり書店",
  postalCode: "〒690-0877",
  address: "島根県松江市春日町344-2",
  tel: "0852-21-7155",
  fax: "0852-27-6917",
  email: "info@chidori-printing.com",
  url: "https://www.chidori-printing.com/",
  // ▼ 決まったら書き換えてください
  hours: "〇〇:〇〇〜〇〇:〇〇",
  holiday: "〇曜日",
  parking: "〇台（仮）",
};

// ---------------------------------------------------------------------
//  メニュー
// ---------------------------------------------------------------------
export const navItems = [
  { href: "#news", label: "お知らせ" },
  { href: "#genres", label: "ジャンル" },
  { href: "#books", label: "新刊・おすすめ" },
  { href: "#services", label: "サービス" },
  { href: "#access", label: "店舗案内" },
  { href: "#contact", label: "お問い合わせ" },
];


// ---------------------------------------------------------------------
//  トップの大きな画像まわり
// ---------------------------------------------------------------------
export const hero = {
  catchcopy: "一冊との出会いを、\n松江から。",
  lead: "島根県松江市春日町の本屋さん。\n読みたい本が、きっと見つかります。",
  // 画像を差し替えるときは public/images/ に同じ名前で上書きしてください
  image: "/images/hero.svg",
};

// ---------------------------------------------------------------------
//  ジャンル（本の分類）
//  color：ジャンルの色　dark：文字やアイコン用の濃い色
//  icon：使えるアイコン名 → book / briefcase / baby / graduation / smile / newspaper / cooking / mountain
// ---------------------------------------------------------------------
export const genres = [
  { id: "bungei", name: "文芸・小説", color: "#2F6FD6", dark: "#1F4E9E", icon: "book", description: "話題の新刊から名作まで、心に残る物語を。" },
  { id: "business", name: "ビジネス・経済", color: "#0F8A8A", dark: "#0B6464", icon: "briefcase", description: "仕事に役立つ知識と、これからの時代を読む本。" },
  { id: "kids", name: "児童書・絵本", color: "#F2994A", dark: "#A8540F", icon: "baby", description: "親子で楽しめる絵本や、はじめての読みもの。" },
  { id: "study", name: "学習参考書・教育", color: "#27AE60", dark: "#1B7A43", icon: "graduation", description: "小学生から受験生まで、学びを応援します。" },
  { id: "comic", name: "コミック", color: "#E64980", dark: "#B02A5E", icon: "smile", description: "人気シリーズの最新刊も、いち早く。" },
  { id: "magazine", name: "雑誌", color: "#9B51E0", dark: "#6E2BB0", icon: "newspaper", description: "週刊誌・月刊誌・専門誌をそろえています。" },
  { id: "hobby", name: "趣味・実用・料理", color: "#D4A017", dark: "#8A6608", icon: "cooking", description: "暮らしを豊かにする、料理・手芸・旅の本。" },
  { id: "local", name: "郷土・島根の本", color: "#8B5E3C", dark: "#6B4429", icon: "mountain", description: "松江・島根の歴史や文化にふれる一冊を。" },
] as const;

export type GenreId = (typeof genres)[number]["id"];

// ---------------------------------------------------------------------
//  お知らせ（新しいものを上に追加してください）
// ---------------------------------------------------------------------
export const news = [
  { date: "2026.12.14", category: "お知らせ", title: "ホームページを公開しました。" },
  { date: "2026.12.10", category: "営業案内", title: "年末年始の営業時間について（仮のお知らせです）" },
  { date: "2026.12.01", category: "入荷情報", title: "新刊入荷のお知らせ（仮のお知らせです）" },
];

// ---------------------------------------------------------------------
//  新刊・店長のおすすめ（※現在はサンプルです）
//  genre には上の「ジャンル」の id を入れてください
//  表紙画像は public/images/books/ に入れて、image の名前を合わせてください
// ---------------------------------------------------------------------
export const books: {
  title: string;
  author: string;
  genre: GenreId;
  image: string;
  comment: string;
}[] = [
  { title: "書名が入ります（文芸）", author: "著者名", genre: "bungei", image: "/images/books/book-1.svg", comment: "ここに店長のひとことコメントが入ります。おすすめの理由を短く書いてください。" },
  { title: "書名が入ります（ビジネス）", author: "著者名", genre: "business", image: "/images/books/book-2.svg", comment: "ここに店長のひとことコメントが入ります。おすすめの理由を短く書いてください。" },
  { title: "書名が入ります（絵本）", author: "著者名", genre: "kids", image: "/images/books/book-3.svg", comment: "ここに店長のひとことコメントが入ります。おすすめの理由を短く書いてください。" },
  { title: "書名が入ります（コミック）", author: "著者名", genre: "comic", image: "/images/books/book-4.svg", comment: "ここに店長のひとことコメントが入ります。おすすめの理由を短く書いてください。" },
  { title: "書名が入ります（料理）", author: "著者名", genre: "hobby", image: "/images/books/book-5.svg", comment: "ここに店長のひとことコメントが入ります。おすすめの理由を短く書いてください。" },
  { title: "書名が入ります（郷土）", author: "著者名", genre: "local", image: "/images/books/book-6.svg", comment: "ここに店長のひとことコメントが入ります。おすすめの理由を短く書いてください。" },
];

// ---------------------------------------------------------------------
//  サービス紹介
//  icon：search / truck / school / card
// ---------------------------------------------------------------------
export const services = [
  { icon: "search", title: "本のお取り寄せ", description: "店頭にない本もお取り寄せできます。書名や著者名が分かればお気軽にご相談ください。" },
  { icon: "truck", title: "定期購読・雑誌の配達", description: "毎号の雑誌をお取り置き・ご自宅や職場へお届けします。買い忘れの心配がありません。" },
  { icon: "school", title: "学校・法人への納品", description: "教科書・副読本・図書館用の本や、会社でお使いの書籍をまとめて納品します。" },
  { icon: "card", title: "図書カード取り扱い", description: "図書カードのご利用・ご購入ができます。贈りものにもおすすめです。" },
];
