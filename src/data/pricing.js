import { authLinks } from "@/data/site";

// Central pricing configuration. The Pricing page, the homepage pricing section and pricing FAQ answers all read
// prices, limits and plan features from here — change them in one place.
//
// PLACEHOLDERS TO CONFIRM BEFORE LAUNCH: the Starter and Growth prices, every usage limit and the per-plan feature
// allocation are proposals, not decided business terms. Plan names follow the ones already used on the site.
// `annualDiscountPercent` is 20 (annual billing shows "Save 20%"); set it to 0 to stop advertising a discount.

export const billing = {
  symbol: "$",
  // Annual billing discount shown as "Save X%". Set to 0 to hide the badge and the discount.
  annualDiscountPercent: 20,
  periods: [
    { id: "monthly", label: "Monthly" },
    { id: "annual", label: "Annual" }
  ],
  // Display currencies. Prices are defined in USD; other currencies are USD x `rate`, rounded to `round`.
  // PLACEHOLDER: the BDT rate is a proposal, not a decided price list. Confirm it before launch.
  currencies: [
    { id: "usd", label: "USD", symbol: "$", rate: 1, round: 0.01 },
    { id: "bdt", label: "BDT", symbol: "৳", rate: 120, round: 10 }
  ]
};

/** What the Free plan is: a trial. The length and the credits are set in the admin panel; change this line with them. */
export const FREE_TRIAL_NOTE = "7 days free trial — all features + 200 credits";

export const plans = [
  {
    id: "free",
    name: "Free",
    tagline: "Try every feature for 7 days.",
    monthlyPrice: 0,
    cta: { label: "Start free trial", href: authLinks.register },
    limits: { conversations: 100, teamMembers: 1, socialChannels: 1 },
    summary: "100 conversations / month · 1 team member",
    features: ["7 days free trial", "All features included", "200 AI credits", "Upgrade any time to keep them"]
  },
  {
    id: "starter",
    name: "Starter",
    tagline: "For small teams getting organized.",
    monthlyPrice: 29,
    cta: { label: "Get started", href: `${authLinks.register}?plan=starter` },
    limits: { conversations: 1000, teamMembers: 3, socialChannels: 3 },
    summary: "1,000 conversations / month · 3 team members",
    featuresIntro: "Everything in Free, plus:",
    features: ["Facebook, Instagram and WhatsApp", "Suggested replies", "Auto-replies and handover rules", "Basic automation", "Conversation assignment"]
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For teams scaling customer conversations.",
    monthlyPrice: 79,
    popular: true,
    cta: { label: "Get started", href: `${authLinks.register}?plan=growth` },
    limits: { conversations: 5000, teamMembers: 10, socialChannels: 3 },
    summary: "5,000 conversations / month · 10 team members",
    featuresIntro: "Everything in Starter, plus:",
    features: ["Conversation summaries and intent detection", "Workflow automation", "Lead management", "Analytics dashboard", "Roles and permissions", "Priority support"]
  },
  {
    id: "accelerate",
    name: "Accelerate",
    tagline: "For high-performing teams with advanced needs.",
    monthlyPrice: 149,
    cta: { label: "Get started", href: `${authLinks.register}?plan=accelerate` },
    limits: { conversations: 10000, teamMembers: 20, socialChannels: 3 },
    summary: "10,000 conversations / month · 20 team members",
    featuresIntro: "Everything in Growth, plus:",
    features: ["Custom integrations", "Advanced controls", "Custom onboarding", "Dedicated support"]
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For larger teams and custom requirements.",
    monthlyPrice: null,
    priceLabel: "Custom",
    priceNote: "Priced around your requirements",
    cta: { label: "Talk to sales", href: "/contact?topic=enterprise" },
    limits: { conversations: null, teamMembers: null, socialChannels: 3 },
    summary: "Usage and team size set around your needs",
    featuresIntro: "Everything in Growth, plus:",
    features: ["Custom usage and team size", "Custom integrations", "Advanced controls", "Custom onboarding", "Dedicated support"]
  }
];

export const enterprisePlan = plans.find(plan => plan.id === "enterprise");

// Single entry point for everything the pricing UI renders. It is synchronous and static today; when the admin
// panel / API is connected, replace this function's body (or make it async) and the components keep working
// unchanged, because they read only from this object.
export function getPricingConfig() {
  return {
    billing,
    hero: pricingHero,
    plans,
    enterprisePlan,
    includedInAll,
    enterprise
  };
}

export function formatPrice(amount, config = billing) {
  return `${config.symbol}${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}

// Formats a USD amount in the chosen display currency, e.g. formatMoney(29, "bdt") -> "৳3,480".
export function formatMoney(amount, currencyId = "usd", config = billing) {
  const currency = config.currencies.find(item => item.id === currencyId) ?? config.currencies[0];
  const converted = Math.round((amount * currency.rate) / currency.round) * currency.round;
  const text = Number.isInteger(converted) ? converted.toLocaleString("en-US") : converted.toFixed(2);
  return `${currency.symbol}${text}`;
}

// The currency the page opens in, used wherever there is no currency switch.
export function defaultCurrency(config = billing) {
  return (config.currencies.find(item => item.id === "bdt") ?? config.currencies[0]).id;
}

// A price in the chosen currency, rounded as it is shown and charged.
export function shownAmount(amount, currencyId = "usd", config = billing) {
  const currency = config.currencies.find(item => item.id === currencyId) ?? config.currencies[0];
  return Math.round((amount * currency.rate) / currency.round) * currency.round;
}

// What a year costs: twelve of the monthly price as shown, which is what the API charges (`plan-pricing.ts`).
export function formatYearly(perMonth, currencyId = "usd", config = billing) {
  const currency = config.currencies.find(item => item.id === currencyId) ?? config.currencies[0];
  return formatMoney((shownAmount(perMonth, currencyId, config) * 12) / currency.rate, currencyId, config);
}

// What the plan's own discount takes off each month, as the difference between the two prices on the card.
export function formatSaving(price, currencyId = "usd", config = billing) {
  const currency = config.currencies.find(item => item.id === currencyId) ?? config.currencies[0];
  return formatMoney((shownAmount(price.original, currencyId, config) - shownAmount(price.perMonth, currencyId, config)) / currency.rate, currencyId, config);
}

export function formatNumber(value) {
  return value === null ? "Custom" : value.toLocaleString("en-US");
}

// True while a plan's own discount (set in the admin panel) is in force. The API only sends one that is, but the
// end date is checked here as well in case the page was built a while ago.
export function activeDiscount(plan, now = Date.now()) {
  const discount = plan.discount;
  if (!discount || !(discount.percent > 0) || plan.monthlyPrice === null || plan.monthlyPrice === 0) return null;
  return discount.endsAt && new Date(discount.endsAt).getTime() <= now ? null : discount;
}

// Returns { perMonth, yearly, original } for the billing period, or null for custom-priced plans. `original` is the
// price without the plan's own discount (null when there is none), so a card can show it struck through.
export function getPlanPrice(plan, period, config = billing) {
  if (plan.monthlyPrice === null) return null;
  const annual = period === "annual" ? config.annualDiscountPercent / 100 : 0;
  const discount = activeDiscount(plan);
  const base = plan.monthlyPrice * (1 - annual);
  const perMonth = discount ? base * (1 - discount.percent / 100) : base;
  return { perMonth, yearly: perMonth * 12, original: discount ? base : null };
}

// Short price label for tables and summaries, e.g. "$0 for 7 days", "$29 / month" or "Custom".
export function getPriceLabel(plan, period = "monthly", config = billing) {
  const price = getPlanPrice(plan, period, config);
  if (!price) return plan.priceLabel;
  return plan.monthlyPrice === 0 ? `${formatMoney(0, defaultCurrency(config), config)} for 7 days` : `${formatMoney(price.perMonth, defaultCurrency(config), config)} / month`;
}

export const pricingHero = {
  eyebrow: "Pricing",
  titleLead: "Simple pricing that",
  titleHighlight: "grows with your business.",
  description: "Start free, pick the plan that fits your team today and upgrade as your customer conversations grow."
};

export const includedInAll = ["Unified inbox", "Website chat widget", "OrmiTech AI assistant", "Human takeover", "English and Bangla replies", "Customer profiles"];

const plan = id => plans.find(item => item.id === id);
const limitRow = (label, key) => ({ label, limitKey: key, values: Object.fromEntries(plans.map(item => [item.id, formatNumber(item.limits[key])])) });
// Accelerate matches Growth in every comparison row except these, where it adds the paid-tier extras.
const accelerateOverrides = { Support: "Dedicated", "Custom onboarding": true, "Custom integrations": true, "Advanced controls": true };
const row = (label, free, starter, growth, enterprise, hint) => ({ label, hint, values: { free, starter, growth, accelerate: label in accelerateOverrides ? accelerateOverrides[label] : growth, enterprise } });

export const comparison = [
  {
    id: "channels",
    label: "Channels and inbox",
    rows: [
      row("Unified inbox", true, true, true, true),
      row("Website chat widget", true, true, true, true),
      row("Facebook, Instagram and WhatsApp", "1 channel", "All three", "All three", "All three"),
      limitRow("Conversations per month", "conversations"),
      row("Customer profiles, tags and notes", true, true, true, true)
    ]
  },
  {
    id: "ai",
    label: "AI assistant",
    rows: [
      row("AI replies from your business knowledge", true, true, true, true, "Business information, FAQs, products and hours"),
      row("Reply in English, Bangla or both", true, true, true, true),
      row("Suggested replies", true, true, true, true),
      row("Conversation summaries", true, false, true, true),
      row("Intent detection", true, false, true, true)
    ]
  },
  {
    id: "automation",
    label: "Automation and handover",
    rows: [
      row("Human takeover", true, true, true, true),
      row("Auto-replies", true, true, true, true),
      row("Handover rules", true, true, true, true),
      row("Workflow automation", "Advanced", "Basic", "Advanced", "Advanced", "Routing, tags and team notifications"),
      row("Lead management", true, false, true, true)
    ]
  },
  {
    id: "team",
    label: "Team",
    rows: [limitRow("Team members", "teamMembers"), row("Conversation assignment", true, true, true, true), row("Roles and permissions", true, false, true, true)]
  },
  {
    id: "insights",
    label: "Insights",
    rows: [row("Order history on customer profiles", true, true, true, true), row("Analytics dashboard", true, false, true, true)]
  },
  {
    id: "support",
    label: "Support and setup",
    rows: [
      row("Documentation", true, true, true, true),
      row("Support", "Documentation", "Standard", "Priority", "Dedicated"),
      row("Custom onboarding", false, false, false, true),
      row("Custom integrations", false, false, false, true),
      row("Advanced controls", false, false, false, true)
    ]
  }
];

// Questions for the plan finder. The recommendation picks the first plan whose limits cover every answer.
export const planFinder = {
  questions: [
    {
      id: "team",
      label: "How big is your team?",
      options: [
        { id: "solo", label: "Just me", value: 1 },
        { id: "small", label: "2–3 people", value: 3 },
        { id: "medium", label: "4–10 people", value: 10 },
        { id: "large", label: "More than 10", value: Infinity }
      ]
    },
    {
      id: "conversations",
      label: "How many customer conversations do you handle each month?",
      options: [
        { id: "100", label: "Up to 100", value: 100 },
        { id: "1000", label: "Up to 1,000", value: 1000 },
        { id: "5000", label: "Up to 5,000", value: 5000 },
        { id: "more", label: "More than 5,000", value: Infinity }
      ]
    },
    {
      id: "socialChannels",
      label: "Which channels do you need?",
      options: [
        { id: "one", label: "Website chat + one social channel", value: 1 },
        { id: "all", label: "Facebook, Instagram, WhatsApp and website", value: 3 }
      ]
    },
    {
      id: "minPlan",
      label: "What else do you need?",
      options: [
        { id: "essentials", label: "Just the essentials", value: "free" },
        { id: "handover", label: "Auto-replies and handover rules", value: "starter" },
        { id: "automation", label: "Workflow automation, leads and analytics", value: "growth" },
        { id: "custom", label: "Custom integrations or dedicated support", value: "enterprise" }
      ]
    }
  ]
};

export function recommendPlan(answers, planList = plans) {
  const minimum = planList.findIndex(item => item.id === answers.minPlan);
  return (
    planList.find((item, index) => {
      if (index < minimum) return false;
      const { teamMembers, conversations, socialChannels } = item.limits;
      return (teamMembers == null || teamMembers >= answers.team) && (conversations == null || conversations >= answers.conversations) && (socialChannels ?? 0) >= answers.socialChannels;
    }) ?? planList.find(item => item.id === "enterprise") ?? enterprisePlan
  );
}

// The comparison table for a set of plans: the limit rows (conversations, team members) are worked out from the plans'
// own limits, so numbers edited in the admin panel show here too. Every other row is fixed content.
export function getComparison(planList = plans) {
  return comparison.map(category => ({
    ...category,
    rows: category.rows.map(item =>
      item.limitKey ? { ...item, values: Object.fromEntries(planList.map(entry => [entry.id, formatNumber(entry.limits[item.limitKey] ?? null)])) } : item
    )
  }));
}

export const value = {
  eyebrow: "What you get",
  title: "You’re not just paying for software.",
  description: "Every plan gives your business a better way to answer customers — and the paid plans add the automation and visibility to grow it."
};

export const impact = {
  eyebrow: "Business impact",
  title: "Less chasing messages. More growing the business.",
  description: "What changes for your team once every conversation runs through OrmiTech.",
  rows: [
    ["Replying from a separate app for every channel", "Every conversation in one shared inbox"],
    ["Typing the same answers again and again", "AI answers common questions from your business knowledge, day or night"],
    ["Enquiries forgotten once the chat ends", "Leads tracked from New to Converted"],
    ["No clear owner for a conversation", "Assignment and handover rules decide who responds"],
    ["Guessing what’s working", "Analytics on response time, AI replies and leads"]
  ]
};

export const enterprise = {
  eyebrow: "Enterprise",
  title: "Need more flexibility? Let’s build the right setup for your business.",
  description: "Enterprise pricing is shaped around your requirements — conversation volume, team size, integrations and how your operations run.",
  scope: ["Custom pricing", "Custom onboarding", "Usage that scales with you", "Custom integrations", "Dedicated support"],
  steps: [
    { title: "Tell us what you need", text: "Share your channels, volume, team and integration requirements." },
    { title: "We scope your setup", text: "Our team plans usage, onboarding and support around your business." },
    { title: "Get a custom proposal", text: "You receive pricing that matches the setup — nothing you don’t need." }
  ]
};

const free = plan("free");

// The FAQ quotes the Free plan's price and allowance, so it is built from whichever Free plan is current.
export const buildFaq = freePlan => ({
  eyebrow: "FAQ",
  title: "Pricing questions, answered",
  description: "Plans, billing, channels and Enterprise — what to know before you choose.",
  items: [
    {
      question: "Is there a free plan?",
      answer: `The Free plan is a 7-day free trial: ${formatPrice(freePlan.monthlyPrice ?? 0)}, with all features and 200 AI credits. After 7 days the features close until you choose a paid plan. You can still read your messages and reply yourself, and the AI keeps replying while your credits last.`
    },
    { question: "Can I upgrade later?", answer: "Yes. Start on any plan and move to a higher one when you need more channels, team members or conversations." },
    { question: "Do you offer monthly and annual billing?", answer: "Yes. Use the Monthly / Annual switch above the plans to see the price for each billing period." },
    {
      question: "What happens when I reach my plan limits?",
      answer: "Each plan includes a monthly conversation allowance and a number of team members. If you regularly need more, move to a higher plan or talk to us about Enterprise."
    },
    {
      question: "Which channels are supported?",
      answer: "Facebook, Instagram, WhatsApp and website chat. The free trial includes website chat plus one social or messaging channel; Starter and above include all of them."
    },
    {
      question: "Can I connect my website?",
      answer: "Yes, on every plan. Customize the chat widget in your dashboard, copy the installation code and add it to your site."
    },
    {
      question: "Does OrmiTech support WordPress?",
      answer: "Yes. Paste the installation code into your site’s header — through your theme’s custom code setting or a header & footer code plugin."
    },
    {
      question: "Can developers integrate OrmiTech with Next.js or React websites?",
      answer: "Yes. Add the installation code to the app’s root layout or HTML template — in Next.js, for example, with the Script component."
    },
    {
      question: "Can my team take over AI conversations?",
      answer: "Yes, on every plan. Starter and above also include handover rules that move conversations to your team automatically."
    },
    {
      question: "How does Enterprise pricing work?",
      answer: "Enterprise is priced around your requirements — conversation volume, team size, integrations, onboarding and support. Tell us what you need and we’ll put together a proposal."
    },
    { question: "Can I contact OrmiTech for a custom plan?", answer: "Yes. Use Talk to sales or the contact page, tell us about your business and our team will get back to you." }
  ]
});

export const faq = buildFaq(free);
