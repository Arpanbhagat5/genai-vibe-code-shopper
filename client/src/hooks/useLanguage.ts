import { useState, useEffect, createContext, useContext } from "react";

type Language = "ja" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ja: {
    "app.title": "Agentic Shopping Concierge",
    "app.subtitle": "AIショッピングアシスタント",
    "greeting.title": "こんにちは！",
    "greeting.message": "AIショッピングコンシェルジュです。\nお買い物でどんなことでもお気軽にご相談ください。",
    "chat.placeholder": "メッセージを入力...",
    "chat.send": "送信",
    "chat.hint": "Ctrl + Enter で送信",
    "age.title": "年齢確認",
    "age.description": "このサイトはアルコール飲料を含む商品を取り扱っております。",
    "age.legal": "日本国内において酒類の購入は20歳以上の方に限られています。",
    "age.question": "あなたは20歳以上ですか？",
    "age.confirm": "はい、20歳以上です",
    "age.reject": "いいえ、20歳未満です",
    "age.warning": "※ 20歳未満の方はご利用いただけません",
    "showcase.title": "おすすめ商品",
    "panel.catalog": "商品カタログ",
    "panel.asahiProducts": "アサヒグループ製品",
    "panel.brandList": "ブランド一覧",
    "panel.discover": "おすすめ",
    "panel.trending": "人気の使い方",
    "panel.quickstart": "クイックスタート",
    "panel.promo.products": "アサヒグループ製品",
    "panel.promo.products.desc": "ビール・飲料・食品を\nワンストップでご提案",
    "panel.promo.gifts": "ギフト特集",
    "panel.promo.gifts.desc": "お歳暮・お中元に",
    "panel.poweredBy": "Powered by AI",
    "bundle.total": "合計",
    "bundle.items": "点",
    "bundle.buyTogether": "まとめて購入",
    "bundle.recommended": "おすすめ",
    "chips.budget": "予算",
    "chips.headcount": "人数",
    "chips.preference": "好み",
    "chips.selectPrompt": "条件を選んでください（複数選択可）",
    "chips.modifyPrompt": "条件を変更してください",
    "chips.submit": "この条件で探す",
    "chips.resubmit": "この条件で再検索",
    "chips.modify": "条件を変更",
    "chips.budget.5000": "5,000円以内",
    "chips.budget.10000": "10,000円以内",
    "chips.budget.20000": "20,000円以内",
    "chips.budget.unlimited": "予算なし",
    "chips.headcount.2-3": "2-3人",
    "chips.headcount.4-6": "4-6人",
    "chips.headcount.7-10": "7-10人",
    "chips.headcount.10+": "10人以上",
    "chips.pref.beer": "ビール中心",
    "chips.pref.non-alcohol": "ノンアルも欲しい",
    "chips.pref.snacks": "おつまみも",
    "chips.pref.mixed": "バランスよく",
    "chips.pref.bitter": "苦め・コク重視",
    "chips.pref.light": "軽め・すっきり",
    "chips.pref.craft": "クラフトビール",
    "chips.pref.fruity": "フルーティー",
    "chips.pref.tea": "お茶・健康系",
    "chips.pref.sparkling": "炭酸・スカッと",
    "trending.party": "忘年会準備",
    "trending.home": "自宅飲み会",
    "trending.bbq": "BBQセット",
    "trending.office": "オフィス備品",
    "usecase.home_party": "ホームパーティー",
    "usecase.bbq": "BBQ・アウトドア",
    "usecase.gift": "ギフト・贈り物",
    "usecase.home_stock": "自宅ストック",
    "usecase.izakaya_stock": "居酒屋在庫補充",
    "usecase.office_pantry": "オフィス補充",
    "usecase.event_catering": "イベント・ケータリング",
    "usecase.restaurant": "レストラン仕入れ",
    "reset.session": "セッションをリセット",
    "toggle.language": "言語切替",
  },
  en: {
    "app.title": "Agentic Shopping Concierge",
    "app.subtitle": "AI Shopping Assistant",
    "greeting.title": "Hello!",
    "greeting.message": "I'm your AI Shopping Concierge. Feel free to ask me about party preparations, business restocking, gift ideas, and more.",
    "chat.placeholder": "Type a message...",
    "chat.send": "Send",
    "chat.hint": "Ctrl + Enter to send",
    "age.title": "Age Verification",
    "age.description": "This site handles products including alcoholic beverages.",
    "age.legal": "In Japan, alcohol purchase is limited to those 20 years or older.",
    "age.question": "Are you 20 years or older?",
    "age.confirm": "Yes, I'm 20 or older",
    "age.reject": "No, I'm under 20",
    "age.warning": "* Not available for those under 20",
    "showcase.title": "Featured Products",
    "panel.catalog": "Product Catalog",
    "panel.asahiProducts": "Asahi Group Products",
    "panel.brandList": "Brand List",
    "panel.discover": "Discover",
    "panel.trending": "Popular Uses",
    "panel.quickstart": "Quick Start",
    "panel.promo.products": "Asahi Group Products",
    "panel.promo.products.desc": "Beer, beverages & food\nall in one place",
    "panel.promo.gifts": "Gift Collection",
    "panel.promo.gifts.desc": "Seasonal gift sets",
    "panel.poweredBy": "Powered by AI",
    "bundle.total": "Total",
    "bundle.items": "items",
    "bundle.buyTogether": "Buy Together",
    "bundle.recommended": "Recommended",
    "chips.budget": "Budget",
    "chips.headcount": "Headcount",
    "chips.preference": "Preference",
    "chips.selectPrompt": "Select options (multiple allowed)",
    "chips.modifyPrompt": "Modify your selections",
    "chips.submit": "Search with these options",
    "chips.resubmit": "Search again",
    "chips.modify": "Modify Options",
    "chips.budget.5000": "Up to ¥5,000",
    "chips.budget.10000": "Up to ¥10,000",
    "chips.budget.20000": "Up to ¥20,000",
    "chips.budget.unlimited": "No limit",
    "chips.headcount.2-3": "2-3 people",
    "chips.headcount.4-6": "4-6 people",
    "chips.headcount.7-10": "7-10 people",
    "chips.headcount.10+": "10+ people",
    "chips.pref.beer": "Mostly beer",
    "chips.pref.non-alcohol": "Include non-alcohol",
    "chips.pref.snacks": "With snacks",
    "chips.pref.mixed": "Balanced mix",
    "chips.pref.bitter": "Bitter/Rich",
    "chips.pref.light": "Light/Crisp",
    "chips.pref.craft": "Craft Beer",
    "chips.pref.fruity": "Fruity",
    "chips.pref.tea": "Tea/Healthy",
    "chips.pref.sparkling": "Sparkling/Fizzy",
    "trending.party": "Year-end party",
    "trending.home": "Home drinking",
    "trending.bbq": "BBQ set",
    "trending.office": "Office supplies",
    "usecase.home_party": "Home Party",
    "usecase.bbq": "BBQ/Outdoor",
    "usecase.gift": "Gift",
    "usecase.home_stock": "Home Stock",
    "usecase.izakaya_stock": "Bar Restocking",
    "usecase.office_pantry": "Office Pantry",
    "usecase.event_catering": "Event Catering",
    "usecase.restaurant": "Restaurant Supply",
    "reset.session": "Reset Session",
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
