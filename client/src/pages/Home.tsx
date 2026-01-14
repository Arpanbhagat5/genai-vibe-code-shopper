import { useState, useEffect, useRef } from "react";
import { Menu, X, MessageSquare, ShoppingBag, RotateCcw } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import type { ChatMessage as ChatMessageType, Product, Bundle } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { AgeVerificationModal } from "@/components/AgeVerificationModal";
import { ChatMessage, TypingIndicator } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { DynamicContentPanel } from "@/components/DynamicContentPanel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { FollowUpChips, ModifyConditionsButton, type ChipSelections } from "@/components/FollowUpChips";
import { DeliveryFlow } from "@/components/DeliveryFlow";
import { OrderReceipt } from "@/components/OrderReceipt";
import { OrderHistoryModal, saveOrderToHistory, type OrderHistoryItem } from "@/components/OrderHistoryModal";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguageContext } from "@/hooks/useLanguage";

interface UseCaseChip {
  id: string;
  label_ja: string;
  label_en: string;
  icon: string;
  category: "personal" | "business";
}

export default function Home() {
  const { t, language } = useLanguageContext();
  const [showAgeModal, setShowAgeModal] = useState(false);
  const [ageVerified, setAgeVerified] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [useCaseChips, setUseCaseChips] = useState<UseCaseChip[]>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showFollowUpChips, setShowFollowUpChips] = useState(false);
  const [isModifyMode, setIsModifyMode] = useState(false);
  const [lastSelections, setLastSelections] = useState<ChipSelections>({});
  const [hasReceivedBundles, setHasReceivedBundles] = useState(false);
  const [pendingAlcoholMessage, setPendingAlcoholMessage] = useState<string | null>(null);
  const [selectedBundle, setSelectedBundle] = useState<Bundle | null>(null);
  const [showDeliveryFlow, setShowDeliveryFlow] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState<{
    orderNumbers: { portal: string; orderNumber: string }[];
    items: { name: string; portal: string; price: number; quantity: number }[];
    totalPrice: number;
    deliveryDate: string;
    deliveryTime: string;
  } | null>(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [lastCategoryIntent, setLastCategoryIntent] = useState<string | undefined>(undefined);
  const [previousDeliveryContext, setPreviousDeliveryContext] = useState<{ date: string; time: string } | null>(null);
  const [selectedBundleIds, setSelectedBundleIds] = useState<Set<string>>(new Set());
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const stored = localStorage.getItem("ageVerified");
    if (stored === "true") {
      setAgeVerified(true);
    }
  }, []);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  
  useEffect(() => {
    initializeSession();
  }, []);
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  const initializeSession = async () => {
    try {
      const response = await fetch("/api/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      setSessionId(data.session.id);
      setProducts(data.products);
      setUseCaseChips(data.useCaseChips);
      
      if (data.session.messages && data.session.messages.length > 0) {
        setMessages(data.session.messages);
      }
    } catch (error) {
      console.error("Failed to initialize session:", error);
    }
  };
  
  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", {
        session_id: sessionId,
        message,
        language,
      });
      return response.json();
    },
    onMutate: async (message) => {
      const userMessage: ChatMessageType = {
        id: `user-${Date.now()}`,
        role: "user",
        content: message,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMessage]);
    },
    onSuccess: (data) => {
      if (data.message) {
        setMessages((prev) => [...prev, data.message]);
        
        if (data.message.category_intent) {
          setLastCategoryIntent(data.message.category_intent);
        }
        
        const hasBundles = data.message.bundles && data.message.bundles.length > 0;
        const content = data.message.content;
        
        const isAskingInitialInfo = 
          (content.includes("何人") || content.includes("how many") || content.includes("人数")) ||
          (content.includes("予算") || content.includes("budget")) ||
          (content.includes("どれくらい") && content.includes("人"));
        
        if (hasBundles) {
          setShowFollowUpChips(false);
          setIsModifyMode(false);
          setHasReceivedBundles(true);
        } else if (isAskingInitialInfo) {
          setShowFollowUpChips(true);
          setHasReceivedBundles(false);
        } else {
          setShowFollowUpChips(false);
          setHasReceivedBundles(false);
        }
      }
    },
    onError: (error) => {
      console.error("Chat error:", error);
      const errorMessage: ChatMessageType = {
        id: `error-${Date.now()}`,
        role: "assistant",
        content: "申し訳ございません。エラーが発生しました。もう一度お試しください。",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    },
  });
  
  const handleAgeConfirm = () => {
    setShowAgeModal(false);
    setAgeVerified(true);
    localStorage.setItem("ageVerified", "true");
    if (pendingAlcoholMessage) {
      chatMutation.mutate(pendingAlcoholMessage);
      setPendingAlcoholMessage(null);
    }
  };
  
  const handleAgeReject = () => {
    setShowAgeModal(false);
    setPendingAlcoholMessage(null);
    const rejectMessage: ChatMessageType = {
      id: `system-${Date.now()}`,
      role: "assistant",
      content: language === "ja" 
        ? "申し訳ございませんが、アルコール製品のご案内は20歳以上の方に限らせていただいております。ノンアルコール飲料や食品のご案内は引き続き可能です。"
        : "We're sorry, but alcohol product recommendations are only available to those 20 years or older. We can still assist you with non-alcoholic beverages and food items.",
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, rejectMessage]);
  };
  
  const handleResetSession = () => {
    localStorage.clear();
    window.location.reload();
  };
  
  const containsAlcoholKeywords = (message: string): boolean => {
    const alcoholKeywords = [
      "ビール", "beer", "酒", "sake", "アルコール", "alcohol",
      "スーパードライ", "super dry", "マルエフ", "生ジョッキ缶",
      "ワイン", "wine", "ウイスキー", "whiskey", "焼酎", "日本酒",
      "飲み会", "パーティー", "乾杯", "居酒屋", "バー",
      "晩酌", "宴会", "忘年会", "新年会", "歓迎会", "送別会",
      "飲み", "お酒", "缶ビール", "生ビール", "ドラフト"
    ];
    const lowerMessage = message.toLowerCase();
    const hasKeyword = alcoholKeywords.some(keyword => lowerMessage.includes(keyword.toLowerCase()));
    const hasBeerPartyPattern = /beer\s*(party|パーティ)/i.test(message) || 
                               /ビール\s*(パーティ|party)/i.test(message);
    return hasKeyword || hasBeerPartyPattern;
  };
  
  const handleSendMessage = (message: string) => {
    if (!sessionId) return;
    
    if (!ageVerified && containsAlcoholKeywords(message)) {
      setPendingAlcoholMessage(message);
      setShowAgeModal(true);
      return;
    }
    
    // Clear order state when user continues chatting after order placement
    if (orderPlaced) {
      setOrderPlaced(false);
      setOrderDetails(null);
      setSelectedBundle(null);
    }
    
    chatMutation.mutate(message);
    setShowFollowUpChips(false);
    setIsModifyMode(false);
  };

  const handleChipSubmit = (message: string, selections: ChipSelections) => {
    setLastSelections(selections);
    handleSendMessage(message);
  };

  const handleModifyConditions = () => {
    setIsModifyMode(true);
    setShowFollowUpChips(true);
  };
  
  const handleChipSelect = (chip: UseCaseChip) => {
    const chipMessages: Record<string, { ja: string; en: string }> = {
      home_party: { 
        ja: "今度ホームパーティーやるんだけど、おすすめのお酒ある？", 
        en: "I'm throwing a home party soon. What drinks do you recommend?" 
      },
      bbq: { 
        ja: "BBQに持っていくビールを探してるんだけど", 
        en: "Looking for beers to bring to a BBQ" 
      },
      gift: { 
        ja: "お酒好きな人へのギフトを探してて", 
        en: "I'm looking for a gift for someone who loves drinks" 
      },
      home_stock: { 
        ja: "家用にビールをまとめ買いしたいんだけど", 
        en: "Want to stock up on beer for home" 
      },
      izakaya_stock: { 
        ja: "居酒屋の在庫補充をお願いしたいんですが", 
        en: "Need to restock our bar's inventory" 
      },
      office_pantry: { 
        ja: "オフィスのパントリー用に飲み物を補充したくて", 
        en: "Looking to restock drinks for our office pantry" 
      },
      event_catering: { 
        ja: "イベント用に大量注文したいんですが", 
        en: "Need to place a bulk order for an event" 
      },
      restaurant: { 
        ja: "レストラン向けに仕入れを検討してるんですが", 
        en: "Looking into procurement for our restaurant" 
      },
    };
    
    const msg = chipMessages[chip.id];
    const message = language === "ja" ? msg?.ja : msg?.en;
    if (message) {
      setInputMessage(message);
    }
    if (isMobile) {
      setIsPanelOpen(false);
    }
  };

  const handleBundleSelect = (bundle: Bundle) => {
    setSelectedBundle(bundle);
    setSelectedBundleIds(prev => {
      const newSet = new Set(prev);
      newSet.add(bundle.id);
      return newSet;
    });
    setShowDeliveryFlow(true);
    setHasReceivedBundles(false);
    
    const itemCount = bundle.items.length;
    const totalPrice = new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" }).format(bundle.total_price);
    
    const confirmMessage: ChatMessageType = {
      id: `system-bundle-${Date.now()}`,
      role: "assistant",
      content: language === "ja"
        ? `素敵な選択ですね！「${bundle.tag || "おすすめセット"}」（${itemCount}点、${totalPrice}）を承りました。\n\nそれでは、ご都合の良い配送日時をお選びください。ご自宅への配送を手配いたします。`
        : `Great choice! I've noted the "${bundle.tag || "Recommended Bundle"}" (${itemCount} items, ${totalPrice}).\n\nNow, when would you like this delivered? Please select a date and time that works best for you.`,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, confirmMessage]);
  };

  const handleDeliveryConfirm = async (date: string, time: string) => {
    if (!selectedBundle) return;
    
    const delay = 3000 + Math.random() * 2000;
    await new Promise(resolve => setTimeout(resolve, delay));
    
    const portals = Array.from(new Set(selectedBundle.items.map(item => item.portal)));
    const orderNumbers = portals.map(portal => ({
      portal,
      orderNumber: `${portal.toUpperCase()}-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    }));
    
    const items = selectedBundle.items.map(item => {
      const itemName = item.external_product?.name || item.product?.name_ja || "Unknown Item";
      return {
        name: itemName,
        portal: item.portal,
        price: item.price,
        quantity: item.quantity,
      };
    });
    
    try {
      await apiRequest("POST", `/api/session/${sessionId}/delivery-context`, {
        date,
        time,
        occasion: selectedBundle.occasion,
        guest_count: undefined,
      });
      await apiRequest("POST", `/api/session/${sessionId}/spent`, {
        amount: selectedBundle.total_price,
      });
    } catch (error) {
      console.error("Failed to persist delivery context:", error);
    }
    
    const orderDetailsData = {
      orderNumbers,
      items,
      totalPrice: selectedBundle.total_price,
      deliveryDate: date,
      deliveryTime: time,
    };
    
    setOrderDetails(orderDetailsData);
    
    saveOrderToHistory({
      id: `order-${Date.now()}`,
      timestamp: Date.now(),
      items: items.map(i => ({ name: i.name, portal: i.portal, quantity: i.quantity })),
      totalPrice: selectedBundle.total_price,
      deliveryDate: date,
      deliveryTime: time,
      orderNumbers,
    });
    
    setOrderPlaced(true);
    setShowDeliveryFlow(false);
    setPreviousDeliveryContext({ date, time });
    
    const orderMessage: ChatMessageType = {
      id: `order-${Date.now()}`,
      role: "assistant",
      content: language === "ja"
        ? `他にお探しのものはありますか？追加のおつまみや、次回のイベント用のストックなど、お気軽にご相談ください。`
        : `Is there anything else you're looking for? I can help with snacks, drinks for your next event, or building up your home stock.`,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, orderMessage]);
  };
    
  return (
    <div className="h-screen flex flex-col bg-background" data-testid="page-home">
      <header className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/80 backdrop-blur-lg sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">A</span>
          </div>
          <div>
            <h1 className="text-sm font-semibold">{t("app.title")}</h1>
            <p className="text-[10px] text-muted-foreground">{t("app.subtitle")}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <OrderHistoryModal 
            open={showHistoryModal} 
            onOpenChange={setShowHistoryModal}
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={handleResetSession}
            title={t("reset.session")}
            data-testid="button-reset-age"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          <LanguageToggle />
          <ThemeToggle />
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsPanelOpen(!isPanelOpen)}
              data-testid="button-toggle-panel"
            >
              {isPanelOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <ShoppingBag className="w-5 h-5" />
              )}
            </Button>
          )}
        </div>
      </header>
      
      <div className="flex-1 flex overflow-hidden">
        <div className={`flex-1 flex flex-col ${!isMobile ? "w-[60%]" : "w-full"}`}>
          <ScrollArea className="flex-1 p-4">
            <div className="max-w-3xl mx-auto space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold mb-2">
                    {t("greeting.title")}
                  </h2>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto mb-4">
                    {t("greeting.message")}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {useCaseChips.slice(0, 4).map((chip) => (
                      <Button
                        key={chip.id}
                        variant="outline"
                        size="sm"
                        onClick={() => handleChipSelect(chip)}
                        className="text-xs"
                        data-testid={`quick-chip-${chip.id}`}
                      >
                        {language === "ja" ? chip.label_ja : chip.label_en}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              
              {messages.map((message) => (
                <ChatMessage 
                  key={message.id} 
                  message={message} 
                  onBundleSelect={!showDeliveryFlow && !orderPlaced ? handleBundleSelect : undefined}
                  selectedBundleIds={selectedBundleIds}
                />
              ))}
              
              {chatMutation.isPending && <TypingIndicator />}
              
              {showFollowUpChips && !chatMutation.isPending && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <FollowUpChips
                    onSubmit={handleChipSubmit}
                    isLoading={chatMutation.isPending}
                    initialSelections={isModifyMode ? lastSelections : { 
                      preference: lastCategoryIntent === "soft_drink" ? "non-alcohol" 
                        : lastCategoryIntent === "low_alc" ? "non-alcohol"
                        : lastCategoryIntent === "snacks" ? "snacks"
                        : lastCategoryIntent === "mixed" ? "mixed"
                        : lastCategoryIntent === "beer" ? "beer"
                        : undefined 
                    }}
                    isModifyMode={isModifyMode}
                    categoryContext={
                      lastCategoryIntent === "beer" ? "beer"
                      : lastCategoryIntent === "soft_drink" || lastCategoryIntent === "low_alc" ? "soft_drink"
                      : lastCategoryIntent === "mixed" ? "mixed"
                      : "none"
                    }
                  />
                </div>
              )}
              
              {hasReceivedBundles && !showFollowUpChips && !chatMutation.isPending && !showDeliveryFlow && !orderPlaced && (
                <div className="flex justify-center animate-in fade-in duration-300">
                  <ModifyConditionsButton
                    onClick={handleModifyConditions}
                    disabled={chatMutation.isPending}
                  />
                </div>
              )}
              
              {showDeliveryFlow && selectedBundle && (
                <DeliveryFlow
                  onConfirm={(date, time) => {
                    handleDeliveryConfirm(date, time);
                  }}
                  onCancel={() => {
                    setShowDeliveryFlow(false);
                    setSelectedBundle(null);
                    setHasReceivedBundles(true);
                  }}
                  previousDelivery={previousDeliveryContext}
                />
              )}
              
              {orderPlaced && orderDetails && (
                <OrderReceipt orderDetails={orderDetails} />
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
          
          <ChatInput
            onSend={(msg) => {
              handleSendMessage(msg);
              setInputMessage("");
            }}
            isLoading={chatMutation.isPending}
            value={inputMessage}
            onChange={setInputMessage}
          />
        </div>
        
        {!isMobile && (
          <div className="w-[40%] h-full animate-in fade-in slide-in-from-right-4 duration-300">
            <DynamicContentPanel
              products={products}
              useCaseChips={useCaseChips}
              onChipSelect={handleChipSelect}
              showcaseCategory={
                lastCategoryIntent === "beer" ? "beer" 
                : lastCategoryIntent === "soft_drink" || lastCategoryIntent === "low_alc" ? "soft_drink"
                : "none"
              }
            />
          </div>
        )}
        
        {isMobile && isPanelOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-40 animate-in fade-in duration-200"
              onClick={() => setIsPanelOpen(false)}
            />
            <div className="fixed inset-y-0 right-0 w-[85%] max-w-md z-50 shadow-2xl animate-in slide-in-from-right duration-300">
              <DynamicContentPanel
                products={products}
                useCaseChips={useCaseChips}
                onChipSelect={handleChipSelect}
                showcaseCategory={
                  lastCategoryIntent === "beer" ? "beer" 
                  : lastCategoryIntent === "soft_drink" || lastCategoryIntent === "low_alc" ? "soft_drink"
                  : "none"
                }
              />
            </div>
          </>
        )}
      </div>
      
      <AgeVerificationModal
        isOpen={showAgeModal}
        onConfirm={handleAgeConfirm}
        onReject={handleAgeReject}
      />
    </div>
  );
}
