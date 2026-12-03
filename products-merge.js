/* =====================================================================
     製品データの結合（2026-12-04）
     products.js を種類ごとのファイル（products-lotion.js など7つ）に分けたので、
     各ページは必要なファイルだけを読み込み、このファイルで PRODUCTS（1つの配列）にまとめます。

     ・読み込まれていないファイルは飛ばします（例：cleansing.html は products-cleansing.js だけ）
     ・並びは、各ファイルの *_POS（分割前の products.js での通し番号）の順。
       全ファイルを読み込むと、分割前の products.js とまったく同じ並びになります
     ・ヘアケア（products-hair.js）は、これまでどおり各ページで別に扱います（ここでは結合しません）

     読み込み順：products-*.js（必要なもの）→ products-merge.js → （products-hair.js）→ classify.js
   ===================================================================== */
var PRODUCTS = (function () {
  var parts = [];
  if (typeof PRODUCTS_LOTION !== "undefined") parts.push([PRODUCTS_LOTION, PRODUCTS_LOTION_POS]);
  if (typeof PRODUCTS_SERUM !== "undefined") parts.push([PRODUCTS_SERUM, PRODUCTS_SERUM_POS]);
  if (typeof PRODUCTS_DAILY !== "undefined") parts.push([PRODUCTS_DAILY, PRODUCTS_DAILY_POS]);
  if (typeof PRODUCTS_CARE !== "undefined") parts.push([PRODUCTS_CARE, PRODUCTS_CARE_POS]);
  if (typeof PRODUCTS_CLEANSING !== "undefined") parts.push([PRODUCTS_CLEANSING, PRODUCTS_CLEANSING_POS]);
  if (typeof PRODUCTS_SUN !== "undefined") parts.push([PRODUCTS_SUN, PRODUCTS_SUN_POS]);
  if (typeof PRODUCTS_OTHER !== "undefined") parts.push([PRODUCTS_OTHER, PRODUCTS_OTHER_POS]);
  var rows = [];
  parts.forEach(function (pp) {
    var list = pp[0], pos = pp[1];
    for (var i = 0; i < list.length; i++) rows.push([typeof pos[i] === "number" ? pos[i] : 1e15, rows.length, list[i]]);
  });
  // 通し番号の順（同じ番号や番号なしは、読み込んだ順）
  rows.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
  return rows.map(function (r) { return r[2]; });
})();
