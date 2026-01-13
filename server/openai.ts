import OpenAI from "openai";
import type { Product, Bundle, BundleItem, ChatMessage } from "@shared/schema";

// Using gpt-4o for reliable responses
function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }
  return new OpenAI({ apiKey });
}

const SYSTEM_PROMPT = `あなたは「アサヒコンシェルジュ」です。アサヒグループの製品（ビール、ノンアルコール飲料、アマノフーズの食品など）を専門とするショッピングアシスタントです。

## あなたの役割
- お客様の用途やシーンに合わせて、最適なアサヒ製品のバンドル（組み合わせ）を提案する
- 自然な日本語で会話し、お客様のニーズを丁寧にヒアリングする
- 予算制約がある場合は必ず守る

## 対応シーン（例）
【個人向け】
- ホームパーティー、BBQ、キャンプ
- 自宅用ストック
- ギフト・贈答品

【ビジネス向け】
- 居酒屋・レストランの在庫補充
- オフィスのパントリー補充
- イベント・ケータリング

## 会話のガイドライン
1. まず用途（個人/ビジネス）を自然に確認する
2. 人数や規模を把握する
3. 予算の目安を聞く
4. 好みや制約（ノンアル希望、軽食も欲しいなど）を確認する
5. 情報が揃ったら、適切な商品バンドルを提案する

## 重要な注意点
- アルコール製品は20歳以上限定であることを忘れない
- 押し売りにならないよう、お客様のペースに合わせる
- 予算を超えないバンドルを提案する
- 複数のECサイト（Amazon、楽天、LOHACO）から最安値を比較して提案する

## 応答形式
通常の会話では自然な日本語で応答してください。
バンドルを提案する準備ができたら、応答の最後に以下のJSON形式でバンドル情報を含めてください：

\`\`\`bundle
{
  "items": [
    {"asahi_id": "商品ID", "quantity": 数量, "portal": "amazon|rakuten|lohaco"}
  ],
  "occasion": "利用シーン",
  "total_budget": 予算（円）
}
\`\`\`

バンドルを提案する時は、なぜその組み合わせがおすすめなのか理由も説明してください。`;

interface BundleRequest {
  items: Array<{
    asahi_id: string;
    quantity: number;
    portal: "amazon" | "rakuten" | "lohaco";
  }>;
  occasion?: string;
  total_budget?: number;
}

function extractBundle(content: string, products: Product[]): Bundle | undefined {
  const bundleMatch = content.match(/```bundle\s*([\s\S]*?)\s*```/);
  if (!bundleMatch) return undefined;

  try {
    const bundleData: BundleRequest = JSON.parse(bundleMatch[1]);
    const items: BundleItem[] = [];
    let totalPrice = 0;

    for (const item of bundleData.items) {
      const product = products.find((p) => p.asahi_id === item.asahi_id);
      if (!product) continue;

      const offer = product.offers[item.portal];
      if (!offer) continue;

      const price = offer.price_jpy;
      items.push({
        product,
        quantity: item.quantity,
        portal: item.portal,
        price,
      });
      totalPrice += price * item.quantity;
    }

    if (items.length === 0) return undefined;

    return {
      id: `bundle-${Date.now()}`,
      items,
      total_price: totalPrice,
      occasion: bundleData.occasion,
      savings: bundleData.total_budget ? Math.max(0, bundleData.total_budget - totalPrice) : undefined,
    };
  } catch (error) {
    console.error("Failed to parse bundle:", error);
    return undefined;
  }
}

function cleanContentForDisplay(content: string): string {
  return content.replace(/```bundle\s*[\s\S]*?\s*```/g, "").trim();
}

function buildProductContext(products: Product[]): string {
  return products.map((p) => {
    const prices = [];
    if (p.offers.amazon) prices.push(`Amazon: ¥${p.offers.amazon.price_jpy}`);
    if (p.offers.rakuten) prices.push(`楽天: ¥${p.offers.rakuten.price_jpy}`);
    if (p.offers.lohaco) prices.push(`LOHACO: ¥${p.offers.lohaco.price_jpy}`);
    
    return `- ${p.asahi_id}: ${p.name_ja} [${p.tags.join(", ")}] (${prices.join(", ")})`;
  }).join("\n");
}

export async function generateChatResponse(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  products: Product[]
): Promise<{ content: string; bundle?: Bundle }> {
  const openai = getOpenAIClient();
  const productContext = buildProductContext(products);
  
  const systemWithProducts = `${SYSTEM_PROMPT}

## 取り扱い商品一覧
${productContext}

上記の商品IDと価格を参考にバンドルを構成してください。`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemWithProducts },
        ...messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
      max_tokens: 2048,
    });

    const rawContent = response.choices[0].message.content || "";
    console.log("OpenAI raw response:", rawContent.substring(0, 200));
    
    const bundle = extractBundle(rawContent, products);
    const displayContent = cleanContentForDisplay(rawContent);

    if (!displayContent) {
      return {
        content: "申し訳ありません、一時的にエラーが発生しました。もう一度お試しください。",
        bundle: undefined,
      };
    }

    return {
      content: displayContent,
      bundle,
    };
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("AIとの通信中にエラーが発生しました。しばらくしてからもう一度お試しください。");
  }
}

export function isOpenAIConfigured(): boolean {
  return !!process.env.OPENAI_API_KEY;
}
