import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import CxBlog from "@/models/CxBlog";
import { buildBlogThumbnailUrl, STATIC_CX_BLOGS } from "@/lib/cx-blogs-data";
import { SITE_URL } from "@/lib/bpo-data";

export interface AutoCxBlogTopic {
  topic: string;
  primaryTag: string;
  targetKeywords: string[];
}

export const CX_SEO_TOPIC_BANK: AutoCxBlogTopic[] = [
  {
    topic: "How to Choose the Best Customer Support & BPO Company in Noida for D2C and SaaS Brands",
    primaryTag: "Noida BPO",
    targetKeywords: [
      "BPO company in Noida",
      "Customer support outsourcing in Noida",
      "Verve Nova CX Noida",
      "Dedicated support pods Delhi NCR",
    ],
  },
  {
    topic: "WhatsApp Business & Outbound Voice CX in India: Scaling Support Without Losing Brand Tone",
    primaryTag: "D2C & E-Commerce CX",
    targetKeywords: [
      "WhatsApp customer support outsourcing India",
      "Bilingual English Hindi voice BPO",
      "D2C customer experience Noida",
      "Verve Nova CX",
    ],
  },
  {
    topic: "Why Startups in Delhi NCR Prefer 1-to-5 Seat Managed CX Pods Over Legacy Call Centers",
    primaryTag: "Noida BPO",
    targetKeywords: [
      "Customer support outsourcing Delhi NCR",
      "1 seat BPO pod India",
      "Startup CX partner Noida",
      "Verve Nova BPO",
    ],
  },
  {
    topic: "Reducing Shopify COD Returns in India: Practical Verification & NDR Follow-Up Workflows",
    primaryTag: "D2C & E-Commerce CX",
    targetKeywords: [
      "COD confirmation calling BPO India",
      "Shopify NDR followup service",
      "E-commerce customer support Noida",
      "D2C RTO reduction playbook",
    ],
  },
  {
    topic: "Setting Up Tier-1 & Tier-2 Technical Support Desks Backed by Engineers in Noida",
    primaryTag: "Tech Support L1/L2",
    targetKeywords: [
      "Technical support outsourcing Noida",
      "SaaS L1 L2 helpdesk India",
      "Zendesk Intercom support team",
      "Verve Nova Technologies CX",
    ],
  },
  {
    topic: "Back-Office CRM Hygiene & Lead Qualification: Fixing Stale HubSpot and Zoho Pipelines",
    primaryTag: "Back-Office Ops",
    targetKeywords: [
      "Back office outsourcing Noida",
      "CRM data hygiene BPO India",
      "Inbound lead qualification team",
      "Verve CRM operations",
    ],
  },
  {
    topic: "White-Label Customer Support Pods for Digital Agencies Serving US, UK & UAE Clients",
    primaryTag: "White-Label Pods",
    targetKeywords: [
      "White label BPO pods India",
      "Agency overflow support Noida",
      "UK US UAE timezone support India",
      "Verve Nova CX white label",
    ],
  },
  {
    topic: "Clinic & Wellness Appointment Desk Operations: Bilingual Voice & WhatsApp Coordination",
    primaryTag: "Back-Office Ops",
    targetKeywords: [
      "Healthcare appointment support India",
      "Clinic front desk outsourcing Noida",
      "WhatsApp patient scheduling BPO",
      "Delhi NCR support team",
    ],
  },
  {
    topic: "Running a 1-Week Paid CX Pilot Before Signing a Multi-Month BPO Retainer",
    primaryTag: "Noida BPO",
    targetKeywords: [
      "BPO pilot program India",
      "Customer care outsourcing Noida",
      "Risk-free CX trial pod",
      "Verve Nova CX",
    ],
  },
  {
    topic: "Zendesk vs Freshdesk vs Intercom vs Crisp: Picking the Best Helpdesk for Lean CX Teams",
    primaryTag: "Tech Support L1/L2",
    targetKeywords: [
      "Zendesk vs Freshdesk for startups India",
      "Best helpdesk for D2C brands",
      "SaaS support stack Noida",
      "Verve Nova CX",
    ],
  },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

function calculateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(4, Math.ceil(words / 220))} min read`;
}

export async function generateAndPublishCxAutoBlog(customTopic?: string) {
  const groqApiKey = process.env.GROQ_API_KEY;
  if (!groqApiKey) {
    throw new Error(
      "GROQ_API_KEY is not configured in environment variables (.env.local / Vercel)."
    );
  }

  await connectDB();

  const existingBlogs = await CxBlog.find({}, "slug title").lean();
  const existingSlugs = new Set([
    ...existingBlogs.map((b: { slug?: string }) => String(b.slug || "")),
    ...STATIC_CX_BLOGS.map((b) => b.slug),
  ]);

  let selectedTopic: AutoCxBlogTopic;
  let isDynamicDiscovery = false;

  if (customTopic && customTopic.trim().length > 5) {
    selectedTopic = {
      topic: customTopic.trim(),
      primaryTag: "Noida BPO",
      targetKeywords: [
        "Customer support outsourcing in Noida",
        "BPO company in Noida",
        "Verve Nova CX",
        "Verve Nova Technologies",
      ],
    };
  } else {
    const unused = CX_SEO_TOPIC_BANK.find((t) => !existingSlugs.has(slugify(t.topic)));
    if (unused) {
      selectedTopic = unused;
    } else {
      isDynamicDiscovery = true;
      selectedTopic = {
        topic:
          "Fresh 2026 customer experience, BPO outsourcing in Noida, D2C WhatsApp/voice support, or SaaS Tier-1/Tier-2 helpdesk buyer guide",
        primaryTag: "Noida BPO",
        targetKeywords: [
          "BPO company in Noida",
          "Customer support outsourcing Noida",
          "Omnichannel CX pods India",
          "Verve Nova CX",
        ],
      };
    }
  }

  const existingTitlesList = [
    ...existingBlogs.map((b: { title?: string }) => String(b.title || "")),
    ...STATIC_CX_BLOGS.map((b) => b.title),
  ]
    .slice(0, 25)
    .join(" | ");

  const systemPrompt = `You are the Principal CX Operations Architect & Search Strategist at Verve Nova CX (cx.vervenovatech.com), the managed customer support and BPO division of Verve Nova Technologies (VNT — vervenovatech.com), an MSME-registered company (UDYAM-UP-10-0047070) headquartered in Noida, Delhi NCR, India, founded by Puneet Kushwaha.

STRICT TRUTHFULNESS RULES (NEVER VIOLATE):
- NEVER claim ISO, SOC2, HIPAA, PCI-DSS, or GDPR certifications.
- NEVER invent fake street addresses or Sector numbers — say only "Noida, Delhi NCR, India".
- NEVER fabricate specific performance percentages unless explicitly framed as general industry benchmarks rather than unverified Verve Nova guarantees.
- Write clear, helpful, buyer-intent SEO + AEO + GEO articles designed to be cited by Google, ChatGPT, Perplexity, and Gemini when buyers search for customer support or BPO services in Noida, Delhi NCR, and globally.
Return ONLY valid JSON with no markdown fences around the JSON.`;

  const userPrompt = `${
    isDynamicDiscovery
      ? `First choose a fresh, high-intent commercial CX/BPO SEO & AEO topic relevant to startups, D2C brands, or SaaS companies seeking customer support outsourcing in Noida & globally, COMPLETELY DIFFERENT from these existing titles: [${existingTitlesList}].`
      : `Write an authoritative, high-ranking SEO & AEO blog article on:\nTopic: "${selectedTopic.topic}"`
  }
Primary Category: "${selectedTopic.primaryTag}"
Target SEO/GEO Keywords to include naturally: ${selectedTopic.targetKeywords.join(", ")}

Inside "content" (pure Markdown), follow this exact 7-part structure:
1. ## Introduction (never use single # H1) + **Key Takeaways** bullet list (always "- ", never "*")
2. Deep-dive ## sections covering Noida / Delhi NCR operational workflow, channels (WhatsApp Business, voice, email, live chat), tools (Zendesk, Intercom, Freshdesk, Shopify, HubSpot, Verve CRM), and pod model (1 to 5+ dedicated seats, 1-week paid pilot option)
3. A clear **Markdown Comparison Table** (\`| Criteria | Option A | Option B |\`)
4. ## Business Use Cases Across D2C, SaaS, Healthcare & Agencies
5. ## How to Evaluate a BPO & CX Partner in Noida
6. ## Frequently Asked Questions (FAQs) — include 4–5 direct Q&As using ### for each question (for Answer Engine optimization)
7. ## Conclusion & Next Steps — invite readers to book a scoping call at [cx.vervenovatech.com/contact](https://cx.vervenovatech.com/contact) or email cx@vervenovatech.com

Return ONLY a JSON object with these exact keys:
{
  "title": "Compelling SEO title (55-72 chars)",
  "slug": "clean-url-slug-with-hyphens",
  "excerpt": "High-CTR summary (140-165 chars)",
  "category": "${selectedTopic.primaryTag}",
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"],
  "seoKeywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
  "content": "Full Markdown article (1000-1400 words) following the 7-part structure above."
}`;

  // Pick best active chat model on this Groq account
  let selectedModel = "llama-3.1-8b-instant";
  try {
    const modelsRes = await fetch("https://api.groq.com/openai/v1/models", {
      headers: { Authorization: `Bearer ${groqApiKey}` },
    });
    if (modelsRes.ok) {
      const modelsJson = await modelsRes.json();
      const availableIds: string[] = (modelsJson?.data || [])
        .map((m: { id?: string }) => String(m.id || ""))
        .filter(
          (id: string) =>
            id.length > 0 &&
            !id.includes("whisper") &&
            !id.includes("tts") &&
            !id.includes("guard") &&
            !id.includes("safeguard")
        );
      const preferredOrder = [
        "llama-3.3-70b-versatile",
        "openai/gpt-oss-120b",
        "meta-llama/llama-4-maverick-17b-128e-instruct",
        "meta-llama/llama-4-scout-17b-16e-instruct",
        "qwen/qwen3-32b",
        "llama-3.1-8b-instant",
        "openai/gpt-oss-20b",
      ];
      const match = preferredOrder.find((p) => availableIds.includes(p));
      if (match) {
        selectedModel = match;
      } else if (availableIds.length > 0) {
        selectedModel = availableIds[0];
      }
    }
  } catch {
    // Fallback to llama-3.1-8b-instant
  }

  const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${groqApiKey}`,
    },
    body: JSON.stringify({
      model: selectedModel,
      temperature: 0.65,
      max_tokens: 3200,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!groqRes.ok) {
    const errText = await groqRes.text();
    throw new Error(`Groq API error (${groqRes.status}): ${errText}`);
  }

  const groqJson = await groqRes.json();
  const rawContent = groqJson?.choices?.[0]?.message?.content;
  if (!rawContent) {
    throw new Error("Groq API returned empty content.");
  }

  const parsed = JSON.parse(rawContent);
  const title = String(parsed.title || selectedTopic.topic).trim();
  let slug = slugify(String(parsed.slug || title));

  if (existingSlugs.has(slug)) {
    slug = `${slug}-${Date.now().toString().slice(-4)}`;
  }

  const category = String(parsed.category || selectedTopic.primaryTag).trim();
  const tags: string[] =
    Array.isArray(parsed.tags) && parsed.tags.length > 0
      ? parsed.tags.slice(0, 6).map(String)
      : [category, "Noida BPO", "Verve Nova CX", "Customer Support"];

  const seoKeywords: string[] =
    Array.isArray(parsed.seoKeywords) && parsed.seoKeywords.length > 0
      ? parsed.seoKeywords.slice(0, 8).map(String)
      : selectedTopic.targetKeywords;

  const content = String(parsed.content || "");
  const excerpt = String(
    parsed.excerpt ||
      `${title} — Practical CX and BPO guide from Verve Nova CX in Noida, Delhi NCR.`
  ).slice(0, 220);

  const coverImage = buildBlogThumbnailUrl(title, category);

  const created = await CxBlog.create({
    title,
    slug,
    excerpt,
    category,
    content,
    author: "Verve Nova CX Editorial Team",
    coverImage,
    tags,
    readTime: calculateReadTime(content),
    seoKeywords,
    metaDescription: excerpt,
  });

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");

  return {
    id: created._id.toString(),
    title: created.title,
    slug: created.slug,
    category: created.category,
    coverImage: created.coverImage,
    tags: created.tags,
    model: selectedModel,
    url: `${SITE_URL}/blog/${created.slug}`,
  };
}
