import { useState, useEffect } from "react";
import { History, Package, Truck, CheckCircle, XCircle, Clock, ChevronDown, ChevronUp, Trash2, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useLanguageContext } from "@/hooks/useLanguage";

export type OrderStatus = "order_placed" | "delivering_today" | "delivered" | "cancelled";

export interface OrderHistoryItem {
  id: string;
  timestamp: number;
  items: { name: string; portal: string; quantity: number }[];
  totalPrice: number;
  deliveryDate: string;
  deliveryTime: string;
  orderNumbers: { portal: string; orderNumber: string }[];
  status: OrderStatus;
  isUnread?: boolean;
}

const STORAGE_KEY = "agentic_shopping_order_history";

const STATUS_CONFIG: Record<OrderStatus, {
  labelJa: string;
  labelEn: string;
  descJa: string;
  descEn: string;
  icon: typeof Package;
  colorClass: string;
  bgClass: string;
}> = {
  order_placed: {
    labelJa: "注文完了",
    labelEn: "Order Placed",
    descJa: "ご注文を受け付けました",
    descEn: "Your order has been confirmed",
    icon: Clock,
    colorClass: "text-blue-600 dark:text-blue-400",
    bgClass: "bg-blue-500/10 border-blue-500/30",
  },
  delivering_today: {
    labelJa: "本日配送中",
    labelEn: "Delivering Today",
    descJa: "お届け中です",
    descEn: "Your order is on its way",
    icon: Truck,
    colorClass: "text-amber-600 dark:text-amber-400",
    bgClass: "bg-amber-500/10 border-amber-500/30",
  },
  delivered: {
    labelJa: "配送完了",
    labelEn: "Delivered",
    descJa: "お届け済みです",
    descEn: "Successfully delivered",
    icon: CheckCircle,
    colorClass: "text-green-600 dark:text-green-400",
    bgClass: "bg-green-500/10 border-green-500/30",
  },
  cancelled: {
    labelJa: "キャンセル",
    labelEn: "Cancelled",
    descJa: "この注文はキャンセルされました",
    descEn: "This order was cancelled",
    icon: XCircle,
    colorClass: "text-red-600 dark:text-red-400",
    bgClass: "bg-red-500/10 border-red-500/30",
  },
};

const MOCK_ORDERS: OrderHistoryItem[] = [
  {
    id: "mock-delivering-today",
    timestamp: Date.now() - 1000 * 60 * 60 * 3,
    items: [
      { name: "アサヒ スーパードライ 350ml×24", portal: "amazon", quantity: 1 },
      { name: "ウィルキンソン タンサン 500ml×24", portal: "amazon", quantity: 1 },
    ],
    totalPrice: 6745,
    deliveryDate: new Date().toLocaleDateString("ja-JP", { month: "long", day: "numeric" }),
    deliveryTime: "14:00-16:00",
    orderNumbers: [{ portal: "amazon", orderNumber: "AMAZON-2026011308-XK7P2M" }],
    status: "delivering_today",
    isUnread: false,
  },
  {
    id: "mock-delivered",
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3,
    items: [
      { name: "アサヒ 生ビール（マルエフ）350ml×6", portal: "rakuten", quantity: 2 },
      { name: "アマノフーズ いつものおみそ汁 バラエティ 10食", portal: "lohaco", quantity: 1 },
    ],
    totalPrice: 4596,
    deliveryDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toLocaleDateString("ja-JP", { month: "long", day: "numeric" }),
    deliveryTime: "10:00-12:00",
    orderNumbers: [
      { portal: "rakuten", orderNumber: "RAKUTEN-2026011005-AB3C9Z" },
      { portal: "lohaco", orderNumber: "LOHACO-2026011005-QR8T4W" },
    ],
    status: "delivered",
    isUnread: false,
  },
  {
    id: "mock-cancelled",
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5,
    items: [
      { name: "アサヒ ドライゼロ 350ml×24", portal: "amazon", quantity: 1 },
    ],
    totalPrice: 2591,
    deliveryDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toLocaleDateString("ja-JP", { month: "long", day: "numeric" }),
    deliveryTime: "18:00-20:00",
    orderNumbers: [{ portal: "amazon", orderNumber: "AMAZON-2026010803-YN5K8J" }],
    status: "cancelled",
    isUnread: false,
  },
];

export function getOrderHistory(): OrderHistoryItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    let orders: OrderHistoryItem[] = stored ? JSON.parse(stored) : [];
    
    const hasValidStatus = orders.every(o => o.status && STATUS_CONFIG[o.status]);
    if (orders.length === 0 || !hasValidStatus) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_ORDERS));
      return MOCK_ORDERS;
    }
    
    orders = orders.map(o => ({
      ...o,
      status: o.status || "order_placed",
    }));
    
    return orders;
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_ORDERS));
    return MOCK_ORDERS;
  }
}

export function saveOrderToHistory(order: Omit<OrderHistoryItem, "status" | "isUnread">): void {
  const history = getOrderHistory().filter(o => !o.id.startsWith("mock-"));
  const newOrder: OrderHistoryItem = {
    ...order,
    status: "order_placed",
    isUnread: true,
  };
  const mockOrders = getOrderHistory().filter(o => o.id.startsWith("mock-"));
  const allOrders = [newOrder, ...history, ...mockOrders].slice(0, 10);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allOrders));
}

export function clearOrderHistory(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_ORDERS));
}

export function markOrdersAsRead(): void {
  const orders = getOrderHistory().map(o => ({ ...o, isUnread: false }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" }).format(price);
}

function formatDate(timestamp: number, language: string): string {
  return new Date(timestamp).toLocaleDateString(language === "ja" ? "ja-JP" : "en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getPortalColor(portal: string): string {
  switch (portal) {
    case "amazon": return "bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30";
    case "rakuten": return "bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30";
    case "lohaco": return "bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30";
    default: return "bg-muted text-muted-foreground";
  }
}

function getPortalName(portal: string): string {
  switch (portal) {
    case "amazon": return "Amazon";
    case "rakuten": return "楽天";
    case "lohaco": return "LOHACO";
    default: return portal;
  }
}

interface OrderHistoryModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
}

export function OrderHistoryModal({ open, onOpenChange, trigger }: OrderHistoryModalProps) {
  const { language } = useLanguageContext();
  const [orders, setOrders] = useState<OrderHistoryItem[]>([]);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  useEffect(() => {
    setOrders(getOrderHistory());
  }, [open]);

  useEffect(() => {
    if (open) {
      markOrdersAsRead();
      setOrders(getOrderHistory());
    }
  }, [open]);

  const handleClearHistory = () => {
    clearOrderHistory();
    setOrders(getOrderHistory());
  };

  const unreadCount = orders.filter(o => o.isUnread).length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            {trigger || (
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                data-testid="button-open-history"
              >
                <History className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Button>
            )}
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>
          {language === "ja" ? "注文履歴" : "Order History"}
        </TooltipContent>
      </Tooltip>
      <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col" data-testid="modal-order-history">
        <DialogHeader className="pb-4 border-b">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <History className="w-5 h-5 text-primary" />
            {language === "ja" ? "注文履歴" : "Order History"}
            {orders.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {orders.length} {language === "ja" ? "件" : "orders"}
              </Badge>
            )}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {language === "ja" ? "過去の注文一覧" : "View your past orders"}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 -mx-6 px-6">
          {orders.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>{language === "ja" ? "注文履歴がありません" : "No order history"}</p>
            </div>
          ) : (
            <div className="space-y-3 py-2">
              {orders.map((order) => {
                const config = STATUS_CONFIG[order.status];
                const StatusIcon = config.icon;
                const isExpanded = expandedOrder === order.id;

                return (
                  <div
                    key={order.id}
                    className={`rounded-lg border transition-all ${config.bgClass} ${order.isUnread ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}
                    data-testid={`order-item-${order.id}`}
                  >
                    <button
                      onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                      className="w-full p-4 text-left hover-elevate rounded-lg"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <div className={`p-2 rounded-full ${config.bgClass}`}>
                            <StatusIcon className={`w-4 h-4 ${config.colorClass}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-sm font-semibold ${config.colorClass}`}>
                                {language === "ja" ? config.labelJa : config.labelEn}
                              </span>
                              {order.isUnread && (
                                <Badge className="text-[10px] px-1.5 py-0">NEW</Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {language === "ja" ? config.descJa : config.descEn}
                            </p>
                            <div className="flex items-center gap-2 mt-2 flex-wrap">
                              <span className="text-sm font-medium">{formatPrice(order.totalPrice)}</span>
                              <span className="text-xs text-muted-foreground">•</span>
                              <span className="text-xs text-muted-foreground">
                                {order.items.length} {language === "ja" ? "点" : "items"}
                              </span>
                              <span className="text-xs text-muted-foreground">•</span>
                              <span className="text-xs text-muted-foreground">
                                {formatDate(order.timestamp, language)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                          )}
                        </div>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-4 pb-4 pt-0 border-t border-border/50 mt-2">
                        <div className="mt-3 space-y-3">
                          <div>
                            <h4 className="text-xs font-medium text-muted-foreground mb-1.5">
                              {language === "ja" ? "注文内容" : "Items"}
                            </h4>
                            <div className="space-y-1">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-1.5 text-sm">
                                  <span className="truncate flex-1">{item.name}</span>
                                  {item.quantity > 1 && (
                                    <span className="text-xs text-muted-foreground">×{item.quantity}</span>
                                  )}
                                  <Badge variant="outline" className={`text-[9px] px-1.5 py-0 ${getPortalColor(item.portal)}`}>
                                    {getPortalName(item.portal)}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border/50">
                            <div>
                              <h4 className="text-xs font-medium text-muted-foreground mb-1">
                                {language === "ja" ? "配送予定" : "Delivery"}
                              </h4>
                              <p className="text-sm">{order.deliveryDate}</p>
                              <p className="text-xs text-muted-foreground">{order.deliveryTime}</p>
                            </div>
                            <div>
                              <h4 className="text-xs font-medium text-muted-foreground mb-1">
                                {language === "ja" ? "注文番号" : "Order Numbers"}
                              </h4>
                              <div className="space-y-1">
                                {order.orderNumbers.map((on, idx) => (
                                  <div key={idx} className="flex items-center gap-1">
                                    <Badge variant="outline" className={`text-[9px] ${getPortalColor(on.portal)}`}>
                                      {getPortalName(on.portal)}
                                    </Badge>
                                    <span className="text-[10px] font-mono text-muted-foreground truncate">
                                      {on.orderNumber}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {order.status !== "cancelled" && (
                            <div className="pt-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="w-full text-xs gap-1"
                                data-testid={`button-track-${order.id}`}
                              >
                                <ExternalLink className="w-3 h-3" />
                                {language === "ja" ? "配送状況を確認" : "Track Delivery"}
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>

        {orders.length > 0 && (
          <div className="pt-4 border-t mt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearHistory}
              className="w-full text-xs text-muted-foreground gap-1"
              data-testid="button-clear-history"
            >
              <Trash2 className="w-3 h-3" />
              {language === "ja" ? "履歴をリセット" : "Reset History"}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
