import { TrendingUp, Zap, Clock, Users, Sparkles, Beer, Gift, ExternalLink } from "lucide-react";
import type { Product } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductShowcase } from "./ProductShowcase";
import { UseCaseChips } from "./UseCaseChips";
import { OrderHistory, type OrderHistoryItem } from "./OrderHistory";
import { useLanguageContext } from "@/hooks/useLanguage";

interface UseCaseChip {
  id: string;
  label_ja: string;
  label_en: string;
  icon: string;
  category: "personal" | "business";
}

interface DynamicContentPanelProps {
  products: Product[];
  useCaseChips: UseCaseChip[];
  onChipSelect: (chip: UseCaseChip) => void;
  latestOrder?: OrderHistoryItem;
}

const trendingUseCasesData = [
  { key: "trending.party", count: 1234 },
  { key: "trending.home", count: 892 },
  { key: "trending.bbq", count: 756 },
  { key: "trending.office", count: 543 },
];

export function DynamicContentPanel({ 
  products, 
  useCaseChips, 
  onChipSelect,
  latestOrder
}: DynamicContentPanelProps) {
  const { t, language } = useLanguageContext();
  
  return (
    <div className="h-full flex flex-col bg-accent/30 border-l border-border">
      <div className="p-3 border-b border-border bg-gradient-to-r from-primary/10 to-accent/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-xs">{t("panel.catalog")}</h2>
              <p className="text-[10px] text-muted-foreground">{t("panel.asahiProducts")}</p>
            </div>
          </div>
          <a
            href="https://www.asahigroup-holdings.com/brands/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-asahi-brand"
          >
            <span>{t("panel.brandList")}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        <OrderHistory onOrderPlaced={latestOrder} />
        
        <ProductShowcase products={products} />
        
        <Card className="overflow-hidden border-amber-500/20">
          <div className="bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-yellow-500/10 p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center">
                <TrendingUp className="w-3 h-3 text-amber-600 dark:text-amber-400" />
              </div>
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">{t("panel.trending")}</span>
            </div>
            <div className="space-y-1.5">
              {trendingUseCasesData.map((useCase, idx) => (
                <div
                  key={useCase.key}
                  className="flex items-center justify-between p-1.5 rounded-md bg-white/50 dark:bg-black/20 hover-elevate cursor-pointer animate-in fade-in slide-in-from-left-2 duration-200"
                  style={{ animationDelay: `${idx * 100}ms` }}
                  data-testid={`trending-${idx}`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 w-4">
                      {idx + 1}.
                    </span>
                    <span className="text-xs">{t(useCase.key)}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Users className="w-2.5 h-2.5" />
                    <span>{useCase.count.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
        
        <Card className="overflow-hidden border-blue-500/20">
          <div className="bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-purple-500/10 p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Clock className="w-3 h-3 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">{t("panel.quickstart")}</span>
            </div>
            <UseCaseChips chips={useCaseChips} onSelect={onChipSelect} language={language} />
          </div>
        </Card>
        
        <a
          href="https://www.asahigroup-holdings.com/brands/"
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          data-testid="link-asahi-products-ad"
        >
          <Card className="overflow-hidden border-emerald-500/30 hover-elevate cursor-pointer ring-2 ring-emerald-500/20">
            <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-4 relative">
              <div className="absolute top-2 right-2 flex items-center gap-1">
                <Badge className="bg-white/30 text-white border-white/40 text-[9px] px-1.5 py-0">
                  PR
                </Badge>
                <ExternalLink className="w-3.5 h-3.5 text-white/50" />
              </div>
              <div className="absolute bottom-2 left-2">
                <Beer className="w-8 h-8 text-white/20" />
              </div>
              <div className="relative text-center">
                <h3 className="text-sm font-bold text-white mb-1">
                  {t("panel.promo.products")}
                </h3>
                <p className="text-xs text-white/80 whitespace-pre-line">
                  {t("panel.promo.products.desc")}
                </p>
                <div className="flex justify-center gap-1.5 mt-3">
                  <Badge className="bg-white/20 text-white border-white/30 text-[10px]">
                    スーパードライ
                  </Badge>
                  <Badge className="bg-white/20 text-white border-white/30 text-[10px]">
                    アマノフーズ
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </a>
        
        <a
          href="https://www.amazon.co.jp/s?k=アサヒ+ギフト"
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          data-testid="link-gift-ad"
        >
          <Card className="overflow-hidden border-rose-500/30 hover-elevate cursor-pointer ring-2 ring-rose-500/20">
            <div className="bg-gradient-to-br from-rose-500/20 via-pink-500/10 to-fuchsia-500/15 p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center">
                    <Gift className="w-3 h-3 text-rose-600 dark:text-rose-400" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">{t("panel.promo.gifts")}</span>
                    <p className="text-[10px] text-muted-foreground">{t("panel.promo.gifts.desc")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Badge className="bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/30 text-[9px] px-1.5 py-0">
                    PR
                  </Badge>
                  <ExternalLink className="w-3 h-3 text-rose-400" />
                </div>
              </div>
            </div>
          </Card>
        </a>
        
        <div className="text-center py-2">
          <p className="text-[10px] text-muted-foreground">
            Powered by AI
          </p>
        </div>
      </div>
    </div>
  );
}
