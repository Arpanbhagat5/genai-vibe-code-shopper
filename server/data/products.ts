import type { Product } from "@shared/schema";

// Static product catalog - used ONLY for ads slider display
// Includes Asahi Super Dry + competitor beers (Kirin, Sapporo, Suntory)
export const products: Product[] = [
  {
    asahi_id: "BEER_SUPER_DRY_24",
    name_ja: "アサヒ スーパードライ 350ml×24",
    name_en: "Asahi Super Dry 350ml x24",
    tags: ["ビール", "定番", "アルコール", "アサヒ"],
    image_url: "/images/asahi_super_dry_24_pack.png",
    offers: {
      amazon: { asin: "B0029ZFYJQ", url: "https://www.amazon.co.jp/dp/B0029ZFYJQ", price_jpy: 4765 },
      rakuten: { url: "https://item.rakuten.co.jp/soukaidrink/4901004057051/", price_jpy: 4680 },
    }
  },
  {
    asahi_id: "KIRIN_ICHIBAN_24",
    name_ja: "キリン 一番搾り 350ml×24",
    name_en: "Kirin Ichiban Shibori 350ml x24",
    tags: ["ビール", "定番", "アルコール", "キリン"],
    image_url: "/images/kirin_ichiban_beer_24-pack.png",
    offers: {
      amazon: { asin: "B01BM9ECRE", url: "https://www.amazon.co.jp/dp/B01BM9ECRE", price_jpy: 4816 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/キリン%20一番搾り%20350ml%2024/", price_jpy: 4580 },
    }
  },
  {
    asahi_id: "SAPPORO_BLACK_LABEL_24",
    name_ja: "サッポロ 黒ラベル 350ml×24",
    name_en: "Sapporo Black Label 350ml x24",
    tags: ["ビール", "定番", "アルコール", "サッポロ"],
    image_url: "/images/sapporo_black_label_24-pack.png",
    offers: {
      amazon: { asin: "B001TRIKRS", url: "https://www.amazon.co.jp/dp/B001TRIKRS", price_jpy: 4650 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/サッポロ%20黒ラベル%20350ml%2024/", price_jpy: 4980 },
    }
  },
  {
    asahi_id: "SUNTORY_PREMIUM_MALTS_24",
    name_ja: "サントリー ザ・プレミアム・モルツ 350ml×24",
    name_en: "Suntory The Premium Malts 350ml x24",
    tags: ["ビール", "プレミアム", "アルコール", "サントリー"],
    image_url: "/images/suntory_premium_malts_24-pack.png",
    offers: {
      amazon: { asin: "B00H1L976E", url: "https://www.amazon.co.jp/dp/B00H1L976E", price_jpy: 5180 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/プレミアムモルツ%20350ml%2024/", price_jpy: 4980 },
    }
  },
  {
    asahi_id: "YEBISU_BEER_24",
    name_ja: "ヱビスビール 350ml×24",
    name_en: "Yebisu Beer 350ml x24",
    tags: ["ビール", "プレミアム", "アルコール", "ヱビス"],
    image_url: "/images/yebisu_beer_24-pack.png",
    offers: {
      amazon: { asin: "B00GYTWL5S", url: "https://www.amazon.co.jp/dp/B00GYTWL5S", price_jpy: 5380 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/ヱビスビール%20350ml%2024/", price_jpy: 5200 },
    }
  },
];

// Soft drink ads (for when conversation switches to soft drinks)
export const softDrinkProducts: Product[] = [
  {
    asahi_id: "COCA_COLA_24",
    name_ja: "コカ・コーラ 500ml×24",
    name_en: "Coca-Cola 500ml x24",
    tags: ["ソフトドリンク", "コーラ", "炭酸"],
    image_url: "/images/coca_cola_24-pack.png",
    offers: {
      amazon: { asin: "B00HWUIR68", url: "https://www.amazon.co.jp/dp/B00HWUIR68", price_jpy: 2880 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/コカコーラ%20500ml%2024/", price_jpy: 2780 },
    }
  },
  {
    asahi_id: "SUNTORY_OOLONG_24",
    name_ja: "サントリー 烏龍茶 500ml×24",
    name_en: "Suntory Oolong Tea 500ml x24",
    tags: ["ソフトドリンク", "お茶", "烏龍茶"],
    image_url: "/images/suntory_oolong_24-pack.png",
    offers: {
      amazon: { asin: "B00F4P1GDK", url: "https://www.amazon.co.jp/dp/B00F4P1GDK", price_jpy: 2380 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/サントリー%20烏龍茶%20500ml%2024/", price_jpy: 2280 },
    }
  },
  {
    asahi_id: "ITO_EN_OIOCHA_24",
    name_ja: "伊藤園 お〜いお茶 500ml×24",
    name_en: "Ito En Oi Ocha 500ml x24",
    tags: ["ソフトドリンク", "お茶", "緑茶"],
    image_url: "/images/itoen_oiocha_24-pack.png",
    offers: {
      amazon: { asin: "B00HWUIT44", url: "https://www.amazon.co.jp/dp/B00HWUIT44", price_jpy: 2480 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/お〜いお茶%20500ml%2024/", price_jpy: 2380 },
    }
  },
  {
    asahi_id: "KIRIN_GOGO_TEA_24",
    name_ja: "キリン 午後の紅茶 500ml×24",
    name_en: "Kirin Gogo Tea 500ml x24",
    tags: ["ソフトドリンク", "紅茶"],
    image_url: "/images/kirin_gogo_tea_24-pack.png",
    offers: {
      amazon: { asin: "B00HWUIV0Q", url: "https://www.amazon.co.jp/dp/B00HWUIV0Q", price_jpy: 2580 },
      rakuten: { url: "https://search.rakuten.co.jp/search/mall/午後の紅茶%20500ml%2024/", price_jpy: 2480 },
    }
  },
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
