import { useState, useEffect, useRef } from "react";
import { Menu, X, MessageSquare, ShoppingBag, RotateCcw } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import type { ChatMessage as ChatMessageType, Product } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { AgeVerificationModal } from "@/components/AgeVerificationModal";
import { ChatMessage, TypingIndicator } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { DynamicContentPanel } from "@/components/DynamicContentPanel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { FollowUpChips, ModifyConditionsButton, type ChipSelections } from "@/components/FollowUpChips";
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
  const [showAgeModal, setShowAgeModal] = useState(true);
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
  const [targetChipGroup, setTargetChipGroup] = useState<"budget" | "headcount" | "preference" | null>(null);
  const [textTriggeredChips, setTextTriggeredChips] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const stored = localStorage.getItem("ageVerified");
    if (stored === "true") {
      setShowAgeModal(false);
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
    if (ageVerified) {
      initializeSession();
    }
  }, [ageVerified]);
  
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
        
        // Check if backend triggered chips for specific group (text-based modification)
        if (data.showFollowUpChips) {
          setShowFollowUpChips(true);
          setTargetChipGroup(data.showFollowUpChips);
          setTextTriggeredChips(true);
          setIsModifyMode(false);
          return;
        }
        
        const hasBundles = data.message.bundles && data.message.bundles.length > 0;
        const content = data.message.content;
        const hasQuestionMark = content.includes("？") || content.includes("?");
        const hasFollowUpKeywords = 
          content.includes("教えて") || 
          content.includes("どの") || 
          content.includes("何人") ||
          content.includes("予算") ||
          content.includes("どれくらい");
        const isAskingFollowUp = !hasBundles && (hasQuestionMark || hasFollowUpKeywords);
        
        if (hasBundles) {
          setShowFollowUpChips(false);
          setIsModifyMode(false);
          setHasReceivedBundles(true);
          setTargetChipGroup(null);
          setTextTriggeredChips(false);
        } else if (isAskingFollowUp) {
          setShowFollowUpChips(true);
          setHasReceivedBundles(false);
          setTargetChipGroup(null);
          setTextTriggeredChips(false);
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
  };
  
  const handleAgeReject = () => {
    window.location.href = "https://www.google.com";
  };
  
  const handleResetAgeVerification = () => {
    localStorage.removeItem("ageVerified");
    setShowAgeModal(true);
    setAgeVerified(false);
  };
  
  const handleSendMessage = (message: string) => {
    if (sessionId) {
      chatMutation.mutate(message);
      setShowFollowUpChips(false);
      setIsModifyMode(false);
      setTargetChipGroup(null);
      setTextTriggeredChips(false);
    }
  };

  const handleChipSubmit = (message: string, selections: ChipSelections) => {
    setLastSelections(selections);
    handleSendMessage(message);
  };

  const handleModifyConditions = () => {
    setIsModifyMode(true);
    setShowFollowUpChips(true);
    setTargetChipGroup(null);
    setTextTriggeredChips(false);
  };
  
  const handleChipSelect = (chip: UseCaseChip) => {
    const label = language === "ja" ? chip.label_ja : chip.label_en;
    const message = language === "ja"
      ? chip.category === "personal"
        ? `${label}について相談したいです。`
        : `${label}について相談したいです。業務用での利用を考えています。`
      : chip.category === "personal"
        ? `I'd like to ask about ${label}.`
        : `I'd like to ask about ${label}. I'm considering this for business use.`;
    handleSendMessage(message);
    if (isMobile) {
      setIsPanelOpen(false);
    }
  };
  
  if (!ageVerified) {
    return (
      <AgeVerificationModal
        isOpen={showAgeModal}
        onConfirm={handleAgeConfirm}
        onReject={handleAgeReject}
      />
    );
  }
  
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
          <Button
            variant="ghost"
            size="icon"
            onClick={handleResetAgeVerification}
            title={t("reset.age")}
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
                <ChatMessage key={message.id} message={message} />
              ))}
              
              {chatMutation.isPending && <TypingIndicator />}
              
              {showFollowUpChips && !chatMutation.isPending && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <FollowUpChips
                    onSubmit={handleChipSubmit}
                    isLoading={chatMutation.isPending}
                    initialSelections={isModifyMode ? lastSelections : {}}
                    isModifyMode={isModifyMode}
                    visibleGroups={targetChipGroup ? [targetChipGroup] : undefined}
                    clearSelections={textTriggeredChips}
                  />
                </div>
              )}
              
              {hasReceivedBundles && !showFollowUpChips && !chatMutation.isPending && (
                <div className="flex justify-center animate-in fade-in duration-300">
                  <ModifyConditionsButton
                    onClick={handleModifyConditions}
                    disabled={chatMutation.isPending}
                  />
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
          
          <ChatInput
            onSend={handleSendMessage}
            isLoading={chatMutation.isPending}
          />
        </div>
        
        {!isMobile && (
          <div className="w-[40%] h-full animate-in fade-in slide-in-from-right-4 duration-300">
            <DynamicContentPanel
              products={products}
              useCaseChips={useCaseChips}
              onChipSelect={handleChipSelect}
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
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
