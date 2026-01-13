import { TrendingUp, Zap, Clock, Users } from "lucide-react";
import type { Product } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductShowcase } from "./ProductShowcase";
import { UseCaseChips } from "./UseCaseChips";

interface UseCaseChip {
  id: string;
  label_ja: string;
  label_en: string;
  icon: string;
  category: "personal" | "business";
}

interface DynamicContentPanelProps {
  products: Product[];
  useCaseChips: UseCaseChip[];
  onChipSelect: (chip: UseCaseChip) => void;
}

const trendingUseCases = [
  { label: "忘年会準備", count: 1234 },
  { label: "自宅飲み会", count: 892 },
  { label: "BBQセット", count: 756 },
  { label: "オフィス備品", count: 543 },
];

export function DynamicContentPanel({ 
  products, 
  useCaseChips, 
  onChipSelect 
}: DynamicContentPanelProps) {
  return (
    <div className="h-full flex flex-col bg-muted/30 border-l border-border">
      <div className="p-4 border-b border-border bg-gradient-to-r from-primary/5 to-transparent">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-sm">Asahi コンシェルジュ</h2>
            <p className="text-xs text-muted-foreground">スマートショッピング</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <ProductShowcase products={products} />
        
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">人気の使い方</span>
          </div>
          <div className="space-y-2">
            {trendingUseCases.map((useCase, idx) => (
              <div
                key={useCase.label}
                className="flex items-center justify-between p-2 rounded-lg bg-muted/50 hover-elevate cursor-pointer animate-in fade-in slide-in-from-left-2 duration-200"
                style={{ animationDelay: `${idx * 100}ms` }}
                data-testid={`trending-${idx}`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground w-5">
                    {idx + 1}.
                  </span>
                  <span className="text-sm">{useCase.label}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="w-3 h-3" />
                  <span>{useCase.count.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">クイックスタート</span>
          </div>
          <UseCaseChips chips={useCaseChips} onSelect={onChipSelect} />
        </Card>
        
        <Card className="overflow-hidden">
          <div className="aspect-video bg-gradient-to-br from-primary/20 via-primary/10 to-transparent flex items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="relative text-center p-6">
              <h3 className="text-lg font-bold text-white mb-2">
                アサヒグループ製品
              </h3>
              <p className="text-sm text-white/80">
                ビール・飲料・食品を<br />ワンストップでご提案
              </p>
              <div className="flex justify-center gap-2 mt-4">
                <Badge className="bg-white/20 text-white border-white/30">
                  スーパードライ
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  アマノフーズ
                </Badge>
              </div>
            </div>
          </div>
        </Card>
        
        <div className="text-center py-4">
          <p className="text-xs text-muted-foreground">
            Powered by AI
          </p>
        </div>
      </div>
    </div>
  );
}
