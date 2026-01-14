import { TrendingUp, Users, Sparkles, Heart, Star, MessageCircle, History, MoreHorizontal, CheckCircle2 } from "lucide-react";
import type { Product } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductShowcase, ShowcaseCategory } from "./ProductShowcase";
import { useLanguageContext } from "@/hooks/useLanguage";
import personaImage from "@assets/generated_images/gen_z_japanese_woman_portrait.png";

interface DynamicContentPanelProps {
  products: Product[];
  showcaseCategory?: ShowcaseCategory;
}

const trendingUseCasesData = [
  { key: "trending.party", count: 1234 },
  { key: "trending.home", count: 892 },
  { key: "trending.bbq", count: 756 },
  { key: "trending.office", count: 543 },
];

function PersonaCard() {
  const { language } = useLanguageContext();
  
  return (
    <Card className="overflow-hidden border-purple-500/30 bg-gradient-to-r from-purple-600/20 via-pink-500/15 to-purple-500/20 dark:from-purple-600/30 dark:via-pink-500/20 dark:to-purple-500/30">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-purple-500/30 flex items-center justify-center">
            <Star className="w-3 h-3 text-purple-600 dark:text-purple-300" />
          </div>
          <span className="text-xs font-bold text-purple-700 dark:text-purple-200">
            {language === "ja" ? "プロフィール" : "Profile"}
          </span>
        </div>
        
        <div className="flex gap-4">
          <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 ring-3 ring-purple-400/50 dark:ring-purple-500/60 shadow-lg">
            <img 
              src={personaImage} 
              alt="User Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-base font-bold">
                {language === "ja" ? "みく" : "Miku"}
              </span>
              <Badge className="text-xs px-2 py-0.5 h-5 bg-pink-500/20 text-pink-700 dark:bg-pink-500/30 dark:text-pink-200 border-pink-400/30 font-medium">
                21{language === "ja" ? "歳" : "yo"}
              </Badge>
              <Badge className="text-xs px-2 py-0.5 h-5 bg-green-500/30 text-green-700 dark:bg-green-500/40 dark:text-green-100 border-green-500/50 border flex items-center gap-1 font-semibold shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {language === "ja" ? "承認済" : "Verified"}
              </Badge>
            </div>
            <p className="text-[11px] text-foreground/70 leading-relaxed">
              {language === "ja" 
                ? "都内在住フリーランサー。TikTok・Instagram派。買い物はAIにおまかせ。"
                : "Tokyo freelancer. TikTok & Instagram user. Lets AI handle shopping."
              }
            </p>
            
            <div className="mt-2 flex flex-wrap gap-1">
              <Badge variant="outline" className="text-[8px] px-1 py-0 h-3.5 border-purple-400/50 text-purple-600 dark:text-purple-300 bg-purple-500/10">
                <Heart className="w-2 h-2 mr-0.5" />
                {language === "ja" ? "健康志向" : "Health"}
              </Badge>
              <Badge variant="outline" className="text-[8px] px-1 py-0 h-3.5 border-blue-400/50 text-blue-600 dark:text-blue-300 bg-blue-500/10">
                <MessageCircle className="w-2 h-2 mr-0.5" />
                {language === "ja" ? "AI派" : "AI-native"}
              </Badge>
              <Badge variant="outline" className="text-[8px] px-1 py-0 h-3.5 border-orange-400/50 text-orange-600 dark:text-orange-300 bg-orange-500/10">
                <Sparkles className="w-2 h-2 mr-0.5" />
                {language === "ja" ? "新しもの好き" : "Trendy"}
              </Badge>
            </div>
          </div>
        </div>
        
        <div className="mt-3 p-2 rounded-lg bg-white/60 dark:bg-black/30 border border-purple-300/20">
          <p className="text-[10px] text-foreground/60 italic text-center">
            {language === "ja" 
              ? "「特定ブランドにこだわらない。AIのおすすめなら試してみる！」"
              : "\"Not loyal to brands. If AI recommends it, I'll try it!\""
            }
          </p>
        </div>
      </div>
    </Card>
  );
}

const recentInteractionsData = [
  { key_ja: "冬の夜に温まるスープを探していた", key_en: "Finding soup for winter nights", date_ja: "昨日", date_en: "Yesterday" },
  { key_ja: "キャンプ用の食料と飲み物を準備", key_en: "Getting food & drinks for camping", date_ja: "3日前", date_en: "3 days ago" },
  { key_ja: "ダンスナイトのドレスを購入", key_en: "Buying a dress for dance night", date_ja: "1週間前", date_en: "1 week ago" },
  { key_ja: "もっと見る...", key_en: "and more...", isMore: true },
];

export function DynamicContentPanel({ 
  products, 
  showcaseCategory = "none"
}: DynamicContentPanelProps) {
  const { t, language } = useLanguageContext();
  
  return (
    <div className="h-full flex flex-col bg-accent/30 border-l border-border">
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        <PersonaCard />
        
        <Card className="overflow-hidden border-teal-500/20">
          <div className="bg-gradient-to-br from-teal-500/10 via-cyan-500/5 to-teal-500/10 p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-teal-500/20 flex items-center justify-center">
                <History className="w-3 h-3 text-teal-600 dark:text-teal-400" />
              </div>
              <span className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                {language === "ja" ? "最近のやりとり" : "Recent Interactions"}
              </span>
            </div>
            <div className="space-y-1.5">
              {recentInteractionsData.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2 p-1.5 rounded-md bg-white/50 dark:bg-black/20 ${item.isMore ? "cursor-pointer hover-elevate" : ""} animate-in fade-in slide-in-from-left-2 duration-200`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                  data-testid={`recent-${idx}`}
                >
                  {item.isMore ? (
                    <MoreHorizontal className="w-3 h-3 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  ) : (
                    <MessageCircle className="w-3 h-3 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  )}
                  <span className={`text-xs flex-1 ${item.isMore ? "text-teal-600 dark:text-teal-400 font-medium" : ""}`}>
                    {language === "ja" ? item.key_ja : item.key_en}
                  </span>
                  {item.date_ja && (
                    <span className="text-[10px] text-muted-foreground flex-shrink-0">
                      {language === "ja" ? item.date_ja : item.date_en}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Card>
        
        <ProductShowcase products={products} category={showcaseCategory} />
        
        <Card className="overflow-hidden border-amber-500/20">
          <div className="bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-yellow-500/10 p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center">
                <TrendingUp className="w-3 h-3 text-amber-600 dark:text-amber-400" />
              </div>
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">{t("panel.trending")}</span>
            </div>
            <div className="space-y-1.5">
              {trendingUseCasesData.map((useCase, idx) => (
                <div
                  key={useCase.key}
                  className="flex items-center justify-between p-1.5 rounded-md bg-white/50 dark:bg-black/20 hover-elevate cursor-pointer animate-in fade-in slide-in-from-left-2 duration-200"
                  style={{ animationDelay: `${idx * 100}ms` }}
                  data-testid={`trending-${idx}`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 w-4">
                      {idx + 1}.
                    </span>
                    <span className="text-xs">{t(useCase.key)}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Users className="w-2.5 h-2.5" />
                    <span>{useCase.count.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
        
        <div className="text-center py-2">
          <p className="text-[10px] text-muted-foreground">
            Powered by AI
          </p>
        </div>
      </div>
    </div>
  );
}
