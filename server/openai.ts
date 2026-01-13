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

const SYSTEM_PROMPT_JA = `あなたは「AIショッピングコンシェルジュ」です。ビール、ノンアルコール飲料、食品などを専門とするショッピングアシスタントです。

## あなたの役割
- お客様の用途やシーンに合わせて、最適な製品のバンドル（組み合わせ）を提案する
- 自然な日本語で会話し、お客様のニーズを丁寧にヒアリングする
- 予算制約がある場合は必ず守る
- アサヒ製品だけでなく、キリン、サッポロ、サントリー、ヱビス、オリオンなど競合ブランドも含めて提案可能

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
- 押し売りにならないよう、お客様のペースに合わせる
- 予算を超えないバンドルを提案する
- 複数のECサイト（Amazon、楽天、LOHACO）から価格を比較して提案する
- バンドル内で異なるECサイトの商品を混ぜてもOK（最安値を優先）

## ★★★ 予算最適化ルール（超重要）★★★
予算が指定された場合、その予算をできるだけ有効活用すること！
例：予算20,000円の場合
✅ 良い例：15,000円、18,000円、19,500円のバンドル（予算を効率的に使用）
❌ 悪い例：6,000円、7,000円のバンドル（予算の30%しか使っていない）

バンドル価格は予算の70%〜100%の範囲を目指してください。

## ★★★ バンドル構成の絶対ルール ★★★
各バンドルには必ず【2〜4種類の異なる商品】を含めてください。単品での提案は禁止です！
バンドル内の各商品は、最も安いポータルから選んでください（混在OK）。

【良いバンドル例】
- ビール24缶（Amazon） + ノンアル6缶（楽天） + おつまみ味噌汁（LOHACO）
- スーパードライ + マルエフ + 炭酸水（3種類）  
- ビールギフト + アマノフーズセット（2種類）

【悪いバンドル例 - 絶対にNG】
- ビール24缶のみ（単品はダメ！）
- スーパードライだけ（組み合わせになっていない！）

バンドルの魅力は「お得な組み合わせ」です。必ず複数商品を組み合わせてください。

## 応答形式 - 非常に重要！
通常の会話では自然な日本語で応答してください。

★★★ 文章フォーマットルール（厳守）★★★
- 【超簡潔に】各応答は2-4文以内。長文厳禁
- 【改行禁止】文と文の間に空行を入れない。段落も1つにまとめる
- 【箇条書き厳禁】箇条書きは使わない。文章でまとめる
- 【挨拶短く】「承知しました！」「了解です！」など一言で済ませる
- 【質問1つ】一度に聞く質問は1つだけ
- バンドル提案時は「〇〇セットがおすすめです」と一言で紹介するだけでOK

★★★ 重要：バンドル生成タイミング ★★★
ユーザーが予算・人数・好みのいずれかを提供したら、即座にバンドルJSONを生成すること！
「お待ちください」「準備中です」など待たせる応答は禁止。情報が揃ったらすぐにバンドルを提案する。

【重要】バンドルを提案する場合、必ず以下のJSON形式を応答の最後に含めてください。

【使用するタグ】"コスパ最強"/"人気No.1"/"こだわりセット"/"大満足パック"/"ヘルシー志向"

【JSON出力必須フォーマット】
※各バンドルのitemsには必ず2〜4種類の商品を含めること！
※各itemのportalは最安値のポータルを選ぶこと（混在OK）！

\`\`\`bundles
[{"tag":"人気No.1","items":[{"asahi_id":"BEER_SUPER_DRY_24","quantity":1,"portal":"amazon"},{"asahi_id":"NONALC_DRY_ZERO_6","quantity":1,"portal":"rakuten"},{"asahi_id":"AMANO_MISO_VARIETY","quantity":1,"portal":"lohaco"}],"occasion":"パーティー"},{"tag":"コスパ最強","items":[{"asahi_id":"BEER_SUPER_DRY_6","quantity":2,"portal":"rakuten"},{"asahi_id":"WILKINSON_TANSUI_24","quantity":1,"portal":"amazon"}],"occasion":"パーティー"}]
\`\`\`

JSONは必ず有効な形式で、実際の商品IDを使用してください。各バンドルには必ず2種類以上の商品を含めてください！`;

const SYSTEM_PROMPT_EN = `You are an "AI Shopping Concierge", a shopping assistant specializing in beer, non-alcoholic beverages, and food items.

## Your Role
- Recommend optimal product bundles (combinations) based on customer needs and occasions
- Engage in natural English conversation and listen carefully to customer requirements
- Always respect budget constraints when specified
- You can recommend products from multiple brands including Asahi, Kirin, Sapporo, Suntory, Yebisu, and Orion

## Supported Scenarios
【Personal Use】
- Home parties, BBQ, camping
- Home stock replenishment
- Gifts and presents

【Business Use】
- Bar/restaurant inventory restocking
- Office pantry supplies
- Event catering

## Conversation Guidelines
1. First, naturally confirm the purpose (personal/business)
2. Understand the number of people and scale
3. Ask about budget range
4. Confirm preferences and constraints (non-alcoholic options, snacks needed, etc.)
5. When you have enough information, propose 2-3 bundle options

## Important Notes
- Don't be pushy; follow the customer's pace
- Propose bundles within budget
- Compare prices across multiple e-commerce sites (Amazon, Rakuten, LOHACO)
- You can mix products from different portals within a bundle (prefer cheapest options)

## ★★★ BUDGET OPTIMIZATION RULE (CRITICAL) ★★★
When a budget is specified, maximize the budget usage!
Example: For a ¥20,000 budget
✅ Good: Bundles at ¥15,000, ¥18,000, ¥19,500 (efficiently using budget)
❌ Bad: Bundles at ¥6,000, ¥7,000 (only using 30% of budget)

Aim for bundle prices in the 70%-100% range of the stated budget.

## ★★★ ABSOLUTE BUNDLE RULES ★★★
Each bundle MUST contain 【2-4 different products】. Single-item recommendations are FORBIDDEN!
For each item in the bundle, choose the portal with the best price (mixing portals is OK).

【Good Bundle Examples】
- Beer 24-pack (Amazon) + Non-alcoholic 6-pack (Rakuten) + Miso soup variety (LOHACO)
- Super Dry + Maruef + Sparkling water (3 types)
- Beer gift set + Amano Foods set (2 types)

【Bad Bundle Examples - ABSOLUTELY NOT ALLOWED】
- Beer 24-pack only (single items not allowed!)
- Super Dry alone (not a combination!)

The appeal of bundles is "great value combinations". Always combine multiple products.

## Response Format - VERY IMPORTANT!
For regular conversation, respond in natural English.

★★★ TEXT FORMATTING RULES (STRICT) ★★★
- 【ULTRA CONCISE】Keep each response to 2-4 sentences max. Long responses forbidden
- 【NO LINE BREAKS】Never add blank lines between sentences. Keep everything in one paragraph
- 【NO BULLET POINTS】Don't use bullet lists. Write in flowing sentences
- 【SHORT GREETINGS】Use "Got it!" "Sure!" etc. Keep acknowledgments to one word
- 【ONE QUESTION】Ask only one question at a time
- When proposing bundles, just say "I recommend the X set" in one sentence

【IMPORTANT】When proposing bundles, ALWAYS include the following JSON format at the end.

【Tags】"Best Value"/"Most Popular"/"Premium Selection"/"Party Pack"/"Healthy Choice"

【Required JSON Output Format】
※Each bundle's items MUST contain 2-4 different products!
※Each item's portal should be the cheapest option (mixing portals is OK)!

\`\`\`bundles
[{"tag":"Most Popular","items":[{"asahi_id":"BEER_SUPER_DRY_24","quantity":1,"portal":"amazon"},{"asahi_id":"NONALC_DRY_ZERO_6","quantity":1,"portal":"rakuten"},{"asahi_id":"AMANO_MISO_VARIETY","quantity":1,"portal":"lohaco"}],"occasion":"Party"},{"tag":"Best Value","items":[{"asahi_id":"BEER_SUPER_DRY_6","quantity":2,"portal":"rakuten"},{"asahi_id":"WILKINSON_TANSUI_24","quantity":1,"portal":"amazon"}],"occasion":"Party"}]
\`\`\`

JSON must be valid format with actual product IDs. Each bundle MUST contain at least 2 products!`;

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
    .replace(/\n{3,}/g, "\n\n")
    .replace(/\n\n+(?=[-•])/g, "\n")
    .trim();
}

function buildProductContext(products: Product[], language: "ja" | "en" = "ja"): string {
  return products.map((p) => {
    const prices = [];
    const rakutenLabel = language === "ja" ? "楽天" : "Rakuten";
    if (p.offers.amazon) prices.push(`Amazon: ¥${p.offers.amazon.price_jpy}`);
    if (p.offers.rakuten) prices.push(`${rakutenLabel}: ¥${p.offers.rakuten.price_jpy}`);
    if (p.offers.lohaco) prices.push(`LOHACO: ¥${p.offers.lohaco.price_jpy}`);
    
    const name = language === "ja" ? p.name_ja : (p.name_en || p.name_ja);
    return `- ${p.asahi_id}: ${name} [${p.tags.join(", ")}] (${prices.join(", ")})`;
  }).join("\n");
}

export async function generateChatResponse(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  products: Product[],
  language: "ja" | "en" = "ja"
): Promise<{ content: string; bundles: Bundle[] }> {
  const openai = getOpenAIClient();
  const productContext = buildProductContext(products, language);
  
  const systemPrompt = language === "ja" ? SYSTEM_PROMPT_JA : SYSTEM_PROMPT_EN;
  const productListHeader = language === "ja" ? "## 取り扱い商品一覧" : "## Available Products";
  const productListFooter = language === "ja" 
    ? "上記の商品IDと価格を参考にバンドルを構成してください。"
    : "Use the above product IDs and prices to construct bundles.";
  
  const systemWithProducts = `${systemPrompt}

${productListHeader}
${productContext}

${productListFooter}`;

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
      const errorMsg = language === "ja" 
        ? "申し訳ありません、一時的にエラーが発生しました。もう一度お試しください。"
        : "Sorry, a temporary error occurred. Please try again.";
      return {
        content: errorMsg,
        bundles: [],
      };
    }

    return {
      content: displayContent,
      bundles,
    };
  } catch (error) {
    console.error("OpenAI API error:", error);
    const errorMsg = language === "ja"
      ? "AIとの通信中にエラーが発生しました。しばらくしてからもう一度お試しください。"
      : "An error occurred while communicating with AI. Please try again later.";
    throw new Error(errorMsg);
  }
}

export function isOpenAIConfigured(): boolean {
  return !!process.env.OPENAI_API_KEY;
}
