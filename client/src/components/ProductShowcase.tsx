import { useState, useEffect } from "react";
import { ShoppingBag, Sparkles, ExternalLink } from "lucide-react";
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

interface ProductShowcaseProps {
  products: Product[];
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

export function ProductShowcase({ products }: ProductShowcaseProps) {
  const { t, language } = useLanguageContext();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const sortedPromos = [...promoProducts].sort((a, b) => {
    if (a.isAsahi === b.isAsahi) return 0;
    return a.isAsahi ? 1 : -1;
  });
  
  useEffect(() => {
    if (isPaused || sortedPromos.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sortedPromos.length);
    }, 6000);
    
    return () => clearInterval(interval);
  }, [isPaused, sortedPromos.length]);
  
  if (sortedPromos.length === 0) return null;
  
  const currentProduct = sortedPromos[currentIndex];
  
  return (
    <Card
      className="overflow-hidden border-amber-500/30 ring-2 ring-amber-500/20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      data-testid="product-showcase"
    >
      <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-yellow-500/20 px-4 py-2 border-b border-amber-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span className="text-sm font-medium text-amber-700 dark:text-amber-300">{t("showcase.title")}</span>
          </div>
          <Badge variant="outline" className="text-[9px] px-1.5 py-0 h-4 border-amber-400/50 text-amber-600 dark:text-amber-300">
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
      
      {sortedPromos.length > 1 && (
        <div className="flex justify-center gap-1.5 pb-3">
          {sortedPromos.map((promo, idx) => (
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
