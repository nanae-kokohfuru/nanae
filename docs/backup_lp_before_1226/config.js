/*
 * 可能性しかない！福袋 ─ 設定データ
 * 価格・日程・URLなどは、ここだけを書き換えればLP全体に反映されます。
 * 値を null にした項目は、ページに表示されません（未確定の情報を公開しないため）。
 */
window.LP_CONFIG = {
  campaign: '可能性しかない！福袋',

  // メインの福袋
  mainName: '大吉福袋',               // 名前が決まったらここだけ変更
  mainPrice: 18880,
  mainPriceNote: '税込・Tシャツ送料込',
  mainUrl: '',                       // 購入ページのURL（未設定の間はボタンを押しても移動しません）

  // 販売期間
  saleStart: '2027年1月5日（火）',
  saleEnd: '2027年1月23日（土）',
  saleOpenNote: '1月5日（火）朝9時　受付開始',   // 販売開始前、申し込みボタンに出す一文（mainUrl を入れると消えます）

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

  payment: 'クレジットカード（1回払い・2回払い）／銀行振込',

  // フッター
  lawUrl: 'tokusho.html',                        // 特定商取引法に基づく表記
  privacyUrl: 'privacy.html'
};
