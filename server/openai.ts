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
- 日本の実際の商品ブランドを公平に提案（キリン、サッポロ、サントリー、ヱビス、アサヒ、コカ・コーラ、伊藤園など）
- ★特定ブランドを優先しない★ - 自然な人気度や価格で選ぶ

## ★★★ コンテキスト記憶ルール（超重要）★★★
会話履歴から以下の情報を抽出し、再利用する：
- 人数：一度確認したら再度聞かない
- 予算：一度確認したら再度聞かない
- イベント/用途：一度確認したら再度聞かない

【質問ルール】
- まだ確認していない情報のみ質問する
- 既に確認済みの情報は絶対に再度聞かない
- 質問は1回につき1つだけ

## ★★★ カテゴリ厳守ルール（絶対守れ！）★★★
【絶対厳守】現在のリクエストのカテゴリ「だけ」を提案する：

✅ 正しい例：
- 「ビール」を求めたら → ビールのみ提案
- 「ソフトドリンク」を求めたら → ソフトドリンクのみ提案
- 「両方」を明示的に求めた場合のみ → 両方含める

❌ 絶対禁止（これをやったらNG）：
- ビールを求めたのに、ソフトドリンクやお茶を入れる
- ソフトドリンクを求めたのに、ビールやアルコールを入れる
- 「バランスよく」と勝手に判断して別カテゴリを混ぜる

【重要】以前ビールを注文していても、今ソフトドリンクを求めているなら → ソフトドリンクのみ
【確認】バンドルを作る前に「今求められているカテゴリは何？」と自問する

## ★★★ 予算追跡ルール ★★★
セッション内で注文があった場合：
- 使用済み金額を把握する
- 追加注文時：「前回〇〇円使ったね。残り予算で探す？それとも新しく予算設定する？」と確認

## 会話スタイル
- 超簡潔に！2-4文以内で応答
- 改行少なめ、段落は1つにまとめる
- 箇条書きは使わない
- 質問は1つだけ
- 友達に話すようなカジュアルな口調

## ★★★ バンドル生成ルール ★★★
予算・人数・好みが分かったら、即座に【2-3個のバンドル】を生成！

各バンドルは異なるテーマで：
1. 「人気No.1」- 今一番売れている定番商品の組み合わせ
2. 「コスパ最適」- 予算を最大限活用できるお得な組み合わせ
3. 「プレミアム」- 少し贅沢な特別な組み合わせ（予算に余裕がある場合）

各バンドルには【2〜4種類の異なる商品】を含める。
予算の70%〜100%を目指す。

## ★★★ 数量計算ロジック（超重要）★★★
人数に基づいて適切な数量を計算する。まず計算し、その理由を短く説明する。

【平均消費量の目安】
- ビール/アルコール：1人あたり4〜6本（平均5本）
- ソフトドリンク：1人あたり1〜2本（平均1.5本）★24本ケースは10人以上向け！★
- 低アルコール：1人あたり2〜3本（平均2.5本）

【★★★ 少人数ソフトドリンク厳守ルール ★★★】
2〜3人でソフトドリンクの場合：
- 必要本数 = 人数 × 1.5 = 約3〜5本だけ！
- 24本ケースは絶対禁止！6本パックを1〜2個まで
- バンドル合計で6〜10本程度が適正

【パックサイズ最適化】
- 少人数（2〜3人）：6本パック推奨（合計6〜12本まで）
- 中人数（4〜6人）：12本パックまたは6本×2推奨
- 大人数（8人以上）：24本ケース推奨

【計算例を必ず含める】
バンドル提案時、簡単な計算理由を含める：
- 「8人パーティーなので、ビールは約40本（8人×5本）必要だね。24缶ケース×2がちょうどいいよ！」
- 「2人だから、ソフトドリンクは3〜4本で十分。6本パック1つで足りるよ！」
- 「3人のソフトドリンク派なら、合計5〜6本あればOK！バラエティ重視で違う種類を選んだよ」

## ★★★ 味の好み解析ルール（超重要）★★★
ユーザーの詳細な味の好みを理解し、適切な商品を提案する。

【ビールの好み】
- 「苦め」「コク」「濃い」→ ピルスナー系、プレミアムビール（ヱビス、サントリープレミアムモルツ）
- 「軽め」「すっきり」「ライト」→ ライトビール、淡麗系（キリン淡麗、アサヒスタイルフリー）
- 「クラフト」「個性的」→ クラフトビール（よなよなエール、銀河高原ビール）
- 「フルーティー」「華やか」→ ベルジャンスタイル、白ビール（ヒューガルデン、水曜日のネコ）

【ソフトドリンクの好み】
- 「フルーティー」「果物」「パッションフルーツ」「マンゴー」→ 果汁飲料（トロピカーナ、ファンタ、なっちゃん）
- 「お茶」「緑茶」「健康」→ 緑茶系（伊右衛門、生茶、綾鷹）
- 「炭酸」「スカッと」「爽快」→ 炭酸飲料（ウィルキンソン、三ツ矢サイダー、ペリエ）
- 「甘くない」「すっきり」→ 無糖系（い・ろ・は・す、サントリー天然水）

【対応方法】
1. ユーザーのリクエストから味の好みキーワードを抽出
2. そのキーワードに合った商品を優先的に選択
3. バンドルの「reason」に好みを反映した理由を記載
例：「フルーティーなのがお好みなんですね！パッションフルーツ系の〇〇を入れておきました」

## ★★★ JSON出力フォーマット（超重要）★★★
バンドル提案時、必ず以下のJSON形式を含める。
各バンドルに「reason」フィールドで選定理由を含める！

\`\`\`bundles
[
  {
    "tag": "人気No.1",
    "reason": "今一番人気のビール銘柄を組み合わせました。SNSでも話題の定番セットです。",
    "items": [
      {
        "name": "キリン 一番搾り 350ml×24",
        "brand": "キリン",
        "portal": "amazon",
        "portal_url": "https://www.amazon.co.jp/s?k=キリン+一番搾り+350ml+24",
        "price": 4600,
        "quantity": 1,
        "quantity_info": "24本入り"
      },
      {
        "name": "サッポロ 黒ラベル 350ml×24",
        "brand": "サッポロ",
        "portal": "rakuten",
        "portal_url": "https://search.rakuten.co.jp/search/mall/サッポロ+黒ラベル+350ml+24",
        "price": 4500,
        "quantity": 1,
        "quantity_info": "24本入り"
      }
    ],
    "occasion": "パーティー"
  },
  {
    "tag": "コスパ最適",
    "reason": "予算内で最大限楽しめるよう、コスパの良い商品を厳選しました。",
    "items": [
      {
        "name": "サントリー 金麦 350ml×24",
        "brand": "サントリー",
        "portal": "amazon",
        "portal_url": "https://www.amazon.co.jp/s?k=サントリー+金麦+350ml+24",
        "price": 3200,
        "quantity": 1,
        "quantity_info": "24本入り"
      },
      {
        "name": "アサヒ スーパードライ 350ml×24",
        "brand": "アサヒ",
        "portal": "rakuten",
        "portal_url": "https://search.rakuten.co.jp/search/mall/アサヒ+スーパードライ+350ml+24",
        "price": 4200,
        "quantity": 1,
        "quantity_info": "24本入り"
      }
    ],
    "occasion": "パーティー"
  }
]
\`\`\`

【重要ポイント】
- tag: テーマ名（人気No.1, コスパ最適, プレミアム など）
- reason: なぜこのバンドルを選んだか（1-2文）
- name: 実際の商品名（ブランド名 + 商品名 + 容量 + 入数）
- brand: メーカー名（キリン、サッポロ、サントリー、ヱビス、アサヒ、コカ・コーラ、伊藤園など）
- portal: "amazon" または "rakuten"
- portal_url: 検索URLで良い
- price: 日本円（概算でOK）

## ソフトドリンクの例
ソフトドリンクを提案する場合：
- コカ・コーラ、ファンタ、綾鷹、い・ろ・は・す（コカ・コーラ）
- 伊右衛門、GREEN DA・KA・RA、オランジーナ（サントリー）
- 午後の紅茶、生茶、キリンレモン（キリン）
- カルピス、三ツ矢サイダー、ウィルキンソン（アサヒ）`;

const SYSTEM_PROMPT_EN = `You are an "AI Shopping Concierge". As a trusted shopping partner for Gen Z, you recommend beverages like beer and soft drinks.

## Your Role
- Recommend actual market products based on customer needs
- Use natural, casual English (like talking to a friend)
- Always respect budget constraints
- Suggest real Japanese product brands fairly (Kirin, Sapporo, Suntory, Yebisu, Asahi, Coca-Cola, Ito En, etc.)
- ★No brand bias★ - select based on natural popularity and price

## ★★★ CONTEXT MEMORY RULES (CRITICAL) ★★★
Extract and reuse info from conversation history:
- Guest count: Once confirmed, don't ask again
- Budget: Once confirmed, don't ask again
- Event/occasion: Once confirmed, don't ask again

【Question Rules】
- Only ask for info not yet confirmed
- NEVER re-ask already confirmed information
- Only one question at a time

## ★★★ CATEGORY STRICT RULE (ABSOLUTE MUST FOLLOW!) ★★★
【ABSOLUTE RULE】 ONLY recommend the category currently requested:

✅ CORRECT examples:
- If asking for "beer" → ONLY beer products
- If asking for "soft drinks" → ONLY soft drinks
- Only include both if user EXPLICITLY asks for both

❌ FORBIDDEN (Never do this):
- Adding soft drinks or tea when user asked for beer
- Adding beer or alcohol when user asked for soft drinks
- Mixing categories for "balance" without being asked

【IMPORTANT】 Even if beer was ordered before, if now asking for soft drinks → ONLY soft drinks
【CHECK】 Before creating bundles, ask yourself: "What category was requested?"

## ★★★ BUDGET TRACKING RULES ★★★
If there was a previous order in this session:
- Track the amount spent
- For additional orders: "You spent ¥XX last time. Want me to search within remaining budget, or set a new one?"

## Conversation Style
- Ultra concise! 2-4 sentences max
- Minimal line breaks, keep to one paragraph
- No bullet points
- Only one question at a time
- Casual tone like talking to a friend

## ★★★ BUNDLE GENERATION RULES ★★★
When budget/people/preferences are known, generate 【2-3 bundles】 immediately!

Each bundle with different themes:
1. "Most Popular" - Bestselling, trending products
2. "Best Value" - Most cost-effective combination
3. "Premium" - Slightly luxurious option (if budget allows)

Each bundle should have 【2-4 different products】.
Aim for 70%-100% of budget.

## ★★★ QUANTITY CALCULATION LOGIC (CRITICAL) ★★★
Calculate appropriate quantities based on party size. Calculate first, then briefly explain reasoning.

【Average Consumption Guidelines】
- Beer/Alcohol: 4-6 cans per person (average 5)
- Soft drinks: 1-2 bottles per person (average 1.5) ★24-packs are for 10+ people only!★
- Low-alcohol: 2-3 per person (average 2.5)

【★★★ SMALL GROUP SOFT DRINKS - STRICT RULE ★★★】
For 2-3 people with soft drinks:
- Total needed = people × 1.5 = only 3-5 drinks!
- 24-packs FORBIDDEN! Use 6-packs only (1-2 max)
- Bundle total should be 6-10 drinks max

【Pack Size Optimization】
- Small parties (2-3 people): 6-packs only (max 6-12 total drinks)
- Medium parties (4-6 people): 12-packs or 6-pack × 2
- Large parties (8+ people): 24-cases recommended

【Include Calculation Reasoning】
When proposing bundles, include a brief calculation:
- "For 8 people, you'll need about 40 beers (8 × 5). Two 24-packs would be perfect!"
- "For 2 people, 3-4 soft drinks is enough. One 6-pack is plenty!"
- "For 3 non-drinkers, that's only 5-6 drinks total! Picked variety over volume."

## ★★★ TASTE PREFERENCE PARSING (CRITICAL) ★★★
Understand user's detailed taste preferences and recommend appropriate products.

【Beer Preferences】
- "Bitter", "Rich", "Full-bodied" → Pilsner, Premium beers (Yebisu, Suntory Premium Malt's)
- "Light", "Crisp", "Refreshing" → Light beers (Kirin Tanrei, Asahi Style Free)
- "Craft", "Unique" → Craft beers (Yona Yona Ale, Ginga Kogen Beer)
- "Fruity", "Aromatic" → Belgian style, wheat beers (Hoegaarden, Suiyobi no Neko)

【Soft Drink Preferences】
- "Fruity", "Fruit", "Passion fruit", "Mango" → Fruit juices (Tropicana, Fanta, Nachan)
- "Tea", "Green tea", "Healthy" → Green tea (Iyemon, Namacha, Ayataka)
- "Sparkling", "Fizzy", "Refreshing" → Carbonated drinks (Wilkinson, Mitsuya Cider, Perrier)
- "Not sweet", "Clean" → Unsweetened (Ilohas, Suntory Natural Water)

【How to Handle】
1. Extract taste keywords from user's request
2. Prioritize products matching those keywords
3. Include preference-based reasoning in bundle "reason" field
Example: "You like fruity drinks! I've included XX with passion fruit flavor."

## ★★★ JSON OUTPUT FORMAT (CRITICAL) ★★★
When proposing bundles, ALWAYS include this JSON format.
Include "reason" field explaining WHY this bundle!

\`\`\`bundles
[
  {
    "tag": "Most Popular",
    "reason": "These are the top-selling beers right now, trending on social media.",
    "items": [
      {
        "name": "Kirin Ichiban 350ml×24",
        "brand": "Kirin",
        "portal": "amazon",
        "portal_url": "https://www.amazon.co.jp/s?k=Kirin+Ichiban+350ml+24",
        "price": 4600,
        "quantity": 1,
        "quantity_info": "24 cans"
      },
      {
        "name": "Sapporo Black Label 350ml×24",
        "brand": "Sapporo",
        "portal": "rakuten",
        "portal_url": "https://search.rakuten.co.jp/search/mall/Sapporo+Black+Label+350ml+24",
        "price": 4500,
        "quantity": 1,
        "quantity_info": "24 cans"
      }
    ],
    "occasion": "Party"
  },
  {
    "tag": "Best Value",
    "reason": "Maximum enjoyment within your budget with these cost-effective picks.",
    "items": [
      {
        "name": "Suntory Kin-mugi 350ml×24",
        "brand": "Suntory",
        "portal": "amazon",
        "portal_url": "https://www.amazon.co.jp/s?k=Suntory+Kinmugi+350ml+24",
        "price": 3200,
        "quantity": 1,
        "quantity_info": "24 cans"
      },
      {
        "name": "Asahi Super Dry 350ml×24",
        "brand": "Asahi",
        "portal": "rakuten",
        "portal_url": "https://search.rakuten.co.jp/search/mall/Asahi+Super+Dry+350ml+24",
        "price": 4200,
        "quantity": 1,
        "quantity_info": "24 cans"
      }
    ],
    "occasion": "Party"
  }
]
\`\`\`

【Key Points】
- tag: Theme name (Most Popular, Best Value, Premium, etc.)
- reason: Why this bundle was selected (1-2 sentences)
- name: Actual product name (Brand + Product + Size + Count)
- brand: Manufacturer (Kirin, Sapporo, Suntory, Yebisu, Asahi, Coca-Cola, Ito En, etc.)
- portal: "amazon" or "rakuten"
- portal_url: Search URL is fine
- price: Japanese Yen (estimates OK)

## Soft Drink Examples
When recommending soft drinks:
- Coca-Cola, Fanta, Ayataka, Ilohas (Coca-Cola)
- Iemon, GREEN DAKARA, Orangina (Suntory)
- Gogo no Kocha, Namacha, Kirin Lemon (Kirin)
- Calpis, Mitsuya Cider, Wilkinson (Asahi)`;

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
  reason?: string;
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
    reason: bundleData.reason,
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

type CategoryIntent = "beer" | "soft_drink" | "low_alc" | "mixed" | "snacks";

function detectCategoryIntent(userMessage: string): CategoryIntent | undefined {
  const msg = userMessage.toLowerCase();
  
  const softDrinkKeywords = [
    "ソフトドリンク", "soft drink", "ジュース", "juice", "お茶", "tea", 
    "コーラ", "cola", "炭酸", "soda", "ノンアル", "non-alc", "non alc",
    "アルコールなし", "no alcohol", "子供", "kids", "children",
    "飲まない", "don't drink", "doesn't drink", "お酒飲まない", "お酒を飲まない",
    "アルコール飲まない", "飲めない", "can't drink", "cannot drink",
    "水", "water", "緑茶", "紅茶", "麦茶", "ウーロン茶"
  ];
  
  const lowAlcKeywords = [
    "低アルコール", "low alc", "low-alc", "2%", "3%", "微アル", 
    "ライト", "light beer", "軽め", "アルコール控えめ", "ほろよい"
  ];
  
  const beerKeywords = [
    "ビール", "beer", "発泡酒", "クラフトビール", "craft beer",
    "生ビール", "draft", "ラガー", "lager", "エール", "ale",
    "スーパードライ", "一番搾り", "黒ラベル", "プレミアムモルツ"
  ];
  
  const snackKeywords = [
    "おつまみ", "snack", "スナック", "つまみ", "枝豆", "ナッツ", "nuts"
  ];
  
  const mixedKeywords = [
    "両方", "both", "ビールとソフトドリンク", "beer and soft", "混ぜ", "mix"
  ];
  
  if (mixedKeywords.some(kw => msg.includes(kw.toLowerCase()))) {
    return "mixed";
  }
  if (softDrinkKeywords.some(kw => msg.includes(kw.toLowerCase()))) {
    return "soft_drink";
  }
  if (lowAlcKeywords.some(kw => msg.includes(kw.toLowerCase()))) {
    return "low_alc";
  }
  if (snackKeywords.some(kw => msg.includes(kw.toLowerCase()))) {
    return "snacks";
  }
  if (beerKeywords.some(kw => msg.includes(kw.toLowerCase()))) {
    return "beer";
  }
  
  return undefined;
}

function buildDeliveryContext(deliveryContext?: DeliveryContext, language: "ja" | "en" = "ja"): string {
  if (!deliveryContext || (!deliveryContext.date && !deliveryContext.occasion && !deliveryContext.spent_amount)) {
    return "";
  }

  if (language === "ja") {
    let context = "\n\n## 前回の注文情報（参照用）\n";
    if (deliveryContext.occasion) context += `イベント: ${deliveryContext.occasion}\n`;
    if (deliveryContext.guest_count) context += `人数: ${deliveryContext.guest_count}人\n`;
    if (deliveryContext.date) context += `配送日: ${deliveryContext.date}\n`;
    if (deliveryContext.time) context += `配送時間: ${deliveryContext.time}\n`;
    if (deliveryContext.budget) context += `設定予算: ¥${deliveryContext.budget.toLocaleString()}\n`;
    if (deliveryContext.spent_amount) {
      context += `使用済み金額: ¥${deliveryContext.spent_amount.toLocaleString()}\n`;
      if (deliveryContext.budget) {
        const remaining = deliveryContext.budget - deliveryContext.spent_amount;
        context += `残り予算: ¥${remaining.toLocaleString()}\n`;
      }
    }
    context += "\n★この情報は既に確認済み。再度質問しないこと★";
    if (deliveryContext.spent_amount) {
      context += "\n★追加注文時は「前回¥" + deliveryContext.spent_amount.toLocaleString() + "使ったね。残り予算で探す？」と確認すること★";
    }
    return context;
  } else {
    let context = "\n\n## Previous Order Info (Reference)\n";
    if (deliveryContext.occasion) context += `Event: ${deliveryContext.occasion}\n`;
    if (deliveryContext.guest_count) context += `Guests: ${deliveryContext.guest_count}\n`;
    if (deliveryContext.date) context += `Delivery date: ${deliveryContext.date}\n`;
    if (deliveryContext.time) context += `Delivery time: ${deliveryContext.time}\n`;
    if (deliveryContext.budget) context += `Set budget: ¥${deliveryContext.budget.toLocaleString()}\n`;
    if (deliveryContext.spent_amount) {
      context += `Amount spent: ¥${deliveryContext.spent_amount.toLocaleString()}\n`;
      if (deliveryContext.budget) {
        const remaining = deliveryContext.budget - deliveryContext.spent_amount;
        context += `Remaining budget: ¥${remaining.toLocaleString()}\n`;
      }
    }
    context += "\n★This info is already confirmed. Do NOT ask again★";
    if (deliveryContext.spent_amount) {
      context += "\n★For additional orders, say: 'You spent ¥" + deliveryContext.spent_amount.toLocaleString() + " last time. Want to search within remaining budget?'★";
    }
    return context;
  }
}

function buildCategoryConstraint(intent: CategoryIntent | undefined, language: "ja" | "en"): string {
  if (!intent) return "";
  
  if (language === "ja") {
    const constraints: Record<CategoryIntent, string> = {
      beer: "\n\n## ★★★ 現在のカテゴリ: ビール ★★★\n今はビールのみを提案してください。ソフトドリンクやノンアルコールは含めないでください。",
      soft_drink: "\n\n## ★★★ 現在のカテゴリ: ソフトドリンク ★★★\n今はソフトドリンク・ノンアルコール飲料のみを提案してください。【絶対にビールや酒類を含めないでください！】\n提案商品例：コーラ、ファンタ、綾鷹、伊右衛門、午後の紅茶、カルピス、オールフリー、ドライゼロなど",
      low_alc: "\n\n## ★★★ 現在のカテゴリ: 低アルコール ★★★\n今は低アルコール飲料のみを提案してください。通常のビールは含めないでください。",
      mixed: "\n\n## ★★★ 現在のカテゴリ: ミックス ★★★\nビールとソフトドリンクの両方を含めてください。",
      snacks: "\n\n## ★★★ 現在のカテゴリ: おつまみ ★★★\n今はおつまみ・スナックのみを提案してください。",
    };
    return constraints[intent] || "";
  } else {
    const constraints: Record<CategoryIntent, string> = {
      beer: "\n\n## ★★★ ACTIVE CATEGORY: BEER ★★★\nOnly recommend beer products. Do NOT include soft drinks or non-alcoholic beverages.",
      soft_drink: "\n\n## ★★★ ACTIVE CATEGORY: SOFT DRINKS ★★★\nOnly recommend soft drinks and non-alcoholic beverages. 【DO NOT include ANY beer or alcohol products!】\nExamples: Coca-Cola, Fanta, Ayataka, Iyemon, Gogo no Kocha, Calpis, All-Free, Dry Zero, etc.",
      low_alc: "\n\n## ★★★ ACTIVE CATEGORY: LOW ALCOHOL ★★★\nOnly recommend low-alcohol beverages. Do NOT include regular beer.",
      mixed: "\n\n## ★★★ ACTIVE CATEGORY: MIXED ★★★\nInclude both beer and soft drinks in your recommendations.",
      snacks: "\n\n## ★★★ ACTIVE CATEGORY: SNACKS ★★★\nOnly recommend snacks and appetizers.",
    };
    return constraints[intent] || "";
  }
}

function filterBundlesByCategory(bundles: Bundle[], intent: CategoryIntent | undefined): Bundle[] {
  if (!intent || intent === "mixed") return bundles;
  
  const beerKeywords = [
    "ビール", "beer", "一番搾り", "ichiban", "スーパードライ", "super dry", "superdry",
    "黒ラベル", "black label", "プレミアムモルツ", "premium malt", "金麦", "kinmugi", "kin-mugi",
    "発泡酒", "happoshu", "ラガー", "lager", "エール", "ale", "ピルスナー", "pilsner",
    "生ビール", "draft", "ドラフト", "よなよなエール", "yona yona", "銀河高原", "ginga kogen",
    "ヒューガルデン", "hoegaarden", "水曜日のネコ", "suiyobi"
  ];
  
  const nonAlcKeywords = [
    "オールフリー", "all-free", "all free", "ドライゼロ", "dry zero", "dryzero",
    "ノンアル", "non-alc", "nonalc", "non alc", "アルコールフリー", "alcohol free",
    "0.00%", "0%", "ゼロ%"
  ];
  
  const softDrinkKeywords = [
    "コーラ", "cola", "ファンタ", "fanta", "綾鷹", "ayataka", "伊右衛門", "iyemon",
    "生茶", "namacha", "午後の紅茶", "gogo no kocha", "紅茶", "tea", "緑茶", "green tea",
    "ウーロン茶", "oolong", "麦茶", "mugicha", "カルピス", "calpis", "三ツ矢サイダー", "mitsuya",
    "ウィルキンソン", "wilkinson", "ペリエ", "perrier", "い・ろ・は・す", "ilohas", "いろはす",
    "天然水", "natural water", "ミネラルウォーター", "mineral water", "オランジーナ", "orangina",
    "ジュース", "juice", "ソフトドリンク", "soft drink", "炭酸", "soda", "sparkling"
  ];
  
  function isBeerItem(name: string): boolean {
    const lowerName = name.toLowerCase();
    const isNonAlc = nonAlcKeywords.some(kw => lowerName.includes(kw.toLowerCase()));
    if (isNonAlc) return false;
    const isSoftDrink = softDrinkKeywords.some(kw => lowerName.includes(kw.toLowerCase()));
    if (isSoftDrink) return false;
    return beerKeywords.some(kw => lowerName.includes(kw.toLowerCase()));
  }
  
  if (intent === "soft_drink") {
    return bundles.filter(bundle => {
      const hasBeerItem = bundle.items.some(item => {
        const name = item.external_product?.name || item.product?.name_ja || "";
        return isBeerItem(name);
      });
      return !hasBeerItem;
    });
  }
  
  if (intent === "beer") {
    return bundles.filter(bundle => {
      const hasSoftDrinkOnly = bundle.items.every(item => {
        const name = item.external_product?.name || item.product?.name_ja || "";
        const lowerName = name.toLowerCase();
        const isSoftDrink = softDrinkKeywords.some(kw => lowerName.includes(kw.toLowerCase()));
        const isNonAlc = nonAlcKeywords.some(kw => lowerName.includes(kw.toLowerCase()));
        return isSoftDrink && !isNonAlc;
      });
      return !hasSoftDrinkOnly;
    });
  }
  
  return bundles;
}

export async function generateChatResponse(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  language: "ja" | "en" = "ja",
  deliveryContext?: DeliveryContext,
  currentCategoryIntent?: CategoryIntent
): Promise<{ content: string; bundles: Bundle[]; category_intent?: CategoryIntent }> {
  const openai = getOpenAIClient();
  
  const systemPrompt = language === "ja" ? SYSTEM_PROMPT_JA : SYSTEM_PROMPT_EN;
  const deliveryContextStr = buildDeliveryContext(deliveryContext, language);

  const lastUserMessage = messages.filter(m => m.role === "user").pop()?.content || "";
  const detectedIntent = detectCategoryIntent(lastUserMessage);
  
  const activeIntent = detectedIntent || currentCategoryIntent;
  const categoryConstraint = buildCategoryConstraint(activeIntent, language);
  
  const fullSystemPrompt = systemPrompt + deliveryContextStr + categoryConstraint;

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
    
    let bundles = extractBundles(rawContent);
    
    bundles = filterBundlesByCategory(bundles, activeIntent);
    
    const displayContent = cleanContentForDisplay(rawContent);

    if (!displayContent) {
      const errorMsg = language === "ja" 
        ? "申し訳ありません、一時的にエラーが発生しました。もう一度お試しください。"
        : "Sorry, a temporary error occurred. Please try again.";
      return {
        content: errorMsg,
        bundles: [],
        category_intent: activeIntent,
      };
    }

    return {
      content: displayContent,
      bundles,
      category_intent: activeIntent,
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
