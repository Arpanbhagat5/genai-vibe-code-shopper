import { Button } from "@/components/ui/button";
import { useLanguageContext } from "@/hooks/useLanguage";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguageContext();

  const toggleLanguage = () => {
    setLanguage(language === "ja" ? "en" : "ja");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLanguage}
      title={language === "ja" ? "Switch to English" : "日本語に切替"}
      data-testid="button-toggle-language"
    >
      <span className="text-xs font-bold">
        {language === "ja" ? "EN" : "JA"}
      </span>
    </Button>
  );
}
