import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag, Sparkles, ExternalLink } from "lucide-react";
import { SiAmazon } from "react-icons/si";
import type { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguageContext } from "@/hooks/useLanguage";

interface ProductShowcaseProps {
  products: Product[];
}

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
  
  const featuredProducts = products.filter(
    (p) => p.tags.includes("定番") || p.tags.includes("パーティー")
  ).slice(0, 5);
  
  useEffect(() => {
    if (isPaused || featuredProducts.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredProducts.length);
    }, 6000);
    
    return () => clearInterval(interval);
  }, [isPaused, featuredProducts.length]);
  
  if (featuredProducts.length === 0) return null;
  
  const currentProduct = featuredProducts[currentIndex];
  const bestPrice = getBestPrice(currentProduct);
  const productUrl = getAmazonUrl(currentProduct) || (bestPrice.url || null);
  
  return (
    <Card
      className="overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      data-testid="product-showcase"
    >
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-4 py-2 border-b border-card-border">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">{t("showcase.title")}</span>
        </div>
      </div>
      
      <div className="relative">
        {productUrl ? (
          <a
            href={productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 transition-opacity duration-300 hover-elevate cursor-pointer"
            data-testid={`link-product-${currentProduct.asahi_id}`}
          >
            <div className="flex gap-4">
              <div className="w-24 h-24 rounded-lg bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
                {currentProduct.image_url ? (
                  <img
                    src={currentProduct.image_url}
                    alt={currentProduct.name_ja}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <ShoppingBag className="w-8 h-8 text-muted-foreground" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm line-clamp-2 mb-2">
                  {currentProduct.name_ja}
                </h3>
                
                <div className="flex flex-wrap gap-1 mb-2">
                  {currentProduct.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(bestPrice.price)}
                  </span>
                  {bestPrice.portal && (
                    <Badge variant="outline" className="text-xs gap-1">
                      {bestPrice.portal === "amazon" && <SiAmazon className="w-3 h-3" />}
                      {bestPrice.portal === "amazon" ? "Amazon" : bestPrice.portal === "rakuten" ? "楽天" : "LOHACO"}
                      <ExternalLink className="w-2.5 h-2.5" />
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </a>
        ) : (
          <div className="p-4 transition-opacity duration-300">
            <div className="flex gap-4">
              <div className="w-24 h-24 rounded-lg bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
                {currentProduct.image_url ? (
                  <img
                    src={currentProduct.image_url}
                    alt={currentProduct.name_ja}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <ShoppingBag className="w-8 h-8 text-muted-foreground" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm line-clamp-2 mb-2">
                  {currentProduct.name_ja}
                </h3>
                
                <div className="flex flex-wrap gap-1 mb-2">
                  {currentProduct.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(bestPrice.price)}
                  </span>
                  {bestPrice.portal && (
                    <Badge variant="outline" className="text-xs">
                      {bestPrice.portal === "amazon" && <SiAmazon className="w-3 h-3 mr-1" />}
                      {bestPrice.portal === "amazon" ? "Amazon" : bestPrice.portal === "rakuten" ? "楽天" : "LOHACO"}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {featuredProducts.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-1 top-1/2 -translate-y-1/2 h-8 w-8 opacity-60 hover:opacity-100"
              onClick={() => setCurrentIndex((prev) => 
                prev === 0 ? featuredProducts.length - 1 : prev - 1
              )}
              data-testid="button-showcase-prev"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 opacity-60 hover:opacity-100"
              onClick={() => setCurrentIndex((prev) => 
                (prev + 1) % featuredProducts.length
              )}
              data-testid="button-showcase-next"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </>
        )}
      </div>
      
      {featuredProducts.length > 1 && (
        <div className="flex justify-center gap-1.5 pb-3">
          {featuredProducts.map((_, idx) => (
            <button
              key={idx}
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
