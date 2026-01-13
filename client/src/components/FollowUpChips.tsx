import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Send, Users, Wallet, Package, Sparkles, RefreshCw } from "lucide-react";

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
}

const chipGroups: ChipGroup[] = [
  {
    id: "budget",
    label: "予算",
    icon: <Wallet className="w-3 h-3" />,
    options: [
      { value: "5000", label: "5,000円以内" },
      { value: "10000", label: "10,000円以内" },
      { value: "20000", label: "20,000円以内" },
      { value: "unlimited", label: "予算なし" },
    ],
  },
  {
    id: "headcount",
    label: "人数",
    icon: <Users className="w-3 h-3" />,
    options: [
      { value: "2-3", label: "2-3人" },
      { value: "4-6", label: "4-6人" },
      { value: "7-10", label: "7-10人" },
      { value: "10+", label: "10人以上" },
    ],
  },
  {
    id: "preference",
    label: "好み",
    icon: <Package className="w-3 h-3" />,
    options: [
      { value: "beer", label: "ビール中心" },
      { value: "non-alcohol", label: "ノンアルも欲しい" },
      { value: "snacks", label: "おつまみも" },
      { value: "mixed", label: "バランスよく" },
    ],
  },
];

export function FollowUpChips({ 
  onSubmit, 
  isLoading, 
  initialSelections = {},
  isModifyMode = false 
}: FollowUpChipsProps) {
  const [selections, setSelections] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    if (initialSelections.budget) initial.budget = initialSelections.budget;
    if (initialSelections.headcount) initial.headcount = initialSelections.headcount;
    if (initialSelections.preference) initial.preference = initialSelections.preference;
    return initial;
  });

  useEffect(() => {
    if (isModifyMode && initialSelections) {
      const initial: Record<string, string> = {};
      if (initialSelections.budget) initial.budget = initialSelections.budget;
      if (initialSelections.headcount) initial.headcount = initialSelections.headcount;
      if (initialSelections.preference) initial.preference = initialSelections.preference;
      setSelections(initial);
    }
  }, [isModifyMode, initialSelections.budget, initialSelections.headcount, initialSelections.preference]);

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
      const budgetOption = chipGroups
        .find((g) => g.id === "budget")
        ?.options.find((o) => o.value === selections.budget);
      if (budgetOption) {
        parts.push(`予算${budgetOption.label}`);
      }
    }
    
    if (selections.headcount) {
      const headcountOption = chipGroups
        .find((g) => g.id === "headcount")
        ?.options.find((o) => o.value === selections.headcount);
      if (headcountOption) {
        parts.push(`${headcountOption.label}`);
      }
    }
    
    if (selections.preference) {
      const prefOption = chipGroups
        .find((g) => g.id === "preference")
        ?.options.find((o) => o.value === selections.preference);
      if (prefOption) {
        parts.push(`${prefOption.label}`);
      }
    }

    if (parts.length > 0) {
      const prefix = isModifyMode ? "条件を変更します。" : "";
      const message = prefix + parts.join("、") + "でお願いします";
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
            <span>条件を変更してください</span>
          </>
        ) : (
          <>
            <Sparkles className="w-3 h-3" />
            <span>条件を選んでください（複数選択可）</span>
          </>
        )}
      </div>

      {chipGroups.map((group) => (
        <div key={group.id} className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            {group.icon}
            <span>{group.label}</span>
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
                  {option.label}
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
        {isModifyMode ? "この条件で再検索" : "この条件で探す"}
      </Button>
    </div>
  );
}

interface ModifyConditionsButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function ModifyConditionsButton({ onClick, disabled }: ModifyConditionsButtonProps) {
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
      条件を変更
    </Button>
  );
}
