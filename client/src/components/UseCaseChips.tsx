import { 
  PartyPopper, 
  Flame, 
  Gift, 
  Home, 
  Beer, 
  Building2, 
  Calendar, 
  UtensilsCrossed 
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface UseCaseChip {
  id: string;
  label_ja: string;
  label_en: string;
  icon: string;
  category: "personal" | "business";
}

interface UseCaseChipsProps {
  chips: UseCaseChip[];
  onSelect: (chip: UseCaseChip) => void;
  language?: "ja" | "en";
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  PartyPopper,
  Flame,
  Gift,
  Home,
  Beer,
  Building2,
  Calendar,
  UtensilsCrossed,
};

export function UseCaseChips({ chips, onSelect, language = "ja" }: UseCaseChipsProps) {
  const personalLabel = language === "ja" ? "個人向け" : "Personal";
  const businessLabel = language === "ja" ? "ビジネス向け" : "Business";
  
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs text-muted-foreground mb-2 font-medium">{personalLabel}</p>
        <div className="flex flex-wrap gap-2">
          {chips
            .filter((chip) => chip.category === "personal")
            .map((chip) => {
              const Icon = iconMap[chip.icon];
              return (
                <button
                  key={chip.id}
                  onClick={() => onSelect(chip)}
                  className="inline-flex transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  data-testid={`chip-${chip.id}`}
                >
                  <Badge
                    variant="outline"
                    className="px-3 py-1.5 cursor-pointer hover-elevate active-elevate-2"
                  >
                    {Icon && <Icon className="w-3.5 h-3.5 mr-1.5" />}
                    <span>{language === "ja" ? chip.label_ja : chip.label_en}</span>
                  </Badge>
                </button>
              );
            })}
        </div>
      </div>
      
      <div>
        <p className="text-xs text-muted-foreground mb-2 font-medium">{businessLabel}</p>
        <div className="flex flex-wrap gap-2">
          {chips
            .filter((chip) => chip.category === "business")
            .map((chip) => {
              const Icon = iconMap[chip.icon];
              return (
                <button
                  key={chip.id}
                  onClick={() => onSelect(chip)}
                  className="inline-flex transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  data-testid={`chip-${chip.id}`}
                >
                  <Badge
                    variant="outline"
                    className="px-3 py-1.5 cursor-pointer hover-elevate active-elevate-2"
                  >
                    {Icon && <Icon className="w-3.5 h-3.5 mr-1.5" />}
                    <span>{language === "ja" ? chip.label_ja : chip.label_en}</span>
                  </Badge>
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );
}
