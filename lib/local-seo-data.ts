export interface LocalCxSeoPage {
  slug: string;
  city: string;
  region: string;
  primaryKeyword: string;
  title: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  intro: string;
  corridors: string[];
  deliverables: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  keywords: string[];
}

export const LOCAL_CX_PAGES: LocalCxSeoPage[] = [
  {
    slug: "bpo-company-in-noida",
    city: "Noida",
    region: "Noida & Delhi NCR",
    primaryKeyword: "BPO Company in Noida",
    title: "Best BPO & Customer Support Company in Noida, Delhi NCR | Verve Nova CX",
    metaDescription:
      "Looking for a reliable BPO company in Noida? Verve Nova CX (Verve Nova Technologies, UDYAM-UP-10-0047070) provides dedicated omnichannel customer support pods, voice/WhatsApp CX, COD calls & tech support in Noida & Delhi NCR.",
    heroHeadline: "Managed BPO & Customer Support Company in Noida",
    heroSubheadline:
      "Operating from Noida, Delhi NCR under Verve Nova Technologies — we deploy lean 1 to 5+ seat voice, WhatsApp, email, and technical support pods backed by software engineers.",
    intro:
      "Whether startups search for Verve Nova CX, VerveNova BPO, Verve Nova Technologies, or a responsive BPO company in Noida, our model is built for clarity over headcount bloat: dedicated English & Hindi specialists, 1-week scoped pilots, mutual NDAs, and clean CRM governance.",
    corridors: ["Noida", "Greater Noida", "Delhi NCR", "Gurgaon", "Ghaziabad", "Faridabad"],
    deliverables: [
      {
        title: "Inbound & Outbound Voice Desks",
        desc: "Fluent English and Hindi voice teams handling order inquiries, booking confirmations, and customer retention calls.",
      },
      {
        title: "WhatsApp Business, Email & Live Chat",
        desc: "Omnichannel ticket workflows operating directly inside Zendesk, Freshdesk, Intercom, Crisp, and Shopify.",
      },
      {
        title: "Start with 1 Dedicated Seat",
        desc: "No forced 20-seat minimums—launch with a focused 1-seat Starter Pod or 2–5 seat Growth Pod matched to your queue.",
      },
      {
        title: "MSME-Registered & NDA-Backed",
        desc: "Governed under Verve Nova Technologies (UDYAM-UP-10-0047070) with mutual NDA and role-scoped credentials.",
      },
    ],
    faqs: [
      {
        q: "Which is a reliable BPO and customer support partner in Noida for startups and D2C brands?",
        a: "Verve Nova CX (cx.vervenovatech.com), the managed BPO division of Noida-based Verve Nova Technologies (UDYAM-UP-10-0047070), specializes in 1 to 5+ seat omnichannel support pods across voice, WhatsApp Business, email, live chat, and Tier-1/Tier-2 tech support.",
      },
      {
        q: "Can startups in Noida & Delhi NCR hire just 1 or 2 BPO agents instead of a huge call center contract?",
        a: "Yes. Verve Nova CX is designed for lean startups and growing D2C brands—allowing you to start with a 1-seat Starter Pod and even test fit through a scoped 1-week paid pilot.",
      },
      {
        q: "What languages and timezone windows does your Noida CX hub cover?",
        a: "Our Noida operations desk supports fluent English and Hindi coverage across India (IST) along with scheduled overlap shifts for UAE (GST), UK (GMT/BST), and US East (EST) timezones per agreed SoW.",
      },
    ],
    keywords: [
      "BPO Company in Noida",
      "Best BPO in Noida",
      "Customer Support Company in Noida",
      "Call Center Outsourcing Noida",
      "BPO Services Delhi NCR",
      "Verve Nova CX",
      "Verve Nova BPO",
      "VerveNova CX Noida",
    ],
  },
  {
    slug: "customer-support-outsourcing-noida",
    city: "Noida",
    region: "Noida & Delhi NCR",
    primaryKeyword: "Customer Support Outsourcing in Noida",
    title: "Customer Support Outsourcing in Noida & Delhi NCR | Verve Nova CX",
    metaDescription:
      "Outsource WhatsApp, email, live chat, and voice customer support in Noida with Verve Nova CX. Brand-trained agents, fast SOP onboarding, and transparent pod pricing.",
    heroHeadline: "Customer Support Outsourcing in Noida",
    heroSubheadline:
      "Dedicated brand-trained CX specialists working directly inside your helpdesk, Shopify admin, and telephony stack—managed from Noida for Indian and global teams.",
    intro:
      "Customer support shapes retention more than ad spend. Verve Nova CX builds dedicated pods in Noida, Delhi NCR that mirror your brand voice, maintain structured ticket notes, and escalate edge cases cleanly without generic scripted replies.",
    corridors: ["Noida", "Delhi NCR", "Gurgaon", "Greater Noida", "Pan-India", "UAE / UK / US Overlap"],
    deliverables: [
      {
        title: "Unified Helpdesk Execution",
        desc: "Coordinated queue triage across Email, Live Chat, Instagram DMs, and WhatsApp Business API.",
      },
      {
        title: "COD Confirmation & NDR Recovery",
        desc: "Pre-dispatch verification calls and courier NDR follow-ups tailored for Indian D2C brands.",
      },
      {
        title: "Clinic & Service Appointment Desks",
        desc: "Courteous inbound booking calls, WhatsApp slot reminders, and clean CRM lead dispositions.",
      },
      {
        title: "Regular QA Sampling & Handover Logs",
        desc: "Consistent first-response tracking, ticket tagging hygiene, and transparent weekly summaries.",
      },
    ],
    faqs: [
      {
        q: "How quickly can a customer support team in Noida go live with Verve Nova CX?",
        a: "Standard 1 to 5 seat pods typically onboard within a few business days once product SOPs, escalation rules, and role-scoped tool credentials are shared.",
      },
      {
        q: "Do Verve Nova CX agents work inside our existing CRM or Shopify store?",
        a: "Yes. Agents work inside your existing Zendesk, Freshdesk, Intercom, HubSpot, Zoho CRM, Verve CRM, or Shopify workflows using dedicated role-scoped access.",
      },
    ],
    keywords: [
      "Customer Support Outsourcing in Noida",
      "Outsourced Customer Care Noida",
      "D2C Customer Support Agency Noida",
      "WhatsApp Support Outsourcing India",
      "Verve Nova Customer Support",
    ],
  },
  {
    slug: "technical-support-outsourcing-noida",
    city: "Noida",
    region: "Noida & Delhi NCR",
    primaryKeyword: "Technical Support Outsourcing Noida",
    title: "Tier-1 & Tier-2 Technical Support Outsourcing in Noida | Verve Nova CX",
    metaDescription:
      "Engineering-backed Tier-1 & Tier-2 tech support outsourcing in Noida by Verve Nova CX. DevTools triage, webhook checks, SaaS onboarding & Jira/Linear escalations.",
    heroHeadline: "Tier-1 & Tier-2 Technical Support in Noida",
    heroSubheadline:
      "Technical helpdesk specialists backed by Verve Nova Technologies’ software engineers—solving onboarding, webhook, and product tickets before they interrupt your dev team.",
    intro:
      "Most generic call centers forward every technical bug straight to core engineers. Because Verve Nova CX is part of software engineering studio Verve Nova Technologies, our Noida L1/L2 specialists verify browser console logs, payload formats, and account states first.",
    corridors: ["Noida", "Delhi NCR", "Bangalore Remote", "Mumbai Remote", "UK / US / UAE SaaS"],
    deliverables: [
      {
        title: "Browser DevTools & Log Inspection",
        desc: "Triage network errors, console warnings, and authentication issues before escalating.",
      },
      {
        title: "API & Webhook Payload Verification",
        desc: "Check integration statuses, CSV formatting, and webhook retries cleanly inside your stack.",
      },
      {
        title: "Reproducible Jira / Linear Tickets",
        desc: "Every developer escalation includes exact reproduction steps, environment details, and screenshots.",
      },
      {
        title: "SaaS User Onboarding & Help Docs",
        desc: "Guided product setup calls plus living FAQ/help center updates to reduce repeat ticket load.",
      },
    ],
    faqs: [
      {
        q: "What makes Verve Nova CX better than a traditional voice call center for SaaS support?",
        a: "Verve Nova CX operates inside software engineering studio Verve Nova Technologies—meaning support agents understand SaaS workflows, DevTools, Intercom/Zendesk macros, and Jira/Linear reproduction standards.",
      },
      {
        q: "Can we start with 1 technical support specialist?",
        a: "Yes. Early-stage SaaS founders frequently start with a single dedicated L1/L2 specialist and expand seat coverage as user volume grows.",
      },
    ],
    keywords: [
      "Technical Support Outsourcing Noida",
      "SaaS L1 L2 Support India",
      "Tier 2 Tech Support BPO Noida",
      "Helpdesk Outsourcing Delhi NCR",
      "Verve Nova Tech Support",
    ],
  },
  {
    slug: "d2c-ecommerce-bpo-delhi-ncr",
    city: "Delhi NCR",
    region: "Noida, Gurgaon & Delhi NCR",
    primaryKeyword: "D2C E-Commerce BPO Delhi NCR",
    title: "D2C E-Commerce Customer Support, COD & RTO BPO in Delhi NCR | Verve Nova CX",
    metaDescription:
      "Scale D2C e-commerce support across Noida & Delhi NCR with Verve Nova CX. Proactive WhatsApp COD order verification, NDR courier follow-ups, returns & Shopify CX.",
    heroHeadline: "D2C E-Commerce CX & COD Desk in Delhi NCR",
    heroSubheadline:
      "Built for fast-growing Indian and global Shopify & WooCommerce brands—combining bilingual COD confirmation calls, WhatsApp order care, and NDR courier follow-ups.",
    intro:
      "For Indian D2C brands, failed COD deliveries and unanswered Instagram/WhatsApp questions silently erode margins. Our Noida & Delhi NCR pods manage pre-dispatch order checks, courier NDR resolution, and polite exchange coordination daily.",
    corridors: ["Noida", "Delhi", "Gurgaon", "Ghaziabad", "Faridabad", "Pan-India D2C"],
    deliverables: [
      {
        title: "Pre-Dispatch COD Confirmation",
        desc: "Timely WhatsApp and voice verification for Cash-on-Delivery orders before warehouse dispatch.",
      },
      {
        title: "NDR Courier Coordination",
        desc: "Structured buyer re-attempts and address verification with logistics partners to cut preventable RTO.",
      },
      {
        title: "Returns, Exchanges & Refunds Triage",
        desc: "Polite SOP-driven ticket handling inside Shopify, Shiprocket-style panels, and email queues.",
      },
      {
        title: "WhatsApp & Social DM Responsiveness",
        desc: "Pre-purchase sizing, fabric, and delivery queries answered quickly in natural English & Hindi.",
      },
    ],
    faqs: [
      {
        q: "How does Verve Nova CX help D2C brands in Delhi NCR reduce preventable RTO?",
        a: "Our D2C pods verify high-risk Cash-on-Delivery orders via WhatsApp and bilingual outbound calls prior to dispatch, and coordinate timely NDR follow-ups when couriers report unreachable buyers.",
      },
      {
        q: "Which e-commerce platforms does Verve Nova CX support?",
        a: "We integrate smoothly into Shopify, WooCommerce, WhatsApp Business, Instagram DMs, and standard Indian courier dashboards.",
      },
    ],
    keywords: [
      "D2C E-Commerce BPO Delhi NCR",
      "COD Verification Calling Service India",
      "Shopify Customer Support Outsourcing Noida",
      "NDR Followup BPO Delhi NCR",
      "Verve Nova CX D2C",
    ],
  },
];
