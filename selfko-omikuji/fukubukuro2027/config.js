/*
 * 可能性しかない！福袋 ─ 設定データ
 * 価格・日程・URLなどは、ここだけを書き換えればLP全体に反映されます。
 * 値を null にした項目は、ページに表示されません（未確定の情報を公開しないため）。
 */
window.LP_CONFIG = {
  campaign: '可能性しかない！福袋',

  // メインの福袋
  mainName: '大吉福袋',               // 名前が決まったらここだけ変更
  mainPrice: 15430,
  mainPriceNote: '税込・Tシャツ送料込',
  mainUrl: '',                       // MOSHの購入URL（未設定の間はボタンを押しても移動しません）

  // 販売期間
  saleStart: '2027年1月5日（火）',
  saleEnd: '2027年1月23日（土）',

  // 講義
  day1: '1月25日（月）',             // 確定
  day2: '1月26日（火）',
  time1: '12:00〜14:00',            // DAY1
  time2: '10:00〜14:00',            // DAY2（4時間ロング）
  fvDate: '1/25（月）・26（火）',        // キービジュアルの札に出す短い日付
  place: 'オンライン（Zoom）',
  archiveLimit: '2027年3月31日まで',

  // Tシャツ
  tshirtSizes: 'レディース M・L／メンズ M・L',
  tshirtShipping: '2月上旬より順次発送',
  tshirtOnly: null,                  // 例：'Tシャツは福袋の中身としてのみお届けします。単品販売はありません。'

  payment: 'クレジットカード',

  // 上位の福袋
  premiumName: '一粒万倍福袋',
  premiumPrice: 111111,
  premiumLabel: '特上',
  premiumCapNote: '先着1名さま　埋まり次第　受付終了です',
  premiumUrl: '',                    // MOSHの購入URL（MOSH側の在庫数は1。第2期を開けるときは表示と在庫を一緒に更新）

  // フッター
  lawUrl: 'tokusho.html',                        // 特定商取引法に基づく表記
  privacyUrl: 'privacy.html'
};
