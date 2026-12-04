// メーカーの別名辞書（検索で、英語表記のメーカーを日本語の表記や読みでも見つけられるようにする）
// キーは製品データの maker と完全に同じ文字列。値はそのメーカーの日本語表記・読み。
// 製品ピッカーの検索は、製品名・種類・メーカー・シリーズのどれかに一致するか、
// maker がここにあって別名のどれかに検索語が含まれれば、その製品を出す。
// 別名との比較だけは、英字を小文字に・空白を除く・カタカナをひらがなにそろえてから行う（「アヌア」「あぬあ」どちらでも出る）。
// 2026-12-04：manyo に「マジョコウジョウ」を追加（ひらがなの「まじょこうじょう」で出るように）。
//             It's SKIN はデータの表記（’）に合わせて「It’S SKIN」をキーにした。
var MAKER_ALIASES = {
  "DHC": ["ディーエイチシー"],
  "SK-II": ["エスケーツー"],
  "Anua": ["アヌア"],
  "pdc": ["ピーディーシー"],
  "DEW": ["デュウ"],
  "KISOCARE": ["キソケア"],
  "SHISEIDO": ["資生堂", "シセイドウ"],
  "KANEBO": ["カネボウ"],
  "SHIRO": ["シロ"],
  "REGLAGE": ["レグラージュ"],
  "MARKS&WEB": ["マークスアンドウェブ"],
  "RMK": ["アールエムケー"],
  "SAM'U": ["サミュ"],
  "SOFINA iP": ["ソフィーナ"],
  "unlabel": ["アンレーベル"],
  "ByUR": ["バイユア"],
  "Abib": ["アビブ"],
  "CeraLabo": ["セララボ"],
  "BANOBAGI": ["バノバギ"],
  "AESTURA": ["エストラ"],
  "LIHAW": ["リハウ"],
  "FRACORA": ["フラコラ"],
  "Yunth": ["ユンス"],
  "YOLU": ["ヨル"],
  "manyo": ["魔女工場", "マニョ", "マジョコウジョウ"],
  "ONE BY KOSE": ["ワンバイコーセー", "コーセー"],
  "MISSION": ["ミッション"],
  "SHIMBI METHOD": ["シンビメソッド"],
  "ReZARD beauty": ["リザードビューティ"],
  "BIOHEAL BOH": ["バイオヒールボ"],
  "SHIRORU": ["シロル"],
  "MEGLY": ["メグリー"],
  "Biodance": ["バイオダンス"],
  "Aurelie.": ["オレリー"],
  "B.A": ["ビーエー"],
  "HAKU": ["ハク"],
  "BIJOU DE MER": ["ビジュードゥメール"],
  "Dr.Melaxin": ["ドクターメラクチン"],
  "DERMAFIRM": ["ダーマファーム"],
  "FLOWDIA": ["フローディア"],
  "Co-medical＋": ["シーオーメディカル", "コーメディカル"],
  "UIQ": ["ユイク"],
  "PAPA RECIPE": ["パパレシピ"],
  "KINS": ["キンズ"],
  "LAKOLE": ["ラコレ"],
  "milbon": ["ミルボン"],
  "CHRISTINA": ["クリスティーナ"],
  "Lekarka": ["レカルカ"],
  "TROIAREUKE": ["トロイヤルケ"],
  "SENSAI": ["センサイ"],
  "FABIUS": ["ファビウス"],
  "TOCOBO": ["トコボ"],
  "BAUM": ["バウム"],
  "ALLNA ORGANIC": ["オルナオーガニック"],
  "CHOGONGJIN": ["チョゴンジン"],
  "Genabelle": ["ジェナベール"],
  "ACTIVART": ["アクティバート"],
  "THREE": ["スリー"],
  "hadakara": ["ハダカラ"],
  "LUSH": ["ラッシュ"],
  "CHINOSHIO": ["地の塩", "チノシオ"],
  "cocone": ["ココネ"],
  "whomee": ["フーミー"],
  "MY NADESHICO": ["マイナデシコ"],
  "SPICARE": ["スピケア"],
  "HERA": ["ヘラ"],
  "TIRTIR": ["ティルティル"],
  "matsukiyo": ["マツキヨ", "マツモトキヨシ"],
  "UNLICS": ["アンリクス"],
  "Snow Fox Skincare": ["スノーフォックス"],
  "The Ordinary": ["ジオーディナリー", "オーディナリー"],
  "COSRX": ["コスアールエックス"],
  "@cosme nippon": ["アットコスメニッポン"],
  "haru": ["ハル"],
  "Off&Relax": ["オフアンドリラックス"],
  "KAMIKA": ["カミカ"],
  "MIMURA": ["ミムラ"],
  "Nature & Co": ["ネイチャーアンドコー"],
  "Red B.A": ["レッドビーエー"],
  "uka": ["ウカ"],
  "b idol": ["ビーアイドル"],
  "AYAKA": ["アヤカ"],
  "Cure": ["キュア"],
  "SKIO": ["スキオ"],
  "DR PLANT": ["ドクタープラント"],
  "It’S SKIN": ["イッツスキン"],
  "THE RETINOTIME": ["ザレチノタイム"],
  "Dr.Once": ["ドクターワンス"],
  "illuN": ["イリュン"],
  "G9 SKIN": ["ジーナインスキン"],
  "ONE STONE TWO BIRDS": ["ワンストーンツーバーズ"],
  "VT cosmetics": ["ブイティー"],
  "MIYOSHI": ["ミヨシ", "ミヨシ石鹸"],
  "APLIN": ["アプリン"],
  "ASUNE": ["アスネ"],
  "BRANCHIC": ["ブランシック"],
  "Eucerin": ["ユーセリン"],
  "NEROLILA": ["ネロリラ"],
  "ARGELAN": ["アルジェラン"],
  "BLOOMIO": ["ブルーミオ"],
  "COCOCHI": ["ココチ"],
  "M-Dear": ["エムディア"],
  "TO BI KEN": ["東美研", "トービケン"]
};

function aliasNorm(s) {
  s = String(s || "");
  if (s.normalize) s = s.normalize("NFKC");
  s = s.toLowerCase().replace(/\s+/g, "");
  return s.replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
}

var MAKER_ALIASES_NORM = (function () {
  var out = {};
  Object.keys(MAKER_ALIASES).forEach(function (k) { out[k] = MAKER_ALIASES[k].map(aliasNorm); });
  return out;
})();

// maker の別名のどれかに検索語 q が含まれていれば true（q は検索欄の文字列。どのページの正規化を通したものでもよい）
function makerAliasHit(maker, q) {
  var list = MAKER_ALIASES_NORM[maker];
  if (!list) return false;
  var nq = aliasNorm(q);
  if (!nq) return false;
  for (var i = 0; i < list.length; i++) if (list[i].indexOf(nq) !== -1) return true;
  return false;
}
