import { useState, useEffect, createContext, useContext } from "react";

type Language = "ja" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ja: {
    "app.title": "Asahi コンシェルジュ",
    "app.subtitle": "スマートショッピングアシスタント",
    "greeting.title": "こんにちは！",
    "greeting.message": "アサヒコンシェルジュです。パーティーの準備、ビジネス用の在庫補充、ギフト選びなど、どんなことでもお気軽にご相談ください。",
    "chat.placeholder": "メッセージを入力...",
    "chat.send": "送信",
    "age.title": "年齢確認",
    "age.description": "このサイトはアルコール飲料を含む商品を取り扱っております。",
    "age.legal": "日本国内において酒類の購入は20歳以上の方に限られています。",
    "age.question": "あなたは20歳以上ですか？",
    "age.confirm": "はい、20歳以上です",
    "age.reject": "いいえ、20歳未満です",
    "panel.products": "商品カタログ",
    "panel.recommendations": "おすすめ商品",
    "panel.promo.products": "アサヒグループ製品",
    "panel.promo.products.desc": "最新のビール、飲料、食品をチェック",
    "panel.promo.gifts": "ギフト特集",
    "panel.promo.gifts.desc": "お中元・お歳暮に最適なセット",
    "bundle.total": "合計",
    "bundle.items": "点",
    "bundle.buyTogether": "まとめて購入",
    "bundle.recommended": "おすすめ",
    "chips.budget": "予算",
    "chips.headcount": "人数",
    "chips.preference": "こだわり",
    "chips.submit": "この条件で探す",
    "chips.modify": "条件を変更",
    "chips.budget.5000": "〜5,000円",
    "chips.budget.10000": "〜10,000円",
    "chips.budget.20000": "〜20,000円",
    "chips.budget.over": "20,000円以上",
    "chips.headcount.small": "1-4人",
    "chips.headcount.medium": "5-10人",
    "chips.headcount.large": "11-20人",
    "chips.headcount.xlarge": "20人以上",
    "chips.pref.popular": "人気商品",
    "chips.pref.premium": "プレミアム",
    "chips.pref.variety": "バラエティ",
    "chips.pref.healthy": "ヘルシー",
    "usecase.home_party": "ホームパーティー",
    "usecase.bbq": "BBQ・アウトドア",
    "usecase.gift": "ギフト・贈り物",
    "usecase.home_stock": "自宅ストック",
    "usecase.izakaya_stock": "居酒屋在庫補充",
    "usecase.office_pantry": "オフィス補充",
    "usecase.event_catering": "イベント・ケータリング",
    "usecase.restaurant": "レストラン仕入れ",
    "reset.age": "年齢確認をリセット",
    "toggle.language": "言語切替",
  },
  en: {
    "app.title": "Asahi Concierge",
    "app.subtitle": "Smart Shopping Assistant",
    "greeting.title": "Hello!",
    "greeting.message": "I'm your Asahi Concierge. Feel free to ask me about party preparations, business restocking, gift ideas, and more.",
    "chat.placeholder": "Type a message...",
    "chat.send": "Send",
    "age.title": "Age Verification",
    "age.description": "This site handles products including alcoholic beverages.",
    "age.legal": "In Japan, alcohol purchase is limited to those 20 years or older.",
    "age.question": "Are you 20 years or older?",
    "age.confirm": "Yes, I'm 20 or older",
    "age.reject": "No, I'm under 20",
    "panel.products": "Product Catalog",
    "panel.recommendations": "Recommendations",
    "panel.promo.products": "Asahi Group Products",
    "panel.promo.products.desc": "Check out the latest beers, beverages, and foods",
    "panel.promo.gifts": "Gift Collection",
    "panel.promo.gifts.desc": "Perfect sets for seasonal gifts",
    "bundle.total": "Total",
    "bundle.items": "items",
    "bundle.buyTogether": "Buy Together",
    "bundle.recommended": "Recommended",
    "chips.budget": "Budget",
    "chips.headcount": "Headcount",
    "chips.preference": "Preference",
    "chips.submit": "Search with these options",
    "chips.modify": "Modify Options",
    "chips.budget.5000": "Up to ¥5,000",
    "chips.budget.10000": "Up to ¥10,000",
    "chips.budget.20000": "Up to ¥20,000",
    "chips.budget.over": "¥20,000+",
    "chips.headcount.small": "1-4 people",
    "chips.headcount.medium": "5-10 people",
    "chips.headcount.large": "11-20 people",
    "chips.headcount.xlarge": "20+ people",
    "chips.pref.popular": "Popular",
    "chips.pref.premium": "Premium",
    "chips.pref.variety": "Variety",
    "chips.pref.healthy": "Healthy",
    "usecase.home_party": "Home Party",
    "usecase.bbq": "BBQ/Outdoor",
    "usecase.gift": "Gift",
    "usecase.home_stock": "Home Stock",
    "usecase.izakaya_stock": "Bar Restocking",
    "usecase.office_pantry": "Office Pantry",
    "usecase.event_catering": "Event Catering",
    "usecase.restaurant": "Restaurant Supply",
    "reset.age": "Reset Age Verification",
    "toggle.language": "Toggle Language",
  },
};

export function useLanguage(): LanguageContextType {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("language");
      return (stored as Language) || "ja";
    }
    return "ja";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return { language, setLanguage, t };
}

export const LanguageContext = createContext<LanguageContextType | null>(null);

export function useLanguageContext(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguageContext must be used within LanguageProvider");
  }
  return context;
}
