import { useState, useEffect } from "react";
import { History, Package, ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguageContext } from "@/hooks/useLanguage";

export interface OrderHistoryItem {
  id: string;
  timestamp: number;
  items: { name: string; portal: string; quantity: number }[];
  totalPrice: number;
  deliveryDate: string;
  deliveryTime: string;
  orderNumbers: { portal: string; orderNumber: string }[];
}

const STORAGE_KEY = "agentic_shopping_order_history";

export function getOrderHistory(): OrderHistoryItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveOrderToHistory(order: OrderHistoryItem): void {
  const history = getOrderHistory();
  history.unshift(order);
  if (history.length > 10) history.pop();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function clearOrderHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
  }).format(price);
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("ja-JP", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

interface OrderHistoryProps {
  onOrderPlaced?: OrderHistoryItem;
}

export function OrderHistory({ onOrderPlaced }: OrderHistoryProps) {
  const { language } = useLanguageContext();
  const [orders, setOrders] = useState<OrderHistoryItem[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  useEffect(() => {
    setOrders(getOrderHistory());
  }, []);

  useEffect(() => {
    if (onOrderPlaced) {
      saveOrderToHistory(onOrderPlaced);
      setOrders(getOrderHistory());
      setIsExpanded(true);
    }
  }, [onOrderPlaced]);

  const handleClearHistory = () => {
    clearOrderHistory();
    setOrders([]);
  };

  if (orders.length === 0) {
    return null;
  }

  return (
    <Card className="overflow-hidden" data-testid="order-history">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-3 hover-elevate transition-colors"
        data-testid="button-toggle-history"
      >
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">
            {language === "ja" ? "注文履歴" : "Order History"}
          </span>
          <Badge variant="secondary" className="text-xs">
            {orders.length}
          </Badge>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t">
          <ScrollArea className="max-h-64">
            <div className="p-2 space-y-2">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-md border bg-muted/30 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                    className="w-full flex items-center justify-between p-2 hover-elevate text-left"
                    data-testid={`order-${order.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Package className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                        <span className="text-xs font-medium truncate">
                          {order.items.length} {language === "ja" ? "点" : "items"}
                        </span>
                        <span className="text-xs text-primary font-medium">
                          {formatPrice(order.totalPrice)}
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {formatDate(order.timestamp)}
                      </p>
                    </div>
                    {expandedOrder === order.id ? (
                      <ChevronUp className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>

                  {expandedOrder === order.id && (
                    <div className="px-2 pb-2 pt-1 border-t bg-background/50">
                      <div className="space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs">
                            <span className="truncate flex-1">{item.name}</span>
                            <Badge variant="outline" className="text-[10px] ml-1">
                              {item.portal}
                            </Badge>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 pt-2 border-t text-[10px] text-muted-foreground">
                        <p>{language === "ja" ? "配送" : "Delivery"}: {order.deliveryDate}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-2 border-t">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearHistory}
              className="w-full text-xs text-muted-foreground gap-1"
              data-testid="button-clear-history"
            >
              <Trash2 className="w-3 h-3" />
              {language === "ja" ? "履歴をクリア" : "Clear History"}
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
