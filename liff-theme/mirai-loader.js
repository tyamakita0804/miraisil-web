/* 「作っている間」の絵（2026-12-01）。mirai-loader.css と組で使う。
   MiraiLoader.make() で絵の要素を返す。make({small:true}) で小さめ（鑑定書など）。どの画面でも同じ形（大切な日・日付指定・鑑定書・登録）。 */
(function(){
  var STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10 0c.9 5.2 4.8 9.1 10 10-5.2.9-9.1 4.8-10 10-.9-5.2-4.8-9.1-10-10C5.2 9.1 9.1 5.2 10 0z"/></svg>';
  // またたく星（位置・大きさ・遅れ・白か金か）
  var TW = [[34,56,12,0,0],[208,44,15,.7,1],[228,138,10,1.3,0],[22,160,13,1.9,1],[70,218,10,.4,0],
            [186,214,12,1.1,1],[126,18,10,1.6,0],[52,104,8,2.2,1],[214,92,8,.2,0]];
  function orbit(front){
    return '<div class="ml-orbit' + (front ? ' ml-front' : '') + '"><div class="ml-ring"></div><div class="ml-spin"><span class="ml-os">' + STAR + '</span></div></div>';
  }
  window.MiraiLoader = { make: function(opt){
    var d = document.createElement("div"); d.className = "mloader" + (opt && opt.small ? " ml-sm" : ""); d.setAttribute("aria-hidden", "true");
    var h = '<div class="ml-sky"></div>';
    TW.forEach(function(t){
      h += '<span class="ml-tw' + (t[4] ? ' ml-w' : '') + '" style="left:' + t[0] + 'px;top:' + t[1] + 'px;width:' + t[2] + 'px;height:' + t[2] + 'px;animation-delay:' + t[3] + 's">' + STAR + '</span>';
    });
    h += orbit(false) + '<img class="ml-mirai" src="/liff-theme/mirai-float.png" alt="">' + orbit(true);
    d.innerHTML = h; return d;
  },
  // 文字列で組み立てる画面（登録の画面）用
  html: function(opt){ return this.make(opt).outerHTML; } };
})();
