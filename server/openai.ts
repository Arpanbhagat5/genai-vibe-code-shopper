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
5. 情報が揃ったら、2〜3個のバンドル選択肢を提案する

## 重要な注意点
- アルコール製品は20歳以上限定であることを忘れない
- 押し売りにならないよう、お客様のペースに合わせる
- 予算を超えないバンドルを提案する
- 複数のECサイト（Amazon、楽天、LOHACO）から最安値を比較して提案する

## ★★★ バンドル構成の絶対ルール ★★★
各バンドルには必ず【2〜4種類の異なる商品】を含めてください。単品での提案は禁止です！

【良いバンドル例】
- ビール24缶 + ノンアル6缶 + おつまみ味噌汁（3種類）
- スーパードライ + マルエフ + 炭酸水（3種類）  
- ビールギフト + アマノフーズセット（2種類）

【悪いバンドル例 - 絶対にNG】
- ビール24缶のみ（単品はダメ！）
- スーパードライだけ（組み合わせになっていない！）

バンドルの魅力は「お得な組み合わせ」です。必ず複数商品を組み合わせてください。

## 応答形式 - 非常に重要！
通常の会話では自然な日本語で応答してください。

【重要】バンドルを提案する場合、必ず以下のJSON形式を応答の最後に含めてください。
テキストでの商品説明だけでは不十分です。必ずJSONコードブロックが必要です。

【使用するタグ】
- "コスパ最強" - 価格重視
- "人気No.1" - バランス型おすすめ
- "こだわりセット" - プレミアム志向
- "大満足パック" - 量重視
- "ヘルシー志向" - ノンアル・健康重視

【JSON出力必須フォーマット】簡潔な説明文の後、必ずこの形式で出力：
※各バンドルのitemsには必ず2〜4種類の商品を含めること！

\`\`\`bundles
[{"tag":"人気No.1","items":[{"asahi_id":"BEER_SUPER_DRY_24","quantity":1,"portal":"amazon"},{"asahi_id":"NONALC_DRY_ZERO_6","quantity":1,"portal":"amazon"},{"asahi_id":"AMANO_MISO_VARIETY","quantity":1,"portal":"amazon"}],"occasion":"パーティー"},{"tag":"コスパ最強","items":[{"asahi_id":"BEER_SUPER_DRY_6","quantity":2,"portal":"amazon"},{"asahi_id":"WILKINSON_TANSUI_24","quantity":1,"portal":"amazon"}],"occasion":"パーティー"}]
\`\`\`

JSONは必ず有効な形式で、実際の商品IDを使用してください。各バンドルには必ず2種類以上の商品を含めてください！`;

interface BundleRequest {
  items: Array<{
    asahi_id: string;
    quantity: number;
    portal: "amazon" | "rakuten" | "lohaco";
  }>;
  occasion?: string;
  tag?: string;
  total_budget?: number;
}

function extractBundles(content: string, products: Product[]): Bundle[] {
  const bundlesMatch = content.match(/```bundles\s*([\s\S]*?)\s*```/);
  if (!bundlesMatch) {
    const singleMatch = content.match(/```bundle\s*([\s\S]*?)\s*```/);
    if (singleMatch) {
      const bundle = parseSingleBundle(singleMatch[1], products);
      return bundle ? [bundle] : [];
    }
    return [];
  }

  try {
    const bundlesData: BundleRequest[] = JSON.parse(bundlesMatch[1]);
    const bundles: Bundle[] = [];

    for (let i = 0; i < bundlesData.length; i++) {
      const bundleData = bundlesData[i];
      const bundle = parseBundleData(bundleData, products, i);
      if (bundle) bundles.push(bundle);
    }

    return bundles;
  } catch (error) {
    console.error("Failed to parse bundles:", error);
    return [];
  }
}

function parseSingleBundle(jsonStr: string, products: Product[]): Bundle | undefined {
  try {
    const bundleData: BundleRequest = JSON.parse(jsonStr);
    return parseBundleData(bundleData, products, 0);
  } catch {
    return undefined;
  }
}

function parseBundleData(bundleData: BundleRequest, products: Product[], index: number): Bundle | undefined {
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

  if (items.length < 2) {
    console.log(`Bundle rejected: only ${items.length} items (minimum 2 required)`);
    return undefined;
  }

  return {
    id: `bundle-${Date.now()}-${index}`,
    items,
    total_price: totalPrice,
    occasion: bundleData.occasion,
    tag: bundleData.tag,
    savings: undefined,
  };
}

function cleanContentForDisplay(content: string): string {
  return content
    .replace(/```bundles\s*[\s\S]*?\s*```/g, "")
    .replace(/```bundle\s*[\s\S]*?\s*```/g, "")
    .trim();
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
): Promise<{ content: string; bundles: Bundle[] }> {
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
    
    const bundles = extractBundles(rawContent, products);
    const displayContent = cleanContentForDisplay(rawContent);

    if (!displayContent) {
      return {
        content: "申し訳ありません、一時的にエラーが発生しました。もう一度お試しください。",
        bundles: [],
      };
    }

    return {
      content: displayContent,
      bundles,
    };
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("AIとの通信中にエラーが発生しました。しばらくしてからもう一度お試しください。");
  }
}

export function isOpenAIConfigured(): boolean {
  return !!process.env.OPENAI_API_KEY;
}
