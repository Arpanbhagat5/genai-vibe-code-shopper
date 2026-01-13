import { ExternalLink, ShoppingCart, Tag, Crown, Sparkles, TrendingUp, Heart, Leaf, ShoppingBag } from "lucide-react";
import { SiAmazon } from "react-icons/si";
import type { Bundle, BundleItem } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useLanguageContext } from "@/hooks/useLanguage";

interface BundleCardProps {
  bundle: Bundle;
  compact?: boolean;
  onSelect?: (bundle: Bundle) => void;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
  }).format(price);
}

function getPortalIcon(portal: string) {
  switch (portal) {
    case "amazon":
      return <SiAmazon className="w-3 h-3" />;
    case "rakuten":
      return <span className="text-[10px] font-bold">R</span>;
    case "lohaco":
      return <span className="text-[10px] font-bold">L</span>;
    default:
      return <ShoppingCart className="w-3 h-3" />;
  }
}

function getPortalName(portal: string) {
  switch (portal) {
    case "amazon":
      return "Amazon";
    case "rakuten":
      return "楽天";
    case "lohaco":
      return "LOHACO";
    default:
      return portal;
  }
}

function getPortalColors(portal: string) {
  switch (portal) {
    case "amazon":
      return "bg-[#FF9900]/10 text-[#FF9900] border-[#FF9900]/20 hover:bg-[#FF9900]/20";
    case "rakuten":
      return "bg-[#BF0000]/10 text-[#BF0000] border-[#BF0000]/20 hover:bg-[#BF0000]/20";
    case "lohaco":
      return "bg-[#00A0E9]/10 text-[#00A0E9] border-[#00A0E9]/20 hover:bg-[#00A0E9]/20";
    default:
      return "bg-muted text-muted-foreground";
  }
}

function getPortalUrl(item: BundleItem): string | undefined {
  const offer = item.product.offers[item.portal];
  return offer?.url;
}

function generateAmazonCartUrl(items: BundleItem[]): string | null {
  const allItemsHaveAsin = items.every(item => {
    const offer = item.product.offers.amazon;
    return offer?.asin;
  });
  
  if (!allItemsHaveAsin || items.length === 0) return null;
  
  const params = items.map((item, index) => {
    const asin = item.product.offers.amazon?.asin;
    const idx = index + 1;
    return `ASIN.${idx}=${asin}&Quantity.${idx}=${item.quantity}`;
  }).join("&");
  
  return `https://www.amazon.co.jp/gp/aws/cart/add.html?${params}`;
}

function getTagIcon(tag: string) {
  if (tag.includes("コスパ")) return <TrendingUp className="w-3 h-3" />;
  if (tag.includes("人気")) return <Crown className="w-3 h-3" />;
  if (tag.includes("こだわり")) return <Sparkles className="w-3 h-3" />;
  if (tag.includes("大満足")) return <Heart className="w-3 h-3" />;
  if (tag.includes("ヘルシー")) return <Leaf className="w-3 h-3" />;
  return <Tag className="w-3 h-3" />;
}

function getTagColors(tag: string) {
  if (tag.includes("コスパ")) return "bg-green-500/10 text-green-600 border-green-500/20";
  if (tag.includes("人気")) return "bg-amber-500/10 text-amber-600 border-amber-500/20";
  if (tag.includes("こだわり")) return "bg-purple-500/10 text-purple-600 border-purple-500/20";
  if (tag.includes("大満足")) return "bg-rose-500/10 text-rose-600 border-rose-500/20";
  if (tag.includes("ヘルシー")) return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
  return "bg-primary/10 text-primary border-primary/20";
}

function BundleItemRow({ item }: { item: BundleItem }) {
  const portalUrl = getPortalUrl(item);
  
  return (
    <div className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
      <div className="w-8 h-8 rounded bg-background flex items-center justify-center overflow-hidden flex-shrink-0">
        {item.product.image_url ? (
          <img 
            src={item.product.image_url} 
            alt={item.product.name_ja}
            className="w-full h-full object-contain"
          />
        ) : (
          <ShoppingCart className="w-3 h-3 text-muted-foreground" />
        )}
      </div>
      
      <div className="flex-1 min-w-0 overflow-hidden">
        <Tooltip>
          <TooltipTrigger asChild>
            <p className="text-xs font-medium truncate cursor-default">{item.product.name_ja}</p>
          </TooltipTrigger>
          <TooltipContent side="top" className="max-w-[250px]">
            <p className="text-xs">{item.product.name_ja}</p>
          </TooltipContent>
        </Tooltip>
        <div className="flex items-center gap-1 mt-0.5">
          {portalUrl ? (
            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
              data-testid={`link-portal-${item.product.asahi_id}`}
            >
              <Badge 
                variant="secondary" 
                className={`text-[10px] px-1 py-0 h-4 cursor-pointer transition-colors ${getPortalColors(item.portal)}`}
              >
                {getPortalIcon(item.portal)}
                <ExternalLink className="w-2 h-2 ml-0.5" />
              </Badge>
            </a>
          ) : (
            <Badge 
              variant="secondary" 
              className={`text-[10px] px-1 py-0 h-4 ${getPortalColors(item.portal)}`}
            >
              {getPortalIcon(item.portal)}
            </Badge>
          )}
          {item.quantity > 1 && (
            <span className="text-[10px] text-muted-foreground">x{item.quantity}</span>
          )}
        </div>
      </div>
      
      <div className="text-right flex-shrink-0 pl-1">
        <p className="text-xs font-semibold whitespace-nowrap">{formatPrice(item.price * item.quantity)}</p>
      </div>
    </div>
  );
}

export function BundleCard({ bundle, compact = false, onSelect }: BundleCardProps) {
  const { t, language } = useLanguageContext();
  
  return (
    <Card 
      className="overflow-hidden h-full flex flex-col" 
      data-testid={`bundle-card-${bundle.id}`}
    >
      <div className="bg-primary/5 px-3 py-2 border-b border-card-border">
        <div className="flex items-center justify-between gap-2">
          {bundle.tag ? (
            <Badge className={`text-[10px] ${getTagColors(bundle.tag)}`}>
              {getTagIcon(bundle.tag)}
              <span className="ml-1">{bundle.tag}</span>
            </Badge>
          ) : (
            <div className="flex items-center gap-1.5">
              <Tag className="w-3 h-3 text-primary" />
              <span className="text-xs font-semibold">{t("bundle.recommended")}</span>
            </div>
          )}
        </div>
      </div>
      
      {bundle.items.length <= 3 ? (
        <div className="p-2 space-y-1.5 flex-1">
          {bundle.items.map((item, index) => (
            <BundleItemRow key={`${item.product.asahi_id}-${index}`} item={item} />
          ))}
        </div>
      ) : (
        <ScrollArea className={compact ? "flex-1 max-h-40" : "flex-1 max-h-48"}>
          <div className="p-2 space-y-1.5">
            {bundle.items.map((item, index) => (
              <BundleItemRow key={`${item.product.asahi_id}-${index}`} item={item} />
            ))}
          </div>
        </ScrollArea>
      )}
      
      <div className="px-3 py-2 bg-muted/30 border-t border-card-border mt-auto">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] text-muted-foreground">{t("bundle.total")} ({bundle.items.length}{t("bundle.items")})</p>
            <p className="text-sm font-bold">{formatPrice(bundle.total_price)}</p>
          </div>
          {onSelect && (
            <Button 
              size="sm" 
              onClick={() => onSelect(bundle)}
              className="gap-1.5"
              data-testid={`button-select-bundle-${bundle.id}`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="text-xs">{language === "ja" ? "このセットを選ぶ" : "Select this bundle"}</span>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

interface BundleGridProps {
  bundles: Bundle[];
  onBundleSelect?: (bundle: Bundle) => void;
}

export function BundleGrid({ bundles, onBundleSelect }: BundleGridProps) {
  if (bundles.length === 0) return null;
  
  const gridCols = bundles.length === 1 
    ? "grid-cols-1" 
    : bundles.length === 2 
      ? "grid-cols-1 sm:grid-cols-2" 
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  
  return (
    <div 
      className={`grid ${gridCols} gap-3 w-full animate-in fade-in zoom-in-95 duration-300`}
      data-testid="bundle-grid"
    >
      {bundles.map((bundle) => (
        <BundleCard 
          key={bundle.id} 
          bundle={bundle} 
          compact={bundles.length > 1} 
          onSelect={onBundleSelect}
        />
      ))}
    </div>
  );
}
