import { Bot } from "lucide-react";
import type { ChatMessage as ChatMessageType, Bundle } from "@shared/schema";
import { BundleCard, BundleGrid } from "./BundleCard";
import { OrderReceipt } from "./OrderReceipt";
import personaImage from "@assets/generated_images/gen_z_japanese_woman_portrait.png";

interface ChatMessageProps {
  message: ChatMessageType;
  onBundleSelect?: (bundle: Bundle) => void;
  selectedBundleIds?: Set<string>;
}

function renderMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^### (.*$)/gim, '<h4 class="font-semibold mt-2 mb-1">$1</h4>')
    .replace(/^## (.*$)/gim, '<h3 class="font-semibold mt-2 mb-1">$1</h3>')
    .replace(/^# (.*$)/gim, '<h2 class="font-bold mt-2 mb-1">$1</h2>')
    .replace(/^- (.*$)/gim, '<li class="ml-3">$1</li>')
    .replace(/^• (.*$)/gim, '<li class="ml-3">$1</li>')
    .replace(/\n/g, '<br/>');
}

export function ChatMessage({ message, onBundleSelect, selectedBundleIds }: ChatMessageProps) {
  const isUser = message.role === "user";
  const hasBundles = message.bundles && message.bundles.length > 0;
  const hasSingleBundle = message.bundle && !hasBundles;
  const isOrderMessage = message.message_type === "order" && message.order_details;
  
  if (isOrderMessage) {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-200" data-testid={`message-order-${message.id}`}>
        <OrderReceipt orderDetails={message.order_details!} />
      </div>
    );
  }
  
  return (
    <div
      className={`flex gap-2 animate-in fade-in slide-in-from-bottom-2 duration-200 ${isUser ? "flex-row-reverse" : "flex-row"}`}
      data-testid={`message-${message.role}-${message.id}`}
    >
      <div 
        className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center overflow-hidden ${
          isUser 
            ? "ring-1 ring-purple-300/50 dark:ring-purple-600/50" 
            : "bg-secondary text-secondary-foreground"
        }`}
      >
        {isUser ? (
          <img 
            src={personaImage} 
            alt="User" 
            className="w-full h-full object-cover"
          />
        ) : (
          <Bot className="w-3.5 h-3.5" />
        )}
      </div>
      
      <div className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"} max-w-[90%]`}>
        <div
          className={`rounded-xl px-3 py-2 ${
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-card-border"
          }`}
        >
          {isUser ? (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          ) : (
            <div 
              className="text-sm leading-relaxed prose prose-sm max-w-none dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(message.content) }}
            />
          )}
        </div>
        
        {hasBundles && (
          <BundleGrid 
            bundles={message.bundles!} 
            onBundleSelect={onBundleSelect} 
            selectedBundleIds={selectedBundleIds}
          />
        )}
        
        {hasSingleBundle && (
          <div className="w-full max-w-sm">
            <BundleCard 
              bundle={message.bundle!} 
              onSelect={onBundleSelect} 
              isSelected={selectedBundleIds?.has(message.bundle!.id) ?? false}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div
      className="flex gap-2 animate-in fade-in slide-in-from-bottom-2 duration-200"
      data-testid="typing-indicator"
    >
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
        <Bot className="w-3.5 h-3.5" />
      </div>
      
      <div className="bg-card border border-card-border rounded-xl px-3 py-2">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-pulse"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
