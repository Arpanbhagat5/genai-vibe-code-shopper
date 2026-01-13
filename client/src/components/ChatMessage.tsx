import { Bot, User } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "@shared/schema";
import { BundleCard } from "./BundleCard";

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";
  
  return (
    <div
      className={`flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-200 ${isUser ? "flex-row-reverse" : "flex-row"}`}
      data-testid={`message-${message.role}-${message.id}`}
    >
      <div 
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser 
            ? "bg-primary text-primary-foreground" 
            : "bg-secondary text-secondary-foreground"
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4" />
        ) : (
          <Bot className="w-4 h-4" />
        )}
      </div>
      
      <div className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"} max-w-[85%]`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-card-border"
          }`}
        >
          <p className="text-base leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
        
        {message.bundle && (
          <BundleCard bundle={message.bundle} />
        )}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div
      className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-200"
      data-testid="typing-indicator"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
        <Bot className="w-4 h-4" />
      </div>
      
      <div className="bg-card border border-card-border rounded-2xl px-4 py-3">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
