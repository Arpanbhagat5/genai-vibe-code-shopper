import { ExternalLink, ShoppingCart, Tag } from "lucide-react";
import { SiAmazon } from "react-icons/si";
import type { Bundle, BundleItem } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface BundleCardProps {
  bundle: Bundle;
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
      return <SiAmazon className="w-4 h-4" />;
    case "rakuten":
      return <span className="text-xs font-bold">R</span>;
    case "lohaco":
      return <span className="text-xs font-bold">L</span>;
    default:
      return <ShoppingCart className="w-4 h-4" />;
  }
}

function getPortalName(portal: string) {
  switch (portal) {
    case "amazon":
      return "Amazon";
    case "rakuten":
      return "楽天市場";
    case "lohaco":
      return "LOHACO";
    default:
      return portal;
  }
}

function getPortalColors(portal: string) {
  switch (portal) {
    case "amazon":
      return "bg-[#FF9900]/10 text-[#FF9900] border-[#FF9900]/20";
    case "rakuten":
      return "bg-[#BF0000]/10 text-[#BF0000] border-[#BF0000]/20";
    case "lohaco":
      return "bg-[#00A0E9]/10 text-[#00A0E9] border-[#00A0E9]/20";
    default:
      return "bg-muted text-muted-foreground";
  }
}

function BundleItemRow({ item }: { item: BundleItem }) {
  const offer = item.product.offers[item.portal];
  
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
      <div className="w-16 h-16 rounded-md bg-background flex items-center justify-center overflow-hidden flex-shrink-0">
        {item.product.image_url ? (
          <img 
            src={item.product.image_url} 
            alt={item.product.name_ja}
            className="w-full h-full object-contain"
          />
        ) : (
          <ShoppingCart className="w-6 h-6 text-muted-foreground" />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{item.product.name_ja}</p>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="secondary" className={`text-xs ${getPortalColors(item.portal)}`}>
            {getPortalIcon(item.portal)}
            <span className="ml-1">{getPortalName(item.portal)}</span>
          </Badge>
          {item.quantity > 1 && (
            <span className="text-xs text-muted-foreground">x{item.quantity}</span>
          )}
        </div>
      </div>
      
      <div className="text-right flex-shrink-0">
        <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
        {offer?.url && (
          <a
            href={offer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-primary flex items-center gap-1 justify-end hover:underline"
            data-testid={`link-buy-${item.product.asahi_id}`}
          >
            購入 <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
}

export function BundleCard({ bundle }: BundleCardProps) {
  return (
    <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-300">
      <Card className="overflow-hidden" data-testid={`bundle-card-${bundle.id}`}>
        <div className="bg-primary/5 px-4 py-3 border-b border-card-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-primary" />
              <span className="font-semibold">おすすめバンドル</span>
            </div>
            {bundle.occasion && (
              <Badge variant="secondary" className="text-xs">
                {bundle.occasion}
              </Badge>
            )}
          </div>
        </div>
        
        <ScrollArea className="max-h-64">
          <div className="p-3 space-y-2">
            {bundle.items.map((item, index) => (
              <BundleItemRow key={`${item.product.asahi_id}-${index}`} item={item} />
            ))}
          </div>
        </ScrollArea>
        
        <div className="px-4 py-3 bg-muted/30 border-t border-card-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">合計金額</p>
              <p className="text-xl font-bold">{formatPrice(bundle.total_price)}</p>
            </div>
            {bundle.savings && bundle.savings > 0 && (
              <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                {formatPrice(bundle.savings)} お得
              </Badge>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
