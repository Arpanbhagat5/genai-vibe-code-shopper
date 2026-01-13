import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguageContext } from "@/hooks/useLanguage";

interface AgeVerificationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onReject: () => void;
}

export function AgeVerificationModal({ isOpen, onConfirm, onReject }: AgeVerificationModalProps) {
  const { t, language } = useLanguageContext();
  
  if (!isOpen) return null;
  
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
      data-testid="modal-age-verification"
    >
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onReject}
      />
      
      <div className="relative bg-background rounded-lg p-8 max-w-md w-full border border-border shadow-xl animate-in zoom-in-95 duration-200">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
            <AlertTriangle className="w-8 h-8 text-primary" />
          </div>
          
          <h2 className="text-2xl font-bold mb-2">
            {t("age.title")}
          </h2>
          
          <p className="text-muted-foreground mb-6">
            {t("age.description")}
            <br />
            {t("age.legal")}
          </p>
          
          <div className="text-xl font-semibold mb-8">
            {t("age.question")}
          </div>
          
          <div className="flex gap-4 w-full">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onReject}
              data-testid="button-age-reject"
            >
              {t("age.reject")}
            </Button>
            <Button
              className="flex-1"
              onClick={onConfirm}
              data-testid="button-age-confirm"
            >
              {t("age.confirm")}
            </Button>
          </div>
          
          <p className="text-xs text-muted-foreground mt-6">
            {language === "ja" ? "※ 20歳未満の方はご利用いただけません" : "* Not available for those under 20"}
          </p>
        </div>
      </div>
    </div>
  );
}
