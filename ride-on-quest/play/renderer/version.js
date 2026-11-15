/* アプリの版（2026-11-12 ユーザー判断 1b：1.0.0 にせず早期版 0.9.0）。package.json の version と同じにする（tests/version.test.js がそろっているかを見る）。
   設定の窓の「出典・クレジット」の下に「Ride on Quest 0.9.0」と出す（ブラウザ版は、その下に作った版の印 build-info.js も）。変わったことは CHANGELOG.md */
// openBeta：オープンベータの間（〜2026-12-31）は、選ぶ画面の右下の版の印の前に「ベータテスト中（12/31 まで）」を出す（2026-11-15 ユーザー判断 28a。ブラウザ版だけ＝版の印 build-info.js があるとき。アプリ版には出ない）。
// 発売したら、この 1 か所を false にする
(function (root) { const RQ = root.RQ = root.RQ || {}; RQ.version = '0.9.0'; RQ.openBeta = true; })(window);
