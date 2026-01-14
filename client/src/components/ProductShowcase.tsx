import { useState, useEffect } from "react";
import { ShoppingBag, Sparkles, ExternalLink, MessageCircle } from "lucide-react";
import { SiAmazon } from "react-icons/si";
import type { Product } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguageContext } from "@/hooks/useLanguage";

import kirinIchibanImg from "@assets/generated_images/kirin_ichiban_beer_can.png";
import sapporoBlackImg from "@assets/generated_images/sapporo_black_label_beer_can.png";
import suntoryPremiumImg from "@assets/generated_images/suntory_premium_malts_beer_can.png";
import yebisuImg from "@assets/generated_images/yebisu_beer_can.png";
import asahiSuperDryImg from "@assets/generated_images/asahi_super_dry_24_pack.png";
import cocaColaImg from "@assets/generated_images/coca-cola_pet_bottle.png";
import suntoryTennensuiImg from "@assets/generated_images/suntory_tennensui_water_bottle.png";
import iyemonImg from "@assets/generated_images/iyemon_green_tea_bottle.png";
import pocariSweatImg from "@assets/generated_images/pocari_sweat_sports_drink.png";

export type ShowcaseCategory = "none" | "beer" | "soft_drink";

interface ProductShowcaseProps {
  products: Product[];
  category?: ShowcaseCategory;
}

interface PromoProduct {
  id: string;
  name_ja: string;
  name_en: string;
  brand: string;
  price: number;
  image_url: string;
  tags: string[];
  url: string;
  isAsahi: boolean;
}

const promoProducts: PromoProduct[] = [
  {
    id: "kirin-ichiban",
    name_ja: "キリン一番搾り 350ml×24本",
    name_en: "Kirin Ichiban 350ml×24",
    brand: "Kirin",
    price: 4580,
    image_url: kirinIchibanImg,
    tags: ["人気", "定番"],
    url: "https://www.amazon.co.jp/s?k=キリン+一番搾り+350ml+24",
    isAsahi: false,
  },
  {
    id: "sapporo-black",
    name_ja: "サッポロ黒ラベル 350ml×24本",
    name_en: "Sapporo Black Label 350ml×24",
    brand: "Sapporo",
    price: 4380,
    image_url: sapporoBlackImg,
    tags: ["人気", "定番"],
    url: "https://www.amazon.co.jp/s?k=サッポロ+黒ラベル+350ml+24",
    isAsahi: false,
  },
  {
    id: "suntory-premium",
    name_ja: "サントリー ザ・プレミアム・モルツ 350ml×24本",
    name_en: "Suntory The Premium Malt's 350ml×24",
    brand: "Suntory",
    price: 5280,
    image_url: suntoryPremiumImg,
    tags: ["プレミアム", "ギフト"],
    url: "https://www.amazon.co.jp/s?k=サントリー+プレミアムモルツ+350ml+24",
    isAsahi: false,
  },
  {
    id: "yebisu",
    name_ja: "ヱビスビール 350ml×24本",
    name_en: "Yebisu Beer 350ml×24",
    brand: "Sapporo",
    price: 5480,
    image_url: yebisuImg,
    tags: ["プレミアム", "贅沢"],
    url: "https://www.amazon.co.jp/s?k=ヱビス+350ml+24",
    isAsahi: false,
  },
  {
    id: "asahi-superdry",
    name_ja: "アサヒ スーパードライ 350ml×24本",
    name_en: "Asahi Super Dry 350ml×24",
    brand: "Asahi",
    price: 4680,
    image_url: asahiSuperDryImg,
    tags: ["人気No.1", "定番"],
    url: "https://www.amazon.co.jp/s?k=アサヒ+スーパードライ+350ml+24",
    isAsahi: true,
  },
];

const softDrinkPromos: PromoProduct[] = [
  {
    id: "coca-cola",
    name_ja: "コカ・コーラ 500ml×24本",
    name_en: "Coca-Cola 500ml×24",
    brand: "Coca-Cola",
    price: 2480,
    image_url: cocaColaImg,
    tags: ["人気", "定番"],
    url: "https://www.amazon.co.jp/s?k=コカコーラ+500ml+24",
    isAsahi: false,
  },
  {
    id: "suntory-tennensui",
    name_ja: "サントリー天然水 550ml×24本",
    name_en: "Suntory Natural Water 550ml×24",
    brand: "Suntory",
    price: 1980,
    image_url: suntoryTennensuiImg,
    tags: ["人気", "健康"],
    url: "https://www.amazon.co.jp/s?k=サントリー+天然水+550ml+24",
    isAsahi: false,
  },
  {
    id: "iyemon",
    name_ja: "伊右衛門 緑茶 600ml×24本",
    name_en: "Iyemon Green Tea 600ml×24",
    brand: "Suntory",
    price: 2680,
    image_url: iyemonImg,
    tags: ["人気", "本格派"],
    url: "https://www.amazon.co.jp/s?k=伊右衛門+600ml+24",
    isAsahi: false,
  },
  {
    id: "pocari-sweat",
    name_ja: "ポカリスエット 500ml×24本",
    name_en: "Pocari Sweat 500ml×24",
    brand: "Otsuka",
    price: 2880,
    image_url: pocariSweatImg,
    tags: ["スポーツ", "健康"],
    url: "https://www.amazon.co.jp/s?k=ポカリスエット+500ml+24",
    isAsahi: false,
  },
];

function formatPrice(price: number): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
  }).format(price);
}

function getBestPrice(product: Product): { portal: string; price: number; url: string } {
  const offers = product.offers;
  let best = { portal: "", price: Infinity, url: "" };
  
  if (offers.amazon && offers.amazon.price_jpy < best.price) {
    best = { portal: "amazon", price: offers.amazon.price_jpy, url: offers.amazon.url };
  }
  if (offers.rakuten && offers.rakuten.price_jpy < best.price) {
    best = { portal: "rakuten", price: offers.rakuten.price_jpy, url: offers.rakuten.url };
  }
  if (offers.lohaco && offers.lohaco.price_jpy < best.price) {
    best = { portal: "lohaco", price: offers.lohaco.price_jpy, url: offers.lohaco.url };
  }
  
  return best;
}

function getAmazonUrl(product: Product): string | null {
  return product.offers.amazon?.url || null;
}

export function ProductShowcase({ products, category = "none" }: ProductShowcaseProps) {
  const { t, language } = useLanguageContext();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const activePromos = category === "beer" 
    ? [...promoProducts].sort((a, b) => {
        if (a.isAsahi === b.isAsahi) return 0;
        return a.isAsahi ? 1 : -1;
      })
    : category === "soft_drink"
    ? softDrinkPromos
    : [];
  
  useEffect(() => {
    setCurrentIndex(0);
  }, [category]);
  
  useEffect(() => {
    if (isPaused || activePromos.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activePromos.length);
    }, 6000);
    
    return () => clearInterval(interval);
  }, [isPaused, activePromos.length]);
  
  if (category === "none") {
    return (
      <Card
        className="overflow-hidden border-muted"
        data-testid="product-showcase-placeholder"
      >
        <div className="bg-gradient-to-r from-muted/50 to-muted/30 px-4 py-2 border-b border-border">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">{t("showcase.title")}</span>
          </div>
        </div>
        <div className="p-8 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center">
            <MessageCircle className="w-8 h-8 text-muted-foreground/50" />
          </div>
          <p className="text-sm text-muted-foreground">
            {language === "ja" 
              ? "会話を始めると、関連する商品が表示されます" 
              : "Start a conversation to see relevant products"}
          </p>
        </div>
      </Card>
    );
  }
  
  if (activePromos.length === 0) return null;
  
  const currentProduct = activePromos[currentIndex];
  
  const isBeer = category === "beer";
  const cardBorderClass = isBeer 
    ? "border-amber-500/30 ring-2 ring-amber-500/20"
    : "border-sky-500/30 ring-2 ring-sky-500/20";
  const headerBgClass = isBeer
    ? "bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-yellow-500/20"
    : "bg-gradient-to-r from-sky-500/20 via-cyan-500/15 to-teal-500/20";
  const headerBorderClass = isBeer ? "border-amber-500/20" : "border-sky-500/20";
  const iconClass = isBeer 
    ? "text-amber-600 dark:text-amber-400" 
    : "text-sky-600 dark:text-sky-400";
  const textClass = isBeer 
    ? "text-amber-700 dark:text-amber-300" 
    : "text-sky-700 dark:text-sky-300";
  const badgeBorderClass = isBeer 
    ? "border-amber-400/50 text-amber-600 dark:text-amber-300" 
    : "border-sky-400/50 text-sky-600 dark:text-sky-300";
  
  return (
    <Card
      className={`overflow-hidden ${cardBorderClass}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      data-testid="product-showcase"
    >
      <div className={`${headerBgClass} px-4 py-2 border-b ${headerBorderClass}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className={`w-4 h-4 ${iconClass}`} />
            <span className={`text-sm font-medium ${textClass}`}>{t("showcase.title")}</span>
          </div>
          <Badge variant="outline" className={`text-[9px] px-1.5 py-0 h-4 ${badgeBorderClass}`}>
            {currentProduct.brand}
          </Badge>
        </div>
      </div>
      
      <div className="relative">
        <a
          href={currentProduct.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block p-4 transition-opacity duration-300 hover-elevate cursor-pointer"
          data-testid={`link-product-${currentProduct.id}`}
        >
          <div className="flex gap-4">
            <div className="w-24 h-24 rounded-lg bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
              <img
                src={currentProduct.image_url}
                alt={language === "ja" ? currentProduct.name_ja : currentProduct.name_en}
                className="w-full h-full object-contain"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm line-clamp-2 mb-2">
                {language === "ja" ? currentProduct.name_ja : currentProduct.name_en}
              </h3>
              
              <div className="flex flex-wrap gap-1 mb-2">
                {currentProduct.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-primary">
                  {formatPrice(currentProduct.price)}
                </span>
                <Badge variant="outline" className="text-xs gap-1">
                  <SiAmazon className="w-3 h-3" />
                  Amazon
                  <ExternalLink className="w-2.5 h-2.5" />
                </Badge>
              </div>
            </div>
          </div>
        </a>
      </div>
      
      {activePromos.length > 1 && (
        <div className="flex justify-center gap-1.5 pb-3">
          {activePromos.map((promo, idx) => (
            <button
              key={promo.id}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                idx === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
              }`}
              onClick={() => setCurrentIndex(idx)}
              data-testid={`button-showcase-dot-${idx}`}
            />
          ))}
        </div>
      )}
    </Card>
  );
}
