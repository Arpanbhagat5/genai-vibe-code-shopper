import type { Product } from "@shared/schema";

export const products: Product[] = [
  {
    asahi_id: "BEER_SUPER_DRY_24",
    name_ja: "アサヒ スーパードライ 350ml×24",
    name_en: "Asahi Super Dry 350ml x24",
    tags: ["ビール", "パーティー", "定番", "アルコール", "大容量"],
    image_url: "/images/asahi_super_dry_24_pack.png",
    offers: {
      amazon: { asin: "B0029ZFYJQ", url: "https://www.amazon.co.jp/dp/B0029ZFYJQ", price_jpy: 4765 },
      rakuten: { url: "https://item.rakuten.co.jp/soukaidrink/4901004057051/", price_jpy: 4680 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/store/h-lohaco/item/9707682/", price_jpy: 4980 }
    }
  },
  {
    asahi_id: "BEER_SUPER_DRY_6",
    name_ja: "アサヒ スーパードライ 350ml×6",
    name_en: "Asahi Super Dry 350ml x6",
    tags: ["ビール", "パーティー", "少量", "アルコール"],
    image_url: "/images/asahi_super_dry_6_pack.png",
    offers: {
      amazon: { asin: "B00H1KI5NQ", url: "https://www.amazon.co.jp/dp/B00H1KI5NQ", price_jpy: 1175 },
      rakuten: { url: "https://item.rakuten.co.jp/soukaidrink/4901004026842/", price_jpy: 1280 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/store/h-lohaco/item/9707680/", price_jpy: 1100 }
    }
  },
  {
    asahi_id: "KIRIN_ICHIBAN_24",
    name_ja: "キリン 一番搾り 350ml×24",
    name_en: "Kirin Ichiban Shibori 350ml x24",
    tags: ["ビール", "パーティー", "定番", "アルコール", "大容量", "キリン"],
    image_url: "/images/kirin_ichiban_beer_24-pack.png",
    offers: {
      amazon: { asin: "B01BM9ECRE", url: "https://www.amazon.co.jp/dp/B01BM9ECRE", price_jpy: 4816 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/キリン%20一番搾り%20350ml%2024/", price_jpy: 4580 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=キリン%20一番搾り%20350ml%2024", price_jpy: 4900 }
    }
  },
  {
    asahi_id: "SAPPORO_BLACK_LABEL_24",
    name_ja: "サッポロ 黒ラベル 350ml×24",
    name_en: "Sapporo Black Label 350ml x24",
    tags: ["ビール", "パーティー", "定番", "アルコール", "大容量", "サッポロ"],
    image_url: "/images/sapporo_black_label_24-pack.png",
    offers: {
      amazon: { asin: "B001TRIKRS", url: "https://www.amazon.co.jp/dp/B001TRIKRS", price_jpy: 4650 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/サッポロ%20黒ラベル%20350ml%2024/", price_jpy: 4980 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=サッポロ%20黒ラベル%20350ml%2024", price_jpy: 4900 }
    }
  },
  {
    asahi_id: "SUNTORY_PREMIUM_MALTS_6",
    name_ja: "サントリー ザ・プレミアム・モルツ 350ml×6",
    name_en: "Suntory The Premium Malts 350ml x6",
    tags: ["ビール", "パーティー", "少量", "プレミアム", "アルコール", "サントリー"],
    image_url: "/images/suntory_premium_malts_6-pack.png",
    offers: {
      amazon: { asin: "B00H1L976E", url: "https://www.amazon.co.jp/dp/B00H1L976E", price_jpy: 1580 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/プレミアムモルツ%20350ml%206/", price_jpy: 1550 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=プレミアムモルツ%20350ml%206", price_jpy: 1420 }
    }
  },
  {
    asahi_id: "NONALC_DRY_ZERO_6",
    name_ja: "アサヒ ドライゼロ 350ml×6",
    name_en: "Asahi Dry Zero (Non-Alcoholic) 350ml x6",
    tags: ["ノンアル", "少量", "健康"],
    image_url: "/images/asahi_dry_zero_6_pack.png",
    offers: {
      amazon: { asin: "B006OHKDX2", url: "https://www.amazon.co.jp/dp/B006OHKDX2", price_jpy: 698 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/ドライゼロ%20350ml%206/", price_jpy: 650 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=ドライゼロ%20350ml%206", price_jpy: 720 }
    }
  },
  {
    asahi_id: "WILKINSON_TANSUI_24",
    name_ja: "ウィルキンソン タンサン 500ml×24",
    name_en: "Wilkinson Sparkling Water 500ml x24",
    tags: ["炭酸水", "割り材", "ノンアル", "パーティー"],
    image_url: "/images/wilkinson_tansan_24_pack.png",
    offers: {
      amazon: { asin: "B00HWUHPJ2", url: "https://www.amazon.co.jp/dp/B00HWUHPJ2", price_jpy: 1980 },
      rakuten: { url: "https://item.rakuten.co.jp/soukaidrink/4904871003401/", price_jpy: 2080 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/store/h-lohaco/item/9707801/", price_jpy: 1850 }
    }
  },
  {
    asahi_id: "AMANO_MISO_VARIETY",
    name_ja: "アマノフーズ いつものおみそ汁 バラエティ 10食",
    name_en: "Amano Foods Miso Soup Variety 10 servings",
    tags: ["アマノフーズ", "味噌汁", "ストック", "簡単", "オフィス"],
    image_url: "/images/amano_foods_miso_variety.png",
    offers: {
      amazon: { asin: "B09NQYS7WF", url: "https://www.amazon.co.jp/dp/B09NQYS7WF", price_jpy: 1300 },
      rakuten: { url: "https://item.rakuten.co.jp/auc-amanofoods-shop/set2020/", price_jpy: 1180 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/store/h-lohaco/item/5918252/", price_jpy: 1400 }
    }
  },
  {
    asahi_id: "AMANO_CURRY_VARIETY",
    name_ja: "アマノフーズ カレー 4種アソート 8食",
    name_en: "Amano Foods Curry Variety 4 Types 8 servings",
    tags: ["アマノフーズ", "カレー", "バラエティ", "ストック", "オフィス"],
    image_url: "/images/amano_foods_curry_variety.png",
    offers: {
      amazon: { asin: "B09HHF886J", url: "https://www.amazon.co.jp/dp/B09HHF886J", price_jpy: 1500 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/アマノフーズ%20カレー%20アソート/", price_jpy: 1580 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/search?p=アマノフーズ%20カレー%20アソート", price_jpy: 1350 }
    }
  },
  {
    asahi_id: "GIFT_SUPER_DRY_SET",
    name_ja: "アサヒ スーパードライ ギフトセット AS-3N",
    name_en: "Asahi Super Dry Gift Set AS-3N",
    tags: ["ビール", "ギフト", "お中元", "お歳暮", "アルコール"],
    image_url: "/images/asahi_super_dry_gift_set.png",
    offers: {
      amazon: { asin: "B09V1XPZNS", url: "https://www.amazon.co.jp/dp/B09V1XPZNS", price_jpy: 3300 },
      rakuten: { url: "https://item.rakuten.co.jp/sake-hanataro/12700/", price_jpy: 3150 },
      lohaco: { url: "https://lohaco.yahoo.co.jp/store/h-lohaco/item/9707685/", price_jpy: 3500 }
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
