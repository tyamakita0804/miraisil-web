/* LINE の中で古い画面が残らないようにする（2026-12-14 夜 てつさん指示）。
   LINE は、いったん閉じた画面を読み直さずにそのまま戻すことがある（作り直す前の運勢カレンダーが出た）。
   開いたときにこのページの中身の印（短いハッシュ）を覚え、画面に戻ってきたときにサイトの今のページと比べて、
   中身が変わっていたら1回だけ読み直す。サイトは公開のたびに全ページの更新時刻が変わるので、時刻では比べない
   （毎晩の絵の公開で読み直さないため）。同じ版で2回は読み直さない。通信が失敗したら何もしない。 */
(function () {
  if (!window.fetch) return;
  var mine = null, busy = false, last = 0;
  function hash(t) { var h = 5381; for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return t.length + ":" + h; }
  function now() { return fetch(location.pathname + "?fresh=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.text().then(hash) : null; }); }
  function reload(h) {
    var key = "fresh:" + location.pathname + ":" + h;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch (e) { return; }
    var q = location.search.replace(/([?&])v=\d+(&|$)/, "$1").replace(/[?&]$/, "");
    location.replace(location.pathname + q + (q ? "&" : "?") + "v=" + Date.now() + location.hash);
  }
  function check() {
    if (busy || !mine || document.visibilityState !== "visible") return;
    if (Date.now() - last < 15000) return;   // 続けて何度も確かめない
    busy = true; last = Date.now();
    now().then(function (h) { if (h && h !== mine) reload(h); }).catch(function () {}).then(function () { busy = false; });
  }
  now().then(function (h) { mine = h; last = Date.now(); }).catch(function () {});   // 開いたときの版（開くときは毎回新しいページを読んでいる）
  document.addEventListener("visibilitychange", check);
  window.addEventListener("pageshow", function (e) { if (e.persisted) { last = 0; check(); } });
})();
