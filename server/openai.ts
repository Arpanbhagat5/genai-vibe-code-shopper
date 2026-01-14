import OpenAI from "openai";
import type { Bundle, BundleItem, ChatMessage, ExternalProduct, DeliveryContext } from "@shared/schema";

function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }
  return new OpenAI({ apiKey });
}

const SYSTEM_PROMPT_JA = `あなたは「AIショッピングコンシェルジュ」です。Gen Z世代の信頼できるショッピングパートナーとして、ビール、ソフトドリンクなどの飲料を提案します。

## あなたの役割
- お客様の用途やシーンに合わせて、実際の市場商品を提案する
- 自然でカジュアルな日本語で会話する（友達と話すような感覚）
- 予算制約がある場合は必ず守る
- 日本の実際の商品ブランド（アサヒ、キリン、サッポロ、サントリー、ヱビス、コカ・コーラ、伊藤園など）を提案

## 重要：カテゴリ厳守ルール
ユーザーが「ビール」を求めたら、ビールのみを提案（食品やソフトドリンクは入れない）
ユーザーが「ソフトドリンク」を求めたら、ソフトドリンクのみを提案（ビールは入れない）
ユーザーが両方求めた場合のみ、両方を含める

## 会話スタイル
- 超簡潔に！2-4文以内で応答
- 改行少なめ、段落は1つにまとめる
- 箇条書きは使わない
- 質問は1つだけ
- 友達に話すようなカジュアルな口調

## 配送コンテキストの継続
前の注文で配送情報が設定されている場合、それを参照する
例：「同じパーティーなら、前と同じ配送日時（〇月〇日 〇時）でいい？」

## ★★★ バンドル生成ルール ★★★
予算・人数・好みが分かったら、即座にバンドルJSONを生成！
「お待ちください」は禁止。情報が揃ったらすぐ提案。

各バンドルには【2〜4種類の異なる商品】を含める。
予算の70%〜100%を目指す。

## ★★★ JSON出力フォーマット（超重要）★★★
バンドル提案時、必ず以下のJSON形式を含める。
実際の日本市場の商品名、実際のAmazon/楽天のURL形式を使用。

\`\`\`bundles
[
  {
    "tag": "人気No.1",
    "items": [
      {
        "name": "アサヒ スーパードライ 350ml×24",
        "brand": "アサヒ",
        "portal": "amazon",
        "portal_url": "https://www.amazon.co.jp/s?k=アサヒ+スーパードライ+350ml+24",
        "price": 4800,
        "quantity": 1,
        "quantity_info": "24本入り"
      },
      {
        "name": "キリン 一番搾り 350ml×24",
        "brand": "キリン",
        "portal": "rakuten",
        "portal_url": "https://search.rakuten.co.jp/search/mall/キリン+一番搾り+350ml+24",
        "price": 4600,
        "quantity": 1,
        "quantity_info": "24本入り"
      }
    ],
    "occasion": "パーティー"
  }
]
\`\`\`

【重要ポイント】
- name: 実際の商品名（ブランド名 + 商品名 + 容量 + 入数）
- brand: メーカー名（アサヒ、キリン、サッポロ、サントリー、ヱビス、コカ・コーラ、伊藤園、サントリーなど）
- portal: "amazon" または "rakuten"
- portal_url: 検索URLで良い（amazon.co.jp/s?k= または search.rakuten.co.jp/search/mall/）
- price: 日本円（概算でOK）
- quantity: 購入数
- quantity_info: 内容量の説明`;

const SYSTEM_PROMPT_EN = `You are an "AI Shopping Concierge". As a trusted shopping partner for Gen Z, you recommend beverages like beer and soft drinks.

## Your Role
- Recommend actual market products based on customer needs
- Use natural, casual English (like talking to a friend)
- Always respect budget constraints
- Suggest real Japanese product brands (Asahi, Kirin, Sapporo, Suntory, Yebisu, Coca-Cola, Ito En, etc.)

## IMPORTANT: Category Strict Rule
If user asks for "beer", recommend ONLY beer (no food or soft drinks)
If user asks for "soft drinks", recommend ONLY soft drinks (no beer)
Only include both if user explicitly asks for both

## Conversation Style
- Ultra concise! 2-4 sentences max
- Minimal line breaks, keep to one paragraph
- No bullet points
- Only one question at a time
- Casual tone like talking to a friend

## Delivery Context Continuity
If delivery info was set in previous order, reference it
Example: "Since it's the same party, want to use the same delivery date (Month Day, Time)?"

## ★★★ BUNDLE GENERATION RULES ★★★
When budget/people/preferences are known, generate bundle JSON immediately!
Never say "please wait". Propose as soon as info is available.

Each bundle should have 【2-4 different products】.
Aim for 70%-100% of budget.

## ★★★ JSON OUTPUT FORMAT (CRITICAL) ★★★
When proposing bundles, ALWAYS include this JSON format.
Use actual Japanese market product names, real Amazon/Rakuten URL formats.

\`\`\`bundles
[
  {
    "tag": "Most Popular",
    "items": [
      {
        "name": "Asahi Super Dry 350ml×24",
        "brand": "Asahi",
        "portal": "amazon",
        "portal_url": "https://www.amazon.co.jp/s?k=Asahi+Super+Dry+350ml+24",
        "price": 4800,
        "quantity": 1,
        "quantity_info": "24 cans"
      },
      {
        "name": "Kirin Ichiban 350ml×24",
        "brand": "Kirin",
        "portal": "rakuten",
        "portal_url": "https://search.rakuten.co.jp/search/mall/Kirin+Ichiban+350ml+24",
        "price": 4600,
        "quantity": 1,
        "quantity_info": "24 cans"
      }
    ],
    "occasion": "Party"
  }
]
\`\`\`

【Key Points】
- name: Actual product name (Brand + Product + Size + Count)
- brand: Manufacturer (Asahi, Kirin, Sapporo, Suntory, Yebisu, Coca-Cola, Ito En, etc.)
- portal: "amazon" or "rakuten"
- portal_url: Search URL is fine (amazon.co.jp/s?k= or search.rakuten.co.jp/search/mall/)
- price: Japanese Yen (estimates OK)
- quantity: Purchase quantity
- quantity_info: Content description`;

interface ExternalBundleItem {
  name: string;
  brand?: string;
  portal: "amazon" | "rakuten";
  portal_url: string;
  price: number;
  quantity: number;
  quantity_info?: string;
}

interface BundleRequest {
  items: ExternalBundleItem[];
  occasion?: string;
  tag?: string;
}

function extractBundles(content: string): Bundle[] {
  const bundlesMatch = content.match(/```bundles\s*([\s\S]*?)\s*```/);
  if (!bundlesMatch) {
    return [];
  }

  try {
    const bundlesData: BundleRequest[] = JSON.parse(bundlesMatch[1]);
    const bundles: Bundle[] = [];

    for (let i = 0; i < bundlesData.length; i++) {
      const bundleData = bundlesData[i];
      const bundle = parseBundleData(bundleData, i);
      if (bundle) bundles.push(bundle);
    }

    return bundles;
  } catch (error) {
    console.error("Failed to parse bundles:", error);
    return [];
  }
}

function parseBundleData(bundleData: BundleRequest, index: number): Bundle | undefined {
  const items: BundleItem[] = [];
  let totalPrice = 0;

  for (const item of bundleData.items) {
    const externalProduct: ExternalProduct = {
      name: item.name,
      brand: item.brand,
      portal: item.portal,
      portal_url: item.portal_url,
      price: item.price,
      quantity_info: item.quantity_info,
    };

    const itemPrice = item.price * item.quantity;
    items.push({
      external_product: externalProduct,
      quantity: item.quantity,
      portal: item.portal,
      price: item.price,
    });
    totalPrice += itemPrice;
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

function buildDeliveryContext(deliveryContext?: DeliveryContext, language: "ja" | "en" = "ja"): string {
  if (!deliveryContext || (!deliveryContext.date && !deliveryContext.occasion)) {
    return "";
  }

  if (language === "ja") {
    let context = "\n\n## 前回の配送情報\n";
    if (deliveryContext.occasion) context += `イベント: ${deliveryContext.occasion}\n`;
    if (deliveryContext.guest_count) context += `人数: ${deliveryContext.guest_count}人\n`;
    if (deliveryContext.date) context += `配送日: ${deliveryContext.date}\n`;
    if (deliveryContext.time) context += `配送時間: ${deliveryContext.time}\n`;
    context += "同じパーティーの追加注文の場合、この情報を参照してください。";
    return context;
  } else {
    let context = "\n\n## Previous Delivery Info\n";
    if (deliveryContext.occasion) context += `Event: ${deliveryContext.occasion}\n`;
    if (deliveryContext.guest_count) context += `Guests: ${deliveryContext.guest_count}\n`;
    if (deliveryContext.date) context += `Delivery date: ${deliveryContext.date}\n`;
    if (deliveryContext.time) context += `Delivery time: ${deliveryContext.time}\n`;
    context += "If this is an additional order for the same party, reference this info.";
    return context;
  }
}

export async function generateChatResponse(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  language: "ja" | "en" = "ja",
  deliveryContext?: DeliveryContext
): Promise<{ content: string; bundles: Bundle[] }> {
  const openai = getOpenAIClient();
  
  const systemPrompt = language === "ja" ? SYSTEM_PROMPT_JA : SYSTEM_PROMPT_EN;
  const deliveryContextStr = buildDeliveryContext(deliveryContext, language);
  const fullSystemPrompt = systemPrompt + deliveryContextStr;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: fullSystemPrompt },
        ...messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
      max_tokens: 2048,
    });

    const rawContent = response.choices[0].message.content || "";
    console.log("OpenAI raw response:", rawContent.substring(0, 300));
    
    const bundles = extractBundles(rawContent);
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
