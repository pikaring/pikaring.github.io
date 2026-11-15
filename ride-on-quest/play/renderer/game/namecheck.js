/* 名前の確かめ（ゴースト共有サーバーと同じ決め方。server/src/validate.js の cleanName・server/src/blocklist.js）。
   2026-11-11 見直し A6：ゲームの名前の欄は何も確かめず、サーバーに断られても（422）画面に出なかった。設定の名前の欄で、同じ確かめをしてその場で知らせる。
   サーバーと食い違わないよう、tests/namecheck.test.js が両方に同じ名前を通して比べる（ここを変えたら、サーバーの側も同じに）。 */
(function (root) {
  const MAX = 8;
  const NAME_RE = /^[\p{L}\p{N}\p{M}ー・ _.'’-]+$/u;
  const LINK_RE = /[a-z0-9]\.(com|net|org|jp|io|co|me|info|xyz|ly|gg|tv|app|dev)$|[a-z0-9]\.(com|net|org|jp|io|co|me|info|xyz|ly|gg|tv|app|dev)[^a-z]|https?|www\./i;
  const ANYWHERE = [
    'しんじまえ', '死ね', '氏ね', '殺', '自殺', '強姦', '気違い',
    'ちんこ', 'ちんちん', 'まんこ', 'おっぱい', 'せっくす', 'ぽるの', 'れいぷ', 'ふぇら', 'おなに',
    'きちがい', 'がいじ', 'うんこ', 'きもい', 'うざい', 'きえろ',
    'fuck', 'shit', 'bitch', 'pussy', 'hitler', 'nigg', 'cunt', 'whore', 'asshole',
  ];
  const EXACT = [
    'しね', 'しんで', '死んで', 'ころす', 'ころせ', 'ころして', 'じさつ', 'ばくだん', 'えろ',
    'ばか', 'あほ', 'くそ', 'うんち', 'ぶす', 'でぶ', 'はげ', 'かす', 'ごみ', 'ちょん',
    'dick', 'cock', 'sex', 'nazi', 'rape', 'porn', 'fag',
  ];
  const norm = s => String(s).normalize('NFKC').toLowerCase()
    .replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/[\s_\-・ー.,!！?？*'’]/g, '');
  const NA = ANYWHERE.map(norm), NE = new Set(EXACT.map(norm));
  const isBad = name => { const n = norm(name); return NE.has(n) || NA.some(w => w && n.includes(w)); };
  // → { ok: true, name（正規化した名前）} | { ok: false, code: 'empty'|'long'|'chars'|'bad' }（サーバーの name・name_bad に当たる）
  function check(raw) {
    const name = String(raw == null ? '' : raw).normalize('NFKC').replace(/\s+/g, ' ').trim(), len = [...name].length;
    if (len < 1) return { ok: false, code: 'empty' };
    if (len > MAX) return { ok: false, code: 'long' };
    if (!NAME_RE.test(name) || LINK_RE.test(name)) return { ok: false, code: 'chars' };
    if (isBad(name)) return { ok: false, code: 'bad' };
    return { ok: true, name };
  }
  const api = { MAX, check };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.RQ = root.RQ || {}).nameCheck = api;
})(typeof window !== 'undefined' ? window : globalThis);
