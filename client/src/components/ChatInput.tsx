import { useState, useRef, useEffect } from "react";
import { Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useLanguageContext } from "@/hooks/useLanguage";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function ChatInput({ onSend, isLoading, placeholder, value, onChange }: ChatInputProps) {
  const { t } = useLanguageContext();
  const [internalMessage, setInternalMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const message = value !== undefined ? value : internalMessage;
  const setMessage = onChange !== undefined ? onChange : setInternalMessage;
  
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [message]);
  
  useEffect(() => {
    if (value !== undefined && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [value]);
  
  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (message.trim() && !isLoading) {
      onSend(message.trim());
      setMessage("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };
  
  return (
    <div className="border-t border-border bg-background/80 backdrop-blur-lg p-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <form onSubmit={handleSubmit} className="flex items-end gap-3">
        <div className="flex-1 relative">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || t("chat.placeholder")}
            className="min-h-[44px] max-h-[120px] resize-none pr-4 text-sm"
            disabled={isLoading}
            data-testid="input-chat-message"
          />
          <div className="absolute bottom-2 right-3 text-xs text-muted-foreground">
            {message.length > 0 && `${message.length}`}
          </div>
        </div>
        
        <Button
          type="submit"
          size="icon"
          disabled={!message.trim() || isLoading}
          className="flex-shrink-0"
          data-testid="button-send-message"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </Button>
      </form>
      
      <p className="text-xs text-muted-foreground mt-2 text-center">
        {t("chat.hint")}
      </p>
    </div>
  );
}
