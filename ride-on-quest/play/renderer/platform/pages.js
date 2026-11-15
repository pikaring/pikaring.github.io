/* ゲームの中から開く外のページ（2026-11-12 売る前の見直し B4・H2）。決まった URL だけを、キーで開く（RQ.platform.openPage(key)）。
   ブラウザ版は新しいタブ、アプリ版は外のブラウザ（main/main.js の open-page。同じ表を main にも持ち、tests/pages.test.js でそろっているかを見る）。
   紹介ページ（docs/site/ride-on-quest/）は本番の置き直しで ride-on-quest.pages.dev の一番上に出るので、そちらにそろえる（2026-11-11 窓口） */
(function (root) {
  const PAGES = {
    // Strava の説明の終わりに入れる、ブラウザでそのまま遊べるページ（2026-11-15 試走 U6：ユーザー「オープンベータが始まったら、説明書きの下にある、リンク先の方からそのままブラウザで開けるようなテスターページへの直接のリンクにして」）。
    // 紹介ページを通らず、置きかえ（meta refresh）も無く、ゲームがすぐ開く本番の名前。発売のときに紹介ページへ戻すなら、ここ 1 か所
    play: 'https://ride-on-quest.pages.dev/renderer/index.html',
    guide: 'https://ride-on-quest.pages.dev/guide/battle.html',     // 遊び方（読み物の「戦闘のしくみ」。ユーザー判断 5a）
    privacy: 'https://ride-on-quest.pages.dev/privacy-game.html',   // プライバシーポリシー
    terms: 'https://ride-on-quest.pages.dev/terms.html',            // 利用規約（英語は同じページの中で切り替え）
    reportX: 'https://x.com/RideOnQuest',   // 不具合の報告：X の @RideOnQuest（2026-11-15 ユーザー「不具合報告はrideonquestのxで受付」）
    report: 'https://docs.google.com/forms/d/e/1FAIpQLScD1JQVA3BdYD-kF-de_E3AjILoVykNwT_ykiBYCk6rzO0mAQ/viewform',   // 不具合の報告のフォーム（Google フォーム。日英の併記。11a。2026-11-15 ユーザー「Googleフォームの受付も残して」で、X と 2 つに）
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = PAGES;
  else (root.RQ = root.RQ || {}).pages = PAGES;
})(typeof window !== 'undefined' ? window : globalThis);
