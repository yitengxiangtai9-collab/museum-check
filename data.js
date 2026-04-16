/**
 * あつまれどうぶつの森 博物館データ
 *
 * 使い方:
 *   museum_check.html に以下を追加して読み込む
 *   <script src="data.js"></script>
 *
 * データ形式:
 *   const museumData = [ {...}, {...}, ... ]
 *   各オブジェクトのプロパティ:
 *     id        … 保存キー（LocalStorage で使う一意な文字列）
 *     name      … 日本語名
 *     category  … カテゴリ（"fish" / "bug" / "seafood" / "fossil" / "art"）
 *     location  … 生息場所
 *     months    … 出現月（北半球）
 *     time      … 出現時間帯
 *     price     … 売値（ベル）
 *     image     … サムネイル画像URL（ダミー画像。後で差し替えてください）
 *
 * 現在のデータ:
 *   魚 80種（川 46種 ＋ 海 34種）
 *   ※ 虫・海の幸・化石・美術品は次のステップで追加予定
 */

var museumData = [

  /* =============================================
     魚（全80種）― 北半球の情報
     image は placehold.jp のダミー画像です。
     後で実際の画像 URL に差し替えてください。
     例: image: "images/tanago.jpg"
  ============================================= */

  /* ---------- 川・池・山の川（46種） ---------- */

  // No.1
  {
    id: "fish-001",
    name: "タナゴ",
    category: "fish",
    location: "川",
    months: "4〜8月",
    time: "終日",
    price: 900,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.2
  {
    id: "fish-002",
    name: "オイカワ",
    category: "fish",
    location: "川",
    months: "4〜11月",
    time: "終日",
    price: 900,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.3
  {
    id: "fish-003",
    name: "フナ",
    category: "fish",
    location: "川",
    months: "年中",
    time: "終日",
    price: 900,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.4
  {
    id: "fish-004",
    name: "ウグイ",
    category: "fish",
    location: "川",
    months: "3〜11月",
    time: "終日",
    price: 200,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.5
  {
    id: "fish-005",
    name: "コイ",
    category: "fish",
    location: "池",
    months: "年中",
    time: "終日",
    price: 4000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.6
  {
    id: "fish-006",
    name: "ニシキゴイ",
    category: "fish",
    location: "池",
    months: "1〜3月・9〜11月",
    time: "終日",
    price: 4000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.7
  {
    id: "fish-007",
    name: "キンギョ",
    category: "fish",
    location: "池",
    months: "年中",
    time: "終日",
    price: 1300,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.8
  {
    id: "fish-008",
    name: "デメキン",
    category: "fish",
    location: "池",
    months: "年中",
    time: "終日",
    price: 1300,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.9
  {
    id: "fish-009",
    name: "メダカ",
    category: "fish",
    location: "池",
    months: "4〜8月",
    time: "終日",
    price: 300,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.10
  {
    id: "fish-010",
    name: "ザリガニ",
    category: "fish",
    location: "川",
    months: "4〜9月",
    time: "終日",
    price: 200,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.11
  {
    id: "fish-011",
    name: "スッポン",
    category: "fish",
    location: "川・池",
    months: "8〜9月",
    time: "終日",
    price: 3750,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.12
  {
    id: "fish-012",
    name: "オタマジャクシ",
    category: "fish",
    location: "池",
    months: "3〜7月",
    time: "終日",
    price: 100,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.13
  {
    id: "fish-013",
    name: "カエル",
    category: "fish",
    location: "池",
    months: "5〜8月",
    time: "終日",
    price: 120,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.14
  {
    id: "fish-014",
    name: "ドンコ",
    category: "fish",
    location: "川",
    months: "7〜11月",
    time: "終日",
    price: 4000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.15
  {
    id: "fish-015",
    name: "ドジョウ",
    category: "fish",
    location: "川",
    months: "3〜5月",
    time: "終日",
    price: 300,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.16
  {
    id: "fish-016",
    name: "ナマズ",
    category: "fish",
    location: "川・池",
    months: "5〜10月",
    time: "16時〜9時",
    price: 800,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.17
  {
    id: "fish-017",
    name: "ライギョ",
    category: "fish",
    location: "池",
    months: "6〜8月",
    time: "9時〜18時",
    price: 5500,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.18
  {
    id: "fish-018",
    name: "ブルーギル",
    category: "fish",
    location: "川",
    months: "年中",
    time: "9時〜16時",
    price: 120,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.19
  {
    id: "fish-019",
    name: "イエローパーチ",
    category: "fish",
    location: "川",
    months: "10〜3月",
    time: "終日",
    price: 300,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.20
  {
    id: "fish-020",
    name: "ブラックバス",
    category: "fish",
    location: "川",
    months: "年中",
    time: "終日",
    price: 400,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.21
  {
    id: "fish-021",
    name: "パイク",
    category: "fish",
    location: "川",
    months: "9〜12月",
    time: "終日",
    price: 1800,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.22
  {
    id: "fish-022",
    name: "ワカサギ",
    category: "fish",
    location: "川河口",
    months: "12〜2月",
    time: "終日",
    price: 300,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.23
  {
    id: "fish-023",
    name: "アユ",
    category: "fish",
    location: "川",
    months: "7〜9月",
    time: "終日",
    price: 900,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.24
  {
    id: "fish-024",
    name: "ヤマメ",
    category: "fish",
    location: "川",
    months: "3〜11月",
    time: "終日",
    price: 1000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.25
  {
    id: "fish-025",
    name: "オオイワナ",
    category: "fish",
    location: "山の川",
    months: "3〜9月・11月",
    time: "終日",
    price: 15000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.26
  {
    id: "fish-026",
    name: "イトウ",
    category: "fish",
    location: "山の川",
    months: "12〜2月",
    time: "15時〜9時",
    price: 10000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.27
  {
    id: "fish-027",
    name: "サケ",
    category: "fish",
    location: "川河口",
    months: "9〜11月",
    time: "終日",
    price: 700,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.28
  {
    id: "fish-028",
    name: "キングサーモン",
    category: "fish",
    location: "川河口",
    months: "9〜11月",
    time: "終日",
    price: 1800,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.29
  {
    id: "fish-029",
    name: "シャンハイガニ",
    category: "fish",
    location: "川",
    months: "9〜11月",
    time: "16時〜9時",
    price: 2000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.30
  {
    id: "fish-030",
    name: "グッピー",
    category: "fish",
    location: "川",
    months: "4〜11月",
    time: "9時〜16時",
    price: 1300,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.31
  {
    id: "fish-031",
    name: "ドクターフィッシュ",
    category: "fish",
    location: "川",
    months: "6〜9月",
    time: "9時〜16時",
    price: 1500,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.32
  {
    id: "fish-032",
    name: "エンゼルフィッシュ",
    category: "fish",
    location: "川",
    months: "5〜10月",
    time: "16時〜9時",
    price: 3000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.33
  {
    id: "fish-033",
    name: "ネオンテトラ",
    category: "fish",
    location: "川",
    months: "4〜11月",
    time: "9時〜16時",
    price: 500,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.34
  {
    id: "fish-034",
    name: "ピラニア",
    category: "fish",
    location: "川",
    months: "6〜9月",
    time: "9時〜16時・21時〜4時",
    price: 2500,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.35
  {
    id: "fish-035",
    name: "アロワナ",
    category: "fish",
    location: "川",
    months: "6〜9月",
    time: "16時〜9時",
    price: 10000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.36
  {
    id: "fish-036",
    name: "ドラド",
    category: "fish",
    location: "川",
    months: "6〜9月",
    time: "4時〜21時",
    price: 15000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.37
  {
    id: "fish-037",
    name: "ガー",
    category: "fish",
    location: "池",
    months: "6〜9月",
    time: "16時〜9時",
    price: 6000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.38
  {
    id: "fish-038",
    name: "ピラルク",
    category: "fish",
    location: "川",
    months: "6〜9月",
    time: "16時〜9時",
    price: 10000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.39
  {
    id: "fish-039",
    name: "エンドリケリー",
    category: "fish",
    location: "川",
    months: "6〜9月",
    time: "16時〜9時",
    price: 4000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.40
  {
    id: "fish-040",
    name: "チョウザメ",
    category: "fish",
    location: "川",
    months: "9〜12月",
    time: "4時〜21時",
    price: 10000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.41
  {
    id: "fish-041",
    name: "ティラピア",
    category: "fish",
    location: "川",
    months: "6〜10月",
    time: "終日",
    price: 800,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.42
  {
    id: "fish-042",
    name: "ベタ",
    category: "fish",
    location: "川",
    months: "5〜10月",
    time: "9時〜16時",
    price: 2500,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.43
  {
    id: "fish-043",
    name: "カミツキガメ",
    category: "fish",
    location: "池",
    months: "4〜10月",
    time: "9時〜18時",
    price: 5000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.44
  {
    id: "fish-044",
    name: "ゴールデントラウト",
    category: "fish",
    location: "山の川",
    months: "3〜5月・9〜11月",
    time: "16時〜9時",
    price: 15000,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.45
  {
    id: "fish-045",
    name: "レインボーフィッシュ",
    category: "fish",
    location: "川",
    months: "5〜10月",
    time: "9時〜16時",
    price: 800,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },
  // No.46
  {
    id: "fish-046",
    name: "ランチュウ",
    category: "fish",
    location: "池",
    months: "年中",
    time: "終日",
    price: 4500,
    image: "https://placehold.jp/56x56/4a90d9/ffffff/56x56.png?text=%E9%AD%9A"
  },

  /* ---------- 海（34種） ---------- */

  // No.47
  {
    id: "fish-047",
    name: "クリオネ",
    category: "fish",
    location: "海",
    months: "12〜2月",
    time: "終日",
    price: 1000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.48
  {
    id: "fish-048",
    name: "タツノオトシゴ",
    category: "fish",
    location: "海",
    months: "4〜11月",
    time: "終日",
    price: 1100,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.49
  {
    id: "fish-049",
    name: "クマノミ",
    category: "fish",
    location: "海",
    months: "4〜9月",
    time: "終日",
    price: 650,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.50
  {
    id: "fish-050",
    name: "ナンヨウハギ",
    category: "fish",
    location: "海",
    months: "4〜9月",
    time: "終日",
    price: 1000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.51
  {
    id: "fish-051",
    name: "チョウチョウウオ",
    category: "fish",
    location: "海",
    months: "4〜9月",
    time: "終日",
    price: 1000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.52
  {
    id: "fish-052",
    name: "ナポレオンフィッシュ",
    category: "fish",
    location: "海",
    months: "7〜8月",
    time: "9時〜16時",
    price: 10000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.53
  {
    id: "fish-053",
    name: "ミノカサゴ",
    category: "fish",
    location: "海",
    months: "5〜10月",
    time: "終日",
    price: 2500,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.54
  {
    id: "fish-054",
    name: "フグ",
    category: "fish",
    location: "海",
    months: "11〜2月",
    time: "終日",
    price: 5000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.55
  {
    id: "fish-055",
    name: "ハリセンボン",
    category: "fish",
    location: "海",
    months: "7〜9月",
    time: "終日",
    price: 250,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.56
  {
    id: "fish-056",
    name: "アジ",
    category: "fish",
    location: "海",
    months: "10〜3月",
    time: "終日",
    price: 150,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.57
  {
    id: "fish-057",
    name: "イシダイ",
    category: "fish",
    location: "海",
    months: "7〜9月",
    time: "終日",
    price: 5000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.58
  {
    id: "fish-058",
    name: "スズキ",
    category: "fish",
    location: "海",
    months: "年中",
    time: "終日",
    price: 2000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.59
  {
    id: "fish-059",
    name: "タイ",
    category: "fish",
    location: "海",
    months: "年中",
    time: "終日",
    price: 3000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.60
  {
    id: "fish-060",
    name: "カレイ",
    category: "fish",
    location: "海",
    months: "10〜2月",
    time: "終日",
    price: 300,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.61
  {
    id: "fish-061",
    name: "ヒラメ",
    category: "fish",
    location: "海",
    months: "10〜4月",
    time: "終日",
    price: 800,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.62
  {
    id: "fish-062",
    name: "イカ",
    category: "fish",
    location: "海",
    months: "12〜8月",
    time: "終日",
    price: 500,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.63
  {
    id: "fish-063",
    name: "ウツボ",
    category: "fish",
    location: "海",
    months: "8〜10月",
    time: "終日",
    price: 2000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.64
  {
    id: "fish-064",
    name: "ハナヒゲウツボ",
    category: "fish",
    location: "海",
    months: "8〜10月",
    time: "終日",
    price: 2000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.65
  {
    id: "fish-065",
    name: "チョウチンアンコウ",
    category: "fish",
    location: "海",
    months: "11〜3月",
    time: "21時〜4時",
    price: 2500,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.66
  {
    id: "fish-066",
    name: "マグロ",
    category: "fish",
    location: "海",
    months: "11〜4月",
    time: "終日",
    price: 10000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.67
  {
    id: "fish-067",
    name: "カジキ",
    category: "fish",
    location: "海",
    months: "7〜9月",
    time: "終日",
    price: 10000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.68
  {
    id: "fish-068",
    name: "ロウニンアジ",
    category: "fish",
    location: "海",
    months: "5〜10月",
    time: "終日",
    price: 4500,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.69
  {
    id: "fish-069",
    name: "エイ",
    category: "fish",
    location: "海",
    months: "8〜11月",
    time: "終日",
    price: 3000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.70
  {
    id: "fish-070",
    name: "マンボウ",
    category: "fish",
    location: "海",
    months: "11〜3月",
    time: "4時〜21時",
    price: 4000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.71
  {
    id: "fish-071",
    name: "シュモクザメ",
    category: "fish",
    location: "海",
    months: "6〜9月",
    time: "終日",
    price: 8000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.72
  {
    id: "fish-072",
    name: "サメ",
    category: "fish",
    location: "海",
    months: "6〜9月",
    time: "16時〜9時",
    price: 15000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.73
  {
    id: "fish-073",
    name: "ノコギリザメ",
    category: "fish",
    location: "海",
    months: "6〜9月",
    time: "16時〜9時",
    price: 12000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.74
  {
    id: "fish-074",
    name: "ジンベエザメ",
    category: "fish",
    location: "海",
    months: "6〜9月",
    time: "終日",
    price: 13000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.75
  {
    id: "fish-075",
    name: "リュウグウノツカイ",
    category: "fish",
    location: "海",
    months: "12〜5月",
    time: "21時〜4時",
    price: 9000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.76
  {
    id: "fish-076",
    name: "シーラカンス",
    category: "fish",
    location: "海（雨の日のみ）",
    months: "年中",
    time: "16時〜9時",
    price: 15000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.77
  {
    id: "fish-077",
    name: "アンチョビ",
    category: "fish",
    location: "海",
    months: "4〜9月",
    time: "終日",
    price: 200,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.78
  {
    id: "fish-078",
    name: "シイラ",
    category: "fish",
    location: "海",
    months: "5〜10月",
    time: "終日",
    price: 6000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.79
  {
    id: "fish-079",
    name: "コバンザメ",
    category: "fish",
    location: "海",
    months: "6〜9月",
    time: "終日",
    price: 1000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },
  // No.80
  {
    id: "fish-080",
    name: "デメニギス",
    category: "fish",
    location: "海",
    months: "年中",
    time: "21時〜4時",
    price: 8000,
    image: "https://placehold.jp/56x56/1a5fa3/ffffff/56x56.png?text=%E6%B5%B7%E9%AD%9A"
  },

  /* =============================================
     虫（全80種）― 北半球の情報
  ============================================= */

  // No.1
  {
    id: "bug-001",
    name: "モンシロチョウ",
    category: "bug",
    location: "花の周り",
    months: "3〜6月・9〜10月",
    time: "4時〜19時",
    price: 160,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.2
  {
    id: "bug-002",
    name: "モンキチョウ",
    category: "bug",
    location: "花の周り",
    months: "3〜6月・9〜10月",
    time: "4時〜19時",
    price: 160,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.3
  {
    id: "bug-003",
    name: "アゲハチョウ",
    category: "bug",
    location: "花の周り",
    months: "3〜6月・9〜11月",
    time: "4時〜19時",
    price: 1000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.4
  {
    id: "bug-004",
    name: "カラスアゲハ",
    category: "bug",
    location: "花の周り",
    months: "3〜6月・9〜11月",
    time: "4時〜19時",
    price: 1750,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.5
  {
    id: "bug-005",
    name: "オオカバマダラ",
    category: "bug",
    location: "花の周り",
    months: "9〜11月",
    time: "4時〜17時",
    price: 500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.6
  {
    id: "bug-006",
    name: "モルフォチョウ",
    category: "bug",
    location: "花の周り",
    months: "4〜9月",
    time: "8時〜19時",
    price: 4000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.7
  {
    id: "bug-007",
    name: "ミイロタテハ",
    category: "bug",
    location: "花の周り",
    months: "3〜6月・9〜11月",
    time: "8時〜19時",
    price: 1000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.8
  {
    id: "bug-008",
    name: "アカエリトリバネアゲハ",
    category: "bug",
    location: "花の周り",
    months: "4〜9月",
    time: "8時〜19時",
    price: 2500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.9
  {
    id: "bug-009",
    name: "アレキサンドラトリバネアゲハ",
    category: "bug",
    location: "花の周り",
    months: "4〜9月",
    time: "8時〜16時",
    price: 4000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.10
  {
    id: "bug-010",
    name: "ガ",
    category: "bug",
    location: "街灯・光の周り",
    months: "年中",
    time: "19時〜4時",
    price: 130,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.11
  {
    id: "bug-011",
    name: "ヨナグニサン",
    category: "bug",
    location: "木",
    months: "3〜6月・9〜10月",
    time: "19時〜8時",
    price: 10000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.12
  {
    id: "bug-012",
    name: "ミツバチ",
    category: "bug",
    location: "花の周り",
    months: "3〜7月",
    time: "8時〜17時",
    price: 300,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.13
  {
    id: "bug-013",
    name: "ハチ",
    category: "bug",
    location: "木（揺らす）",
    months: "年中",
    time: "終日",
    price: 2500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.14
  {
    id: "bug-014",
    name: "ショウリョウバッタ",
    category: "bug",
    location: "地面",
    months: "7〜9月",
    time: "8時〜19時",
    price: 160,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.15
  {
    id: "bug-015",
    name: "トノサマバッタ",
    category: "bug",
    location: "地面",
    months: "8〜11月",
    time: "8時〜19時",
    price: 600,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.16
  {
    id: "bug-016",
    name: "イナゴ",
    category: "bug",
    location: "地面",
    months: "8〜10月",
    time: "8時〜19時",
    price: 160,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.17
  {
    id: "bug-017",
    name: "カマキリ",
    category: "bug",
    location: "地面",
    months: "7〜11月",
    time: "8時〜17時",
    price: 400,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.18
  {
    id: "bug-018",
    name: "ハナカマキリ",
    category: "bug",
    location: "白い花の周り",
    months: "3〜11月",
    time: "8時〜17時",
    price: 1000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.19
  {
    id: "bug-019",
    name: "アブラゼミ",
    category: "bug",
    location: "木",
    months: "7〜8月",
    time: "8時〜17時",
    price: 200,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.20
  {
    id: "bug-020",
    name: "ミンミンゼミ",
    category: "bug",
    location: "木",
    months: "7〜8月",
    time: "8時〜19時",
    price: 500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.21
  {
    id: "bug-021",
    name: "クマゼミ",
    category: "bug",
    location: "木",
    months: "7〜8月",
    time: "8時〜17時",
    price: 300,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.22
  {
    id: "bug-022",
    name: "ツクツクホウシ",
    category: "bug",
    location: "木",
    months: "7〜9月",
    time: "8時〜17時",
    price: 300,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.23
  {
    id: "bug-023",
    name: "ヒグラシ",
    category: "bug",
    location: "木",
    months: "7〜8月",
    time: "17時〜8時",
    price: 500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.24
  {
    id: "bug-024",
    name: "セミのぬけがら",
    category: "bug",
    location: "木の根元",
    months: "7〜8月",
    time: "終日",
    price: 10,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.25
  {
    id: "bug-025",
    name: "アキアカネ",
    category: "bug",
    location: "空中",
    months: "8〜10月",
    time: "8時〜19時",
    price: 80,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.26
  {
    id: "bug-026",
    name: "ギンヤンマ",
    category: "bug",
    location: "池・川周り",
    months: "5〜10月",
    time: "8時〜17時",
    price: 300,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.27
  {
    id: "bug-027",
    name: "オニヤンマ",
    category: "bug",
    location: "池・川周り",
    months: "7〜8月",
    time: "8時〜17時",
    price: 2500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.28
  {
    id: "bug-028",
    name: "アリ",
    category: "bug",
    location: "腐ったカブ・食べ物の周り",
    months: "年中",
    time: "終日",
    price: 80,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.29
  {
    id: "bug-029",
    name: "アメンボ",
    category: "bug",
    location: "池・川の水面",
    months: "3〜10月",
    time: "終日",
    price: 130,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.30
  {
    id: "bug-030",
    name: "ゲンゴロウ",
    category: "bug",
    location: "池・川",
    months: "5〜9月",
    time: "終日",
    price: 1000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.31
  {
    id: "bug-031",
    name: "カメムシ",
    category: "bug",
    location: "木・花の周り",
    months: "3〜11月",
    time: "終日",
    price: 10,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.32
  {
    id: "bug-032",
    name: "カタツムリ",
    category: "bug",
    location: "地面（雨の日）",
    months: "4〜9月",
    time: "終日",
    price: 250,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.33
  {
    id: "bug-033",
    name: "コオロギ",
    category: "bug",
    location: "地面",
    months: "9〜11月",
    time: "17時〜8時",
    price: 130,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.34
  {
    id: "bug-034",
    name: "スズムシ",
    category: "bug",
    location: "地面",
    months: "8〜9月",
    time: "17時〜8時",
    price: 430,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.35
  {
    id: "bug-035",
    name: "キリギリス",
    category: "bug",
    location: "地面",
    months: "7〜9月",
    time: "9時〜17時",
    price: 160,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.36
  {
    id: "bug-036",
    name: "オケラ",
    category: "bug",
    location: "地面（シャベルで掘る）",
    months: "11〜5月",
    time: "17時〜8時",
    price: 500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.37
  {
    id: "bug-037",
    name: "コノハムシ",
    category: "bug",
    location: "木",
    months: "7〜9月",
    time: "終日",
    price: 600,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.38
  {
    id: "bug-038",
    name: "ナナフシ",
    category: "bug",
    location: "木",
    months: "7〜11月",
    time: "7時〜21時",
    price: 600,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.39
  {
    id: "bug-039",
    name: "ミノムシ",
    category: "bug",
    location: "木",
    months: "10〜2月",
    time: "終日",
    price: 600,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.40
  {
    id: "bug-040",
    name: "テントウムシ",
    category: "bug",
    location: "花の周り",
    months: "3〜6月・10月",
    time: "8時〜18時",
    price: 200,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.41
  {
    id: "bug-041",
    name: "バイオリンムシ",
    category: "bug",
    location: "木の根元",
    months: "5〜8月",
    time: "終日",
    price: 450,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.42
  {
    id: "bug-042",
    name: "ゴマダラカミキリ",
    category: "bug",
    location: "木の切り株",
    months: "7〜8月",
    time: "終日",
    price: 600,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.43
  {
    id: "bug-043",
    name: "ハンミョウ",
    category: "bug",
    location: "海辺",
    months: "3〜10月",
    time: "8時〜19時",
    price: 1500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.44
  {
    id: "bug-044",
    name: "フンコロガシ",
    category: "bug",
    location: "地面",
    months: "年中",
    time: "終日",
    price: 3000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.45
  {
    id: "bug-045",
    name: "フナムシ",
    category: "bug",
    location: "岩・海辺",
    months: "年中",
    time: "終日",
    price: 200,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.46
  {
    id: "bug-046",
    name: "ヤドカリ",
    category: "bug",
    location: "ヤシの実",
    months: "年中",
    time: "終日",
    price: 1000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.47
  {
    id: "bug-047",
    name: "オオセンチコガネ",
    category: "bug",
    location: "地面（腐ったカブ周り）",
    months: "年中",
    time: "終日",
    price: 10000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.48
  {
    id: "bug-048",
    name: "プラチナコガネ",
    category: "bug",
    location: "地面",
    months: "4〜8月",
    time: "終日",
    price: 4000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.49
  {
    id: "bug-049",
    name: "タマムシ",
    category: "bug",
    location: "木",
    months: "4〜8月",
    time: "8時〜17時",
    price: 2500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.50
  {
    id: "bug-050",
    name: "ミヤマクワガタ",
    category: "bug",
    location: "木",
    months: "7〜8月",
    time: "19時〜8時",
    price: 2000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AF%E3%83%AF"
  },
  // No.51
  {
    id: "bug-051",
    name: "ノコギリクワガタ",
    category: "bug",
    location: "木",
    months: "7〜8月",
    time: "19時〜8時",
    price: 2000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AF%E3%83%AF"
  },
  // No.52
  {
    id: "bug-052",
    name: "オオクワガタ",
    category: "bug",
    location: "木",
    months: "7〜8月",
    time: "23時〜8時",
    price: 12000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AF%E3%83%AF"
  },
  // No.53
  {
    id: "bug-053",
    name: "ニジイロクワガタ",
    category: "bug",
    location: "ヤシの木",
    months: "4〜9月",
    time: "8時〜17時",
    price: 6000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AF%E3%83%AF"
  },
  // No.54
  {
    id: "bug-054",
    name: "ホソアカクワガタ",
    category: "bug",
    location: "ヤシの木",
    months: "4〜9月",
    time: "19時〜8時",
    price: 6000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AF%E3%83%AF"
  },
  // No.55
  {
    id: "bug-055",
    name: "オウゴンオニクワガタ",
    category: "bug",
    location: "ヤシの木",
    months: "4〜9月",
    time: "17時〜8時",
    price: 6000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AF%E3%83%AF"
  },
  // No.56
  {
    id: "bug-056",
    name: "カブトムシ",
    category: "bug",
    location: "木",
    months: "7〜8月",
    time: "23時〜8時",
    price: 1350,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AB%E3%83%96"
  },
  // No.57
  {
    id: "bug-057",
    name: "コーカサスオオカブト",
    category: "bug",
    location: "ヤシの木",
    months: "7〜9月",
    time: "17時〜8時",
    price: 8000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AB%E3%83%96"
  },
  // No.58
  {
    id: "bug-058",
    name: "ゾウカブト",
    category: "bug",
    location: "ヤシの木",
    months: "7〜9月",
    time: "17時〜8時",
    price: 8000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AB%E3%83%96"
  },
  // No.59
  {
    id: "bug-059",
    name: "ヘラクレスオオカブト",
    category: "bug",
    location: "ヤシの木",
    months: "7〜9月",
    time: "17時〜8時",
    price: 12000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AB%E3%83%96"
  },
  // No.60
  {
    id: "bug-060",
    name: "ゴライアスオオツノハナムグリ",
    category: "bug",
    location: "ヤシの木・花の周り",
    months: "4〜9月",
    time: "8時〜17時",
    price: 6000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.61
  {
    id: "bug-061",
    name: "ノミ",
    category: "bug",
    location: "住民（会話中）",
    months: "年中",
    time: "終日",
    price: 70,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.62
  {
    id: "bug-062",
    name: "ダンゴムシ",
    category: "bug",
    location: "岩（叩く）",
    months: "年中",
    time: "終日",
    price: 200,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.63
  {
    id: "bug-063",
    name: "カ",
    category: "bug",
    location: "空中",
    months: "6〜9月",
    time: "17時〜4時",
    price: 130,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.64
  {
    id: "bug-064",
    name: "ハエ",
    category: "bug",
    location: "腐ったカブ・ゴミ周り",
    months: "年中",
    time: "終日",
    price: 60,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.65
  {
    id: "bug-065",
    name: "ムカデ",
    category: "bug",
    location: "岩（叩く）",
    months: "6〜9月",
    time: "終日",
    price: 300,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.66
  {
    id: "bug-066",
    name: "クモ",
    category: "bug",
    location: "木（揺らす）",
    months: "年中",
    time: "終日",
    price: 600,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.67
  {
    id: "bug-067",
    name: "タランチュラ",
    category: "bug",
    location: "地面",
    months: "11〜4月",
    time: "19時〜4時",
    price: 8000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.68
  {
    id: "bug-068",
    name: "サソリ",
    category: "bug",
    location: "地面",
    months: "5〜10月",
    time: "19時〜4時",
    price: 8000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.69
  {
    id: "bug-069",
    name: "ホタル",
    category: "bug",
    location: "川・池周り",
    months: "6月",
    time: "19時〜4時",
    price: 300,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.70
  {
    id: "bug-070",
    name: "アオスジアゲハ",
    category: "bug",
    location: "花の周り",
    months: "4〜9月",
    time: "4時〜19時",
    price: 1000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.71
  {
    id: "bug-071",
    name: "オオゴマダラ",
    category: "bug",
    location: "花の周り",
    months: "年中",
    time: "8時〜19時",
    price: 4000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.72
  {
    id: "bug-072",
    name: "オオムラサキ",
    category: "bug",
    location: "木",
    months: "7〜8月",
    time: "8時〜17時",
    price: 3000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.73
  {
    id: "bug-073",
    name: "カナブン",
    category: "bug",
    location: "木",
    months: "4〜8月",
    time: "8時〜17時",
    price: 200,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.74
  {
    id: "bug-074",
    name: "ギラファノコギリクワガタ",
    category: "bug",
    location: "ヤシの木",
    months: "7〜8月",
    time: "17時〜8時",
    price: 12000,
    image: "https://placehold.jp/56x56/2e7d32/ffffff/56x56.png?text=%E3%82%AF%E3%83%AF"
  },
  // No.75
  {
    id: "bug-075",
    name: "ジンメンカメムシ",
    category: "bug",
    location: "松の木",
    months: "9〜10月",
    time: "7時〜20時",
    price: 1000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.76
  {
    id: "bug-076",
    name: "ニシキオオツバメガ",
    category: "bug",
    location: "木",
    months: "3〜6月・9〜10月",
    time: "19時〜8時",
    price: 3000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.77
  {
    id: "bug-077",
    name: "ホウセキゾウムシ",
    category: "bug",
    location: "木の切り株",
    months: "年中",
    time: "終日",
    price: 6000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.78
  {
    id: "bug-078",
    name: "ルリボシカミキリ",
    category: "bug",
    location: "木の切り株",
    months: "5〜8月",
    time: "終日",
    price: 2000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.79
  {
    id: "bug-079",
    name: "タガメ",
    category: "bug",
    location: "池・川",
    months: "4〜9月",
    time: "終日",
    price: 2000,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },
  // No.80
  {
    id: "bug-080",
    name: "イトトンボ",
    category: "bug",
    location: "池・川周り",
    months: "5〜10月",
    time: "8時〜17時",
    price: 500,
    image: "https://placehold.jp/56x56/66bb6a/ffffff/56x56.png?text=%E8%99%AB"
  },

  /* =============================================
     海の幸（全40種）― ダイビングで入手
  ============================================= */

  // No.1
  { id: "sea-001", name: "ワカメ",           category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 600,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.2
  { id: "sea-002", name: "ロブスター",       category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 4500,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.3
  { id: "sea-003", name: "タラバガニ",       category: "seafood", location: "海（ダイビング）", months: "11〜4月",    time: "終日",       price: 6000,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.4
  { id: "sea-004", name: "タコ",             category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 1200,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.5
  { id: "sea-005", name: "ダイオウグソクムシ", category: "seafood", location: "海（ダイビング）", months: "年中",     time: "21時〜4時",  price: 9000,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.6
  { id: "sea-006", name: "アワビ",           category: "seafood", location: "海（ダイビング）", months: "6〜1月",    time: "終日",       price: 1200,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.7
  { id: "sea-007", name: "オイスター",       category: "seafood", location: "海（ダイビング）", months: "9〜2月",    time: "終日",       price: 1100,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.8
  { id: "sea-008", name: "ナマコ",           category: "seafood", location: "海（ダイビング）", months: "11〜4月",   time: "終日",       price: 500,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.9
  { id: "sea-009", name: "アコヤガイ",       category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 2000,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.10
  { id: "sea-010", name: "イソギンチャク",   category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 500,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.11
  { id: "sea-011", name: "カブトガニ",       category: "seafood", location: "海（ダイビング）", months: "3〜7月",    time: "21時〜8時",  price: 2500,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.12
  { id: "sea-012", name: "ズワイガニ",       category: "seafood", location: "海（ダイビング）", months: "11〜4月",   time: "終日",       price: 2000,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.13
  { id: "sea-013", name: "クルマエビ",       category: "seafood", location: "海（ダイビング）", months: "4〜9月",    time: "終日",       price: 1400,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.14
  { id: "sea-014", name: "アマエビ",         category: "seafood", location: "海（ダイビング）", months: "12〜4月",   time: "終日",       price: 1300,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.15
  { id: "sea-015", name: "オウムガイ",       category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 1800,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.16
  { id: "sea-016", name: "サザエ",           category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 1000,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.17
  { id: "sea-017", name: "ウミウシ",         category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 600,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.18
  { id: "sea-018", name: "チンアナゴ",       category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 600,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.19
  { id: "sea-019", name: "ヒラムシ",         category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 700,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.20
  { id: "sea-020", name: "ウミブドウ",       category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 900,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.21
  { id: "sea-021", name: "フジツボ",         category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 600,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.22
  { id: "sea-022", name: "ホタルイカ",       category: "seafood", location: "海（ダイビング）", months: "3〜6月",    time: "21時〜4時",  price: 1400,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.23
  { id: "sea-023", name: "ガザミ",           category: "seafood", location: "海（ダイビング）", months: "6〜11月",   time: "終日",       price: 2200,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.24
  { id: "sea-024", name: "コウモリダコ",     category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 8000,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.25
  { id: "sea-025", name: "ヒトデ",           category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 500,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.26
  { id: "sea-026", name: "オオシャコガイ",   category: "seafood", location: "海（ダイビング）", months: "4〜9月",    time: "終日",       price: 2000,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.27
  { id: "sea-027", name: "ホヤ",             category: "seafood", location: "海（ダイビング）", months: "3〜8月",    time: "21時〜4時",  price: 9000,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.28
  { id: "sea-028", name: "ミズクラゲ",       category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 600,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.29
  { id: "sea-029", name: "メンダコ",         category: "seafood", location: "海（ダイビング）", months: "9〜2月",    time: "終日",       price: 10000, image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.30
  { id: "sea-030", name: "パイプウニ",       category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 500,   image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.31
  { id: "sea-031", name: "バイガイ",         category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 1000,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.32
  { id: "sea-032", name: "センジュナマコ",   category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 1100,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.33
  { id: "sea-033", name: "イセエビ",         category: "seafood", location: "海（ダイビング）", months: "4〜12月",   time: "21時〜8時",  price: 2500,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.34
  { id: "sea-034", name: "ダンジネスクラブ", category: "seafood", location: "海（ダイビング）", months: "11〜5月",   time: "終日",       price: 1900,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.35
  { id: "sea-035", name: "カイロウドウケツ", category: "seafood", location: "海（ダイビング）", months: "10〜2月",   time: "終日",       price: 15000, image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.36
  { id: "sea-036", name: "ムールガイ",       category: "seafood", location: "海（ダイビング）", months: "6〜12月",   time: "終日",       price: 1500,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.37
  { id: "sea-037", name: "しんじゅ",         category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 10000, image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.38
  { id: "sea-038", name: "シャコ",           category: "seafood", location: "海（ダイビング）", months: "4〜8月",    time: "終日",       price: 1600,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.39
  { id: "sea-039", name: "タカアシガニ",     category: "seafood", location: "海（ダイビング）", months: "3〜5月",    time: "16時〜9時",  price: 15000, image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },
  // No.40
  { id: "sea-040", name: "ホタテ",           category: "seafood", location: "海（ダイビング）", months: "年中",       time: "終日",       price: 1200,  image: "https://placehold.jp/56x56/0097a7/ffffff/56x56.png?text=%E6%B5%B7" },

  /* =============================================
     化石（全73種）― 地面の亀裂をスコップで発掘
  ============================================= */

  // --- 複数部位の恐竜・古生物 ---
  { id: "fos-001", name: "アンキロサウルスのあたま",       category: "fossil", price: 3500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-002", name: "アンキロサウルスのからだ",       category: "fossil", price: 3000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-003", name: "アンキロサウルスのしっぽ",       category: "fossil", price: 2500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-004", name: "アーケロンのあたま",             category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-005", name: "アーケロンのからだ",             category: "fossil", price: 3500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-006", name: "メガセロプスのあたま",           category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-007", name: "メガセロプスのからだ",           category: "fossil", price: 3500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-008", name: "メガセロプスのしっぽ",           category: "fossil", price: 3000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-009", name: "ディメトロドンのあたま",         category: "fossil", price: 5500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-010", name: "ディメトロドンのからだ",         category: "fossil", price: 5000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-011", name: "イグアノドンのあたま",           category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-012", name: "イグアノドンのからだ",           category: "fossil", price: 3500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-013", name: "イグアノドンのしっぽ",           category: "fossil", price: 3000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-014", name: "オフタルモサウルスのあたま",     category: "fossil", price: 2500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-015", name: "オフタルモサウルスのからだ",     category: "fossil", price: 2000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-016", name: "マンモスのあたま",               category: "fossil", price: 3000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-017", name: "マンモスのからだ",               category: "fossil", price: 2500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-018", name: "パキケファロのあたま",           category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-019", name: "パキケファロのからだ",           category: "fossil", price: 3500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-020", name: "パラサウロロフスのあたま",       category: "fossil", price: 3500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-021", name: "パラサウロロフスのからだ",       category: "fossil", price: 3000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-022", name: "パラサウロロフスのしっぽ",       category: "fossil", price: 2500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-023", name: "プテラノドンのあたま",           category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-024", name: "プテラノドンのうよく",           category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-025", name: "プテラノドンのさよく",           category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-026", name: "ディノニクスのあたま",           category: "fossil", price: 3000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-027", name: "ディノニクスのしっぽ",           category: "fossil", price: 2500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-028", name: "スミロドンのあたま",             category: "fossil", price: 2500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-029", name: "スミロドンのからだ",             category: "fossil", price: 2000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-030", name: "ディプロドクスのあたま",         category: "fossil", price: 5000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-031", name: "ディプロドクスのくび",           category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-032", name: "ディプロドクスのむね",           category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-033", name: "ディプロドクスのこし",           category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-034", name: "ディプロドクスのしっぽ",         category: "fossil", price: 5000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-035", name: "ディプロドクスのしっぽのさき",   category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-036", name: "スピノサウルスのあたま",         category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-037", name: "スピノサウルスのからだ",         category: "fossil", price: 3000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-038", name: "スピノサウルスのしっぽ",         category: "fossil", price: 2500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-039", name: "ステゴサウルスのあたま",         category: "fossil", price: 5000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-040", name: "ステゴサウルスのからだ",         category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-041", name: "ステゴサウルスのしっぽ",         category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-042", name: "フタバサウルスのあたま",         category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-043", name: "フタバサウルスのからだ",         category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-044", name: "フタバサウルスのしっぽ",         category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-045", name: "Tレックスのあたま",              category: "fossil", price: 6000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-046", name: "Tレックスのからだ",              category: "fossil", price: 5500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-047", name: "Tレックスのしっぽ",              category: "fossil", price: 5000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-048", name: "トリケラトプスのあたま",         category: "fossil", price: 5500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-049", name: "トリケラトプスのからだ",         category: "fossil", price: 5000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-050", name: "トリケラトプスのしっぽ",         category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-051", name: "ブラキオサウルスのあたま",       category: "fossil", price: 6000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-052", name: "ブラキオサウルスのむね",         category: "fossil", price: 5500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-053", name: "ブラキオサウルスのこし",         category: "fossil", price: 5000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-054", name: "ブラキオサウルスのしっぽ",       category: "fossil", price: 5500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-055", name: "メガロケロスのみぎはんしん",     category: "fossil", price: 5500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-056", name: "メガロケロスのひだりはんしん",   category: "fossil", price: 4000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-057", name: "ケツァルコアトルスのあたま",     category: "fossil", price: 4500, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-058", name: "ケツァルコアトルスのうよく",     category: "fossil", price: 5000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-059", name: "ケツァルコアトルスのさよく",     category: "fossil", price: 5000, image: "https://placehold.jp/56x56/8b6914/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  // --- 単体化石 ---
  { id: "fos-060", name: "コハク",               category: "fossil", price: 1200, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-061", name: "アンモナイト",         category: "fossil", price: 1100, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-062", name: "ウンコのかせき",       category: "fossil", price: 1100, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-063", name: "しそちょう",           category: "fossil", price: 1300, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-064", name: "あしあとのかせき",     category: "fossil", price: 1000, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-065", name: "アウストラロピテクス", category: "fossil", price: 1100, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-066", name: "サメのはのかせき",     category: "fossil", price: 1000, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-067", name: "さんようちゅう",       category: "fossil", price: 1300, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-068", name: "アノマロカリス",       category: "fossil", price: 2000, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-069", name: "ダンクルオステウス",   category: "fossil", price: 3500, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-070", name: "ミロクンミンギア",     category: "fossil", price: 1500, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-071", name: "ユーステノプテロン",   category: "fossil", price: 2000, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-072", name: "アカントステガ",       category: "fossil", price: 2000, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },
  { id: "fos-073", name: "ジュラマイア",         category: "fossil", price: 1500, image: "https://placehold.jp/56x56/a0785a/ffffff/56x56.png?text=%E5%8C%96%E7%9F%B3" },

  /* =============================================
     美術品（全43種：名画30種 ＋ 彫刻13種）
     authentic … 本物の見分け方
  ============================================= */

  // --- 名画（絵画）---
  { id: "art-001", name: "アカデミックなめいが",     category: "art", authentic: "染みが少ない（偽物は染みが多い）",             image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-002", name: "あらぶるめいがのひだり",   category: "art", authentic: "炎の色が白い（偽物は赤い）",                   image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-003", name: "あらぶるめいがのみぎ",     category: "art", authentic: "炎の色が緑（偽物は赤い）",                     image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-004", name: "いいかんじのめいが",       category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-005", name: "いいめいが",               category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-006", name: "いきなめいが",             category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-007", name: "いさましいめいが",         category: "art", authentic: "おでこが見える髪型（偽物は前髪あり）",         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-008", name: "いなせなめいが",           category: "art", authentic: "睨んだ表情（偽物は複数パターンあり）",         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-009", name: "おごそかなめいが",         category: "art", authentic: "男性の右手が見える（偽物は隠れている）",       image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-010", name: "おだやかなめいが",         category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-011", name: "おちついためいが",         category: "art", authentic: "コップの牛乳が少ない（偽物は多い）",           image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-012", name: "おもしろいめいが",         category: "art", authentic: "胸に花がある（偽物はない）",                   image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-013", name: "かちのあるめいが",         category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-014", name: "きれいなめいが",           category: "art", authentic: "背景に木がある（偽物はない）",                 image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-015", name: "しずみゆくめいが",         category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-016", name: "しなやかなめいが",         category: "art", authentic: "右向き・髪留め2つ（偽物は複数パターン）",     image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-017", name: "すごいめいが",             category: "art", authentic: "帽子がある（偽物はない）",                     image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-018", name: "すてきなめいが",           category: "art", authentic: "目が開いている・イヤリング丸型（偽物は複数パターン）", image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-019", name: "すばらしいめいが",         category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-020", name: "たおやかなめいが",         category: "art", authentic: "フェレットが白い（偽物は茶色）",               image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-021", name: "たぐいまれなるめいが",     category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-022", name: "ちからづよいめいが",       category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-023", name: "ちみつなめいが",           category: "art", authentic: "色が青い（偽物は色合いが異なる）",             image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-024", name: "なぞめいためいが",         category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-025", name: "にぎやかなめいが",         category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-026", name: "ひかりのめいが",           category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-027", name: "またたくめいが",           category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-028", name: "みごとなめいが",           category: "art", authentic: "狩人が2人いる（偽物は1人）",                   image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-029", name: "ゆうめいなめいが",         category: "art", authentic: "眉毛が穏やか（偽物は眉が太い）",               image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  { id: "art-030", name: "よくみるめいが",           category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/c8964a/ffffff/56x56.png?text=%E5%90%8D%E7%94%BB" },
  // --- 彫刻 ---
  { id: "art-031", name: "いしあたまなちょうこく",   category: "art", authentic: "しかめた表情（偽物は笑顔）",                   image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-032", name: "いだいなちょうこく",       category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-033", name: "いにしえのちょうこく",     category: "art", authentic: "耳元に飾りなし（偽物はあり）",                 image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-034", name: "うつくしいちょうこく",     category: "art", authentic: "首元に飾りなし（偽物はあり）",                 image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-035", name: "こうごうしいちょうこく",   category: "art", authentic: "右足が前に出ている（偽物は左足）",             image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-036", name: "しんぴてきなちょうこく",   category: "art", authentic: "耳元に飾りなし（偽物はあり）",                 image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-037", name: "たくましいちょうこく",     category: "art", authentic: "腕に何もなし（偽物はブレスレット等あり）",     image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-038", name: "てがかりのちょうこく",     category: "art", authentic: "色が黒い（偽物は白）",                         image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-039", name: "とてつもないちょうこく",   category: "art", authentic: "蓋がない（偽物はあり）",                       image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-040", name: "なじみのあるちょうこく",   category: "art", authentic: "偽物なし（常に本物）",                         image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-041", name: "ぼせいあふれるちょうこく", category: "art", authentic: "舌が出ていない（偽物は舌が出ている）",         image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-042", name: "もののふのちょうこく",     category: "art", authentic: "持ち物なし（偽物は何か持っている）",           image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" },
  { id: "art-043", name: "りりしいちょうこく",       category: "art", authentic: "タオルのみ持っている（偽物は持ち物が違う）",   image: "https://placehold.jp/56x56/9c7a3c/ffffff/56x56.png?text=%E5%BD%AB%E5%88%BB" }

]; // museumData ここまで
// 合計: 魚80 + 虫80 + 海の幸40 + 化石73 + 美術品43 = 316種
