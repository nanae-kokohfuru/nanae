/*
 * 可能性しかない！福袋 ─ 設定データ
 * 価格・日程・URL・販売状態は、ここだけを書き換えればLP全体に反映されます
 * 値を null にした項目は、ページに表示されません（未確定の情報を公開しないため）
 */
window.LP_CONFIG = {
  campaign: '可能性しかない！福袋',
  mainPrice: 18880,
  mainPriceNote: '税込・Tシャツ送料込',

  // 申込先（正規の決済ページのURL）。空のままだと　販売期間中も申込ボタンは「準備中」になり　押せません
  mainUrl: '',

  // 販売期間（日本時間）。受付開始前は「1月5日（火）朝9時　受付開始」と表示し　ボタンは押せません
  saleStartAt: '2027-01-05T09:00:00+09:00',
  saleEndAt: null,            // 終了時刻が決まったら '2027-01-23T23:59:00+09:00' のように入れる
  soldOut: false,             // Tシャツの在庫がなくなったら true にすると　申込を止めます
  saleOpenNote: '1月5日（火）朝9時　受付開始',

  // 講義
  day1: '1月25日（月）',
  day2: '1月26日（火）',
  time1: '12:00〜14:00',
  time2: '10:00〜14:00',
  archiveLimit: '2027年3月31日まで',

  // 受講生さんの感想動画（YouTube等の埋め込みURL）。決まるまで null のまま＝枠ごと非表示
  voiceVideo: null,

  // フッター
  lawUrl: 'tokusho.html',
  privacyUrl: 'privacy.html'
};
