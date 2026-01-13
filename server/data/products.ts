import type { Product } from "@shared/schema";

export const products: Product[] = [
  {
    asahi_id: "BEER_SUPER_DRY_24",
    name_ja: "アサヒ スーパードライ 350ml×24",
    tags: ["ビール", "パーティー", "定番", "アルコール", "大容量"],
    image_url: "https://m.media-amazon.com/images/I/81bTcMvQMnL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B0029ZFYJQ", url: "https://www.amazon.co.jp/dp/B0029ZFYJQ", price_jpy: 4765 },
      rakuten: { url: "https://item.rakuten.co.jp/soukaidrink/4901004057051/", price_jpy: 4980 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/store/h-lohaco/item/9707682/", price_jpy: 4980 }
    }
  },
  {
    asahi_id: "BEER_SUPER_DRY_6",
    name_ja: "アサヒ スーパードライ 350ml×6",
    tags: ["ビール", "パーティー", "少量", "アルコール"],
    image_url: "https://m.media-amazon.com/images/I/71oJwJfvdVL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B00H1KI5NQ", url: "https://www.amazon.co.jp/dp/B00H1KI5NQ", price_jpy: 1175 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/スーパードライ%20350ml%206/", price_jpy: 1175 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=スーパードライ%20350ml%206", price_jpy: 1175 }
    }
  },
  {
    asahi_id: "BEER_SUPER_DRY_500_24",
    name_ja: "アサヒ スーパードライ 500ml×24",
    tags: ["ビール", "業務用", "大容量", "アルコール", "居酒屋"],
    image_url: "https://m.media-amazon.com/images/I/81GvXZzRHOL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B0029ZFYJW", url: "https://www.amazon.co.jp/dp/B0029ZFYJW", price_jpy: 6480 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/スーパードライ%20500ml%2024/", price_jpy: 6680 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=スーパードライ%20500ml%2024", price_jpy: 6580 }
    }
  },
  {
    asahi_id: "BEER_MARUEV_6",
    name_ja: "アサヒ 生ビール（マルエフ）350ml×6",
    tags: ["ビール", "パーティー", "少量", "アルコール", "プレミアム"],
    image_url: "https://m.media-amazon.com/images/I/71j0cH9gTbL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B09GS4R4SK", url: "https://www.amazon.co.jp/dp/B09GS4R4SK", price_jpy: 1598 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/マルエフ%20350ml%206/", price_jpy: 1598 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=マルエフ%20350ml%206", price_jpy: 1598 }
    }
  },
  {
    asahi_id: "BEER_MARUEV_24",
    name_ja: "アサヒ 生ビール（マルエフ）350ml×24",
    tags: ["ビール", "パーティー", "定番", "アルコール", "プレミアム", "大容量"],
    image_url: "https://m.media-amazon.com/images/I/81Y7qCqsJoL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B09GS4RHMK", url: "https://www.amazon.co.jp/dp/B09GS4RHMK", price_jpy: 5280 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/マルエフ%20350ml%2024/", price_jpy: 5480 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=マルエフ%20350ml%2024", price_jpy: 5380 }
    }
  },
  {
    asahi_id: "NONALC_DRY_ZERO_24",
    name_ja: "アサヒ ドライゼロ 350ml×24",
    tags: ["ノンアル", "パーティー", "定番", "健康"],
    image_url: "https://m.media-amazon.com/images/I/71kJLd-Q4pL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B006OHKDW8", url: "https://www.amazon.co.jp/dp/B006OHKDW8", price_jpy: 2591 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/ドライゼロ%20350ml%2024/", price_jpy: 2591 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=ドライゼロ%20350ml%2024", price_jpy: 2591 }
    }
  },
  {
    asahi_id: "NONALC_DRY_ZERO_6",
    name_ja: "アサヒ ドライゼロ 350ml×6",
    tags: ["ノンアル", "少量", "健康"],
    image_url: "https://m.media-amazon.com/images/I/61WJQmOQDjL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B006OHKDX2", url: "https://www.amazon.co.jp/dp/B006OHKDX2", price_jpy: 698 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/ドライゼロ%20350ml%206/", price_jpy: 698 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=ドライゼロ%20350ml%206", price_jpy: 720 }
    }
  },
  {
    asahi_id: "NONALC_STYLE_FREE_24",
    name_ja: "アサヒ スタイルフリー 350ml×24",
    tags: ["ノンアル", "糖質ゼロ", "健康", "ダイエット"],
    image_url: "https://m.media-amazon.com/images/I/71CYqKRJ4VL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B007WZOXVS", url: "https://www.amazon.co.jp/dp/B007WZOXVS", price_jpy: 3180 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/スタイルフリー%20350ml%2024/", price_jpy: 3280 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=スタイルフリー%20350ml%2024", price_jpy: 3200 }
    }
  },
  {
    asahi_id: "WILKINSON_TANSUI_24",
    name_ja: "ウィルキンソン タンサン 500ml×24",
    tags: ["炭酸水", "割り材", "ノンアル", "パーティー"],
    image_url: "https://m.media-amazon.com/images/I/61lZpTJxE0L._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B00HWUHPJ2", url: "https://www.amazon.co.jp/dp/B00HWUHPJ2", price_jpy: 1980 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/ウィルキンソン%20タンサン%2024/", price_jpy: 2080 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=ウィルキンソン%20タンサン%2024", price_jpy: 1980 }
    }
  },
  {
    asahi_id: "WILKINSON_LEMON_24",
    name_ja: "ウィルキンソン タンサン レモン 500ml×24",
    tags: ["炭酸水", "割り材", "ノンアル", "レモン"],
    image_url: "https://m.media-amazon.com/images/I/61wS8gg2UzL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B01LYQKEO5", url: "https://www.amazon.co.jp/dp/B01LYQKEO5", price_jpy: 2080 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/ウィルキンソン%20レモン%2024/", price_jpy: 2180 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=ウィルキンソン%20レモン%2024", price_jpy: 2080 }
    }
  },
  {
    asahi_id: "AMANO_MISO_VARIETY",
    name_ja: "アマノフーズ いつものおみそ汁 バラエティ 10食",
    tags: ["アマノフーズ", "味噌汁", "ストック", "簡単", "オフィス"],
    image_url: "https://m.media-amazon.com/images/I/81EO4tnFP2L._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B09NQYS7WF", url: "https://www.amazon.co.jp/dp/B09NQYS7WF", price_jpy: 1300 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/いつものおみそしる/", price_jpy: 1300 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=いつものおみそしる", price_jpy: 1400 }
    }
  },
  {
    asahi_id: "AMANO_MISO_PREMIUM",
    name_ja: "アマノフーズ 贅沢おみそ汁 8食",
    tags: ["アマノフーズ", "味噌汁", "プレミアム", "ギフト"],
    image_url: "https://m.media-amazon.com/images/I/81gM3cCqHxL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B09NQYT8HK", url: "https://www.amazon.co.jp/dp/B09NQYT8HK", price_jpy: 1680 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/アマノフーズ%20贅沢おみそ汁/", price_jpy: 1750 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=アマノフーズ%20贅沢おみそ汁", price_jpy: 1700 }
    }
  },
  {
    asahi_id: "AMANO_CURRY_CHICKEN",
    name_ja: "アマノフーズ 野菜と鶏肉のカレー 4食",
    tags: ["アマノフーズ", "カレー", "ストック", "簡単", "ランチ"],
    image_url: "https://m.media-amazon.com/images/I/71JKkqSYn9L._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B09HHCLVZ3", url: "https://www.amazon.co.jp/dp/B09HHCLVZ3", price_jpy: 1150 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/アマノフーズ%20鶏肉%20カレー/", price_jpy: 1150 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=アマノフーズ%20鶏肉%20カレー", price_jpy: 1300 }
    }
  },
  {
    asahi_id: "AMANO_CURRY_VARIETY",
    name_ja: "アマノフーズ カレー 4種アソート 8食",
    tags: ["アマノフーズ", "カレー", "バラエティ", "ストック", "オフィス"],
    image_url: "https://m.media-amazon.com/images/I/81RJqJP5GXL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B09HHF886J", url: "https://www.amazon.co.jp/dp/B09HHF886J", price_jpy: 1500 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/アマノフーズ%20カレー%20アソート/", price_jpy: 1500 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=アマノフーズ%20カレー%20アソート", price_jpy: 1400 }
    }
  },
  {
    asahi_id: "AMANO_EGG_SOUP",
    name_ja: "アマノフーズ たまごスープ 10食",
    tags: ["アマノフーズ", "スープ", "簡単", "ストック", "朝食"],
    image_url: "https://m.media-amazon.com/images/I/71hKhCxBsJL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B0753XS44S", url: "https://www.amazon.co.jp/dp/B0753XS44S", price_jpy: 1200 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/アマノフーズ%20たまごスープ/", price_jpy: 1200 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=アマノフーズ%20たまごスープ", price_jpy: 1400 }
    }
  },
  {
    asahi_id: "AMANO_ZOSUI_VARIETY",
    name_ja: "アマノフーズ 雑炊 4種アソート 8食",
    tags: ["アマノフーズ", "雑炊", "朝食", "夜食", "簡単"],
    image_url: "https://m.media-amazon.com/images/I/81LlQmJ2sWL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B07C5DQHZ8", url: "https://www.amazon.co.jp/dp/B07C5DQHZ8", price_jpy: 1480 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/アマノフーズ%20雑炊%20アソート/", price_jpy: 1580 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=アマノフーズ%20雑炊%20アソート", price_jpy: 1520 }
    }
  },
  {
    asahi_id: "MINTIA_BREEZE",
    name_ja: "ミンティア ブリーズ シャイニーピンク 30粒×8個",
    tags: ["ミンティア", "ミント", "リフレッシュ", "オフィス"],
    image_url: "https://m.media-amazon.com/images/I/71L6QQzTJpL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B07D6BYJSG", url: "https://www.amazon.co.jp/dp/B07D6BYJSG", price_jpy: 980 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/ミンティア%20ブリーズ/", price_jpy: 1050 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=ミンティア%20ブリーズ", price_jpy: 1000 }
    }
  },
  {
    asahi_id: "GIFT_SUPER_DRY_SET",
    name_ja: "アサヒ スーパードライ ギフトセット AS-3N",
    tags: ["ビール", "ギフト", "お中元", "お歳暮", "アルコール"],
    image_url: "https://m.media-amazon.com/images/I/71Y8Z0THGVL._AC_SL1500_.jpg",
    offers: {
      amazon: { asin: "B09V1XPZNS", url: "https://www.amazon.co.jp/dp/B09V1XPZNS", price_jpy: 3300 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/スーパードライ%20ギフト%20AS-3N/", price_jpy: 3300 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=スーパードライ%20ギフト", price_jpy: 3500 }
    }
  }
];

export const useCaseChips = [
  { id: "home_party", label_ja: "ホームパーティー", label_en: "Home Party", icon: "PartyPopper", category: "personal" as const },
  { id: "bbq", label_ja: "BBQ・アウトドア", label_en: "BBQ/Outdoor", icon: "Flame", category: "personal" as const },
  { id: "gift", label_ja: "ギフト・贈り物", label_en: "Gift", icon: "Gift", category: "personal" as const },
  { id: "home_stock", label_ja: "自宅ストック", label_en: "Home Stock", icon: "Home", category: "personal" as const },
  { id: "izakaya_stock", label_ja: "居酒屋在庫補充", label_en: "Bar Restocking", icon: "Beer", category: "business" as const },
  { id: "office_pantry", label_ja: "オフィス補充", label_en: "Office Pantry", icon: "Building2", category: "business" as const },
  { id: "event_catering", label_ja: "イベント・ケータリング", label_en: "Event Catering", icon: "Calendar", category: "business" as const },
  { id: "restaurant", label_ja: "レストラン仕入れ", label_en: "Restaurant Supply", icon: "UtensilsCrossed", category: "business" as const },
];
