import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Send, Users, Wallet, Package, Sparkles, RefreshCw } from "lucide-react";
import { useLanguageContext } from "@/hooks/useLanguage";

interface ChipOption {
  value: string;
  label: string;
}

interface ChipGroup {
  id: string;
  label: string;
  icon: React.ReactNode;
  options: ChipOption[];
}

export interface ChipSelections {
  budget?: string;
  headcount?: string;
  preference?: string;
}

interface FollowUpChipsProps {
  onSubmit: (message: string, selections: ChipSelections) => void;
  isLoading?: boolean;
  initialSelections?: ChipSelections;
  isModifyMode?: boolean;
  visibleGroups?: ("budget" | "headcount" | "preference")[];
  clearSelections?: boolean;
}

const chipGroupsData = [
  {
    id: "budget",
    labelKey: "chips.budget",
    icon: <Wallet className="w-3 h-3" />,
    options: [
      { value: "5000", labelKey: "chips.budget.5000" },
      { value: "10000", labelKey: "chips.budget.10000" },
      { value: "20000", labelKey: "chips.budget.20000" },
      { value: "unlimited", labelKey: "chips.budget.unlimited" },
    ],
  },
  {
    id: "headcount",
    labelKey: "chips.headcount",
    icon: <Users className="w-3 h-3" />,
    options: [
      { value: "2-3", labelKey: "chips.headcount.2-3" },
      { value: "4-6", labelKey: "chips.headcount.4-6" },
      { value: "7-10", labelKey: "chips.headcount.7-10" },
      { value: "10+", labelKey: "chips.headcount.10+" },
    ],
  },
  {
    id: "preference",
    labelKey: "chips.preference",
    icon: <Package className="w-3 h-3" />,
    options: [
      { value: "beer", labelKey: "chips.pref.beer" },
      { value: "non-alcohol", labelKey: "chips.pref.non-alcohol" },
      { value: "snacks", labelKey: "chips.pref.snacks" },
      { value: "mixed", labelKey: "chips.pref.mixed" },
    ],
  },
];

export function FollowUpChips({ 
  onSubmit, 
  isLoading, 
  initialSelections = {},
  isModifyMode = false,
  visibleGroups,
  clearSelections = false
}: FollowUpChipsProps) {
  const { t } = useLanguageContext();
  const [selections, setSelections] = useState<Record<string, string>>(() => {
    if (clearSelections) return {};
    const initial: Record<string, string> = {};
    if (initialSelections.budget) initial.budget = initialSelections.budget;
    if (initialSelections.headcount) initial.headcount = initialSelections.headcount;
    if (initialSelections.preference) initial.preference = initialSelections.preference;
    return initial;
  });

  useEffect(() => {
    if (clearSelections) {
      setSelections({});
    } else if (isModifyMode && initialSelections) {
      const initial: Record<string, string> = {};
      if (initialSelections.budget) initial.budget = initialSelections.budget;
      if (initialSelections.headcount) initial.headcount = initialSelections.headcount;
      if (initialSelections.preference) initial.preference = initialSelections.preference;
      setSelections(initial);
    }
  }, [isModifyMode, clearSelections, initialSelections.budget, initialSelections.headcount, initialSelections.preference]);
  
  const filteredGroups = visibleGroups 
    ? chipGroupsData.filter(g => visibleGroups.includes(g.id as "budget" | "headcount" | "preference"))
    : chipGroupsData;

  const handleChipClick = (groupId: string, value: string) => {
    setSelections((prev) => {
      if (prev[groupId] === value) {
        const newSelections = { ...prev };
        delete newSelections[groupId];
        return newSelections;
      }
      return { ...prev, [groupId]: value };
    });
  };

  const handleSubmit = () => {
    const parts: string[] = [];
    
    if (selections.budget) {
      const budgetOption = chipGroupsData
        .find((g) => g.id === "budget")
        ?.options.find((o) => o.value === selections.budget);
      if (budgetOption) {
        parts.push(`${t("chips.budget")}${t(budgetOption.labelKey)}`);
      }
    }
    
    if (selections.headcount) {
      const headcountOption = chipGroupsData
        .find((g) => g.id === "headcount")
        ?.options.find((o) => o.value === selections.headcount);
      if (headcountOption) {
        parts.push(`${t(headcountOption.labelKey)}`);
      }
    }
    
    if (selections.preference) {
      const prefOption = chipGroupsData
        .find((g) => g.id === "preference")
        ?.options.find((o) => o.value === selections.preference);
      if (prefOption) {
        parts.push(`${t(prefOption.labelKey)}`);
      }
    }

    if (parts.length > 0) {
      const message = parts.join(", ");
      onSubmit(message, {
        budget: selections.budget,
        headcount: selections.headcount,
        preference: selections.preference,
      });
    }
  };

  const hasSelections = Object.keys(selections).length > 0;

  return (
    <div className="space-y-3 p-3 bg-accent/30 rounded-lg border border-border">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        {isModifyMode ? (
          <>
            <RefreshCw className="w-3 h-3" />
            <span>{t("chips.modifyPrompt")}</span>
          </>
        ) : (
          <>
            <Sparkles className="w-3 h-3" />
            <span>{t("chips.selectPrompt")}</span>
          </>
        )}
      </div>

      {filteredGroups.map((group) => (
        <div key={group.id} className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            {group.icon}
            <span>{t(group.labelKey)}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {group.options.map((option) => {
              const isSelected = selections[group.id] === option.value;
              return (
                <Badge
                  key={option.value}
                  variant={isSelected ? "default" : "outline"}
                  className={`cursor-pointer text-xs transition-all ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent"
                  }`}
                  onClick={() => handleChipClick(group.id, option.value)}
                  data-testid={`chip-${group.id}-${option.value}`}
                >
                  {t(option.labelKey)}
                </Badge>
              );
            })}
          </div>
        </div>
      ))}

      <Button
        onClick={handleSubmit}
        disabled={!hasSelections || isLoading}
        className="w-full mt-2"
        size="sm"
        data-testid="button-submit-conditions"
      >
        <Send className="w-3.5 h-3.5 mr-2" />
        {isModifyMode ? t("chips.resubmit") : t("chips.submit")}
      </Button>
    </div>
  );
}

interface ModifyConditionsButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function ModifyConditionsButton({ onClick, disabled }: ModifyConditionsButtonProps) {
  const { t } = useLanguageContext();
  
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onClick}
      disabled={disabled}
      className="text-xs"
      data-testid="button-modify-conditions"
    >
      <RefreshCw className="w-3 h-3 mr-1.5" />
      {t("chips.modify")}
    </Button>
  );
}
