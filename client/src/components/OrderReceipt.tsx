import { CheckCircle, Package, Truck, Receipt, PartyPopper } from "lucide-react";
import { SiAmazon } from "react-icons/si";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useLanguageContext } from "@/hooks/useLanguage";

interface OrderDetails {
  orderNumbers: { portal: string; orderNumber: string }[];
  items: { name: string; portal: string; price: number; quantity: number }[];
  totalPrice: number;
  deliveryDate: string;
  deliveryTime: string;
}

interface OrderReceiptProps {
  orderDetails: OrderDetails;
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
      return <span className="text-sm font-bold text-[#BF0000]">R</span>;
    case "lohaco":
      return <span className="text-sm font-bold text-[#00A0E9]">L</span>;
    default:
      return <Package className="w-4 h-4" />;
  }
}

function getPortalName(portal: string) {
  switch (portal) {
    case "amazon":
      return "Amazon";
    case "rakuten":
      return "Rakuten";
    case "lohaco":
      return "LOHACO";
    default:
      return portal;
  }
}

function getPortalColor(portal: string) {
  switch (portal) {
    case "amazon":
      return "bg-[#FF9900]/10 text-[#FF9900] border-[#FF9900]/30";
    case "rakuten":
      return "bg-[#BF0000]/10 text-[#BF0000] border-[#BF0000]/30";
    case "lohaco":
      return "bg-[#00A0E9]/10 text-[#00A0E9] border-[#00A0E9]/30";
    default:
      return "bg-muted text-muted-foreground";
  }
}

export function OrderReceipt({ orderDetails }: OrderReceiptProps) {
  const { language } = useLanguageContext();

  return (
    <Card className="overflow-hidden animate-in fade-in zoom-in-95 duration-500" data-testid="order-receipt">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          <h3 className="font-bold">
            {language === "ja" ? "注文完了" : "Order Confirmed"}
          </h3>
          <PartyPopper className="w-5 h-5 ml-auto" />
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Receipt className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {language === "ja" ? "注文番号" : "Order Number(s)"}
            </span>
          </div>
          <div className="space-y-2">
            {orderDetails.orderNumbers.map((order) => (
              <div 
                key={order.orderNumber}
                className="flex items-center gap-2 p-2 rounded-md bg-muted/50"
              >
                <Badge className={`${getPortalColor(order.portal)} gap-1`}>
                  {getPortalIcon(order.portal)}
                  <span>{getPortalName(order.portal)}</span>
                </Badge>
                <code className="text-xs font-mono flex-1">{order.orderNumber}</code>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {language === "ja" ? "注文内容" : "Order Items"}
            </span>
          </div>
          <div className="space-y-2">
            {orderDetails.items.map((item, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-2 rounded-md bg-muted/50"
              >
                <div className="flex-1">
                  <p className="text-sm">{item.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className={`text-[10px] ${getPortalColor(item.portal)}`}>
                      {getPortalName(item.portal)}
                    </Badge>
                    {item.quantity > 1 && (
                      <span className="text-xs text-muted-foreground">x{item.quantity}</span>
                    )}
                  </div>
                </div>
                <span className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <span className="font-medium">{language === "ja" ? "合計" : "Total"}</span>
          <span className="text-lg font-bold text-primary">{formatPrice(orderDetails.totalPrice)}</span>
        </div>

        <Separator />

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {language === "ja" ? "配送予定" : "Delivery Schedule"}
            </span>
          </div>
          <div className="p-3 rounded-md bg-primary/5 border border-primary/20">
            <p className="text-sm">
              <span className="font-medium">{orderDetails.deliveryDate}</span>
              <span className="mx-2 text-muted-foreground">|</span>
              <span>{orderDetails.deliveryTime}</span>
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <p className="text-sm text-muted-foreground">
            {language === "ja" 
              ? "ご注文ありがとうございました！" 
              : "Thank you for your order!"}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            {language === "ja" 
              ? "右上の注文履歴ボタンからいつでも確認できます" 
              : "View your orders anytime from the history button"}
          </p>
        </div>
      </div>
    </Card>
  );
}
