export const mvpDiscoveryOffer = {
  id: "mvp-discovery",
  title: "MVP development",
  summary:
    "A few limited MVPs are free while this offer is on. We agree the feature list before any work starts.",
  listedPrice: "₹3,999",
  listedUsd: "$42",
  introductoryPrice: "₹0",
  introductoryUsd: "$0",
  priceNote:
    "₹3,999 is the listed price of this limited MVP. A few of these developments are free while the offer is on. The feature list is agreed first, and a larger requirement is quoted separately. When the offer ends, the listed price applies again.",
  deliverables: [
    "A small working first version, limited to the features written down before we start.",
    "That feature list is the limit of the free offer and of the ₹3,999 (about $42) price.",
  ],
  excluded: [
    "Features beyond the agreed list",
    "Hosting, domains, and third-party or model costs",
    "Ongoing support after delivery",
    "A full product, or an open-ended team",
  ],
  eligibility: [
    "You can describe the product, who it is for, and the features the first version needs.",
    "A few introductory MVPs, one per company.",
    "For a new enquiry, not work already underway with miqode.",
    "We confirm the feature list in reply. Sending the form does not start the build.",
  ],
  href: "/start?intent=mvp-discovery",
  cta: "Develop your MVP",
} as const;

export const engagements = [
  {
    id: "mvp-starter",
    number: "01",
    title: "MVP development",
    shortTitle: "MVP development",
    card: "A small first version,\nfree while this offer is on.",
    priceLabel: mvpDiscoveryOffer.introductoryPrice,
    struckPrice: mvpDiscoveryOffer.listedPrice,
    priceKind: "intro" as const,
    usdNote: "Listed ₹3,999 (about $42)",
    priceHint: "Limited features, for now",
    includes: [
      "Feature list agreed first",
      "One introductory MVP per company",
      "Extra features quoted separately",
    ],
    action: mvpDiscoveryOffer.cta,
    problem:
      "The idea is real, and the first version has to stay small enough to build within a written feature list.",
    fit: "Founders who can describe the product, who it is for, and the features the first version needs.",
    receives: mvpDiscoveryOffer.deliverables,
    excluded: mvpDiscoveryOffer.excluded,
    pricing:
      "The listed price of this limited MVP is ₹3,999 (about $42). While the offer is on, a few of these developments are free. If the requirement is larger than the agreed feature list, we quote that difference before the extra work starts. When the offer ends, the listed price applies again.",
    next: {
      label: mvpDiscoveryOffer.cta,
      href: mvpDiscoveryOffer.href,
      analytics: "mvp_offer_cta",
    },
  },
  {
    id: "fixed-scope",
    number: "02",
    title: "Fixed-scope engineering",
    shortTitle: "Fixed scope",
    card: "One feature, integration, or API, with the outcome written down.",
    priceLabel: "₹1,50,000",
    priceKind: "from" as const,
    usdNote: "About $1,579",
    priceHint: "One defined piece, on a system we can inspect.",
    includes: [
      "Scope and price in writing",
      "The agreed feature or integration",
      "Changes quoted before they start",
    ],
    action: "Scope this work",
    problem:
      "You need one piece finished, not an open-ended team.",
    fit: "A feature, integration, tool, or API that can be described before work starts.",
    receives: [
      "A written scope, a price, and a definition of done before work starts.",
      "The agreed feature, integration, tool, or API.",
      "A handover of what was built, within that scope.",
    ],
    excluded: [
      "Work beyond the written scope",
      "A full product, a new design system, or an open-ended backlog",
      "Hosting and third-party subscriptions, unless the scope includes them",
      "Ongoing support after handover, unless the proposal includes it",
    ],
    pricing:
      "Starts from ₹1,50,000 (about $1,579) when the work is one feature, one integration, or one API, on a system we can inspect, with the outcome written down first. Several user roles, billing, a new data model, or a product that does not exist yet is quoted above this. The proposal is the price.",
    next: {
      label: "Scope this work",
      href: "/start?intent=fixed-scope",
      analytics: "pricing_cta",
    },
  },
  {
    id: "dedicated-capacity",
    number: "03",
    title: "Engineering partnership",
    shortTitle: "Engineering",
    card: "Monthly capacity for a product team or an agency.",
    priceLabel: "₹1,50,000",
    priceKind: "from" as const,
    usdNote: "About $1,579",
    priceHint: "Per month, for one mid-level engineer.",
    includes: [
      "One engineer, agreed days",
      "A written split of ownership",
      "At least one month",
    ],
    action: "Request capacity",
    problem:
      "The roadmap is moving and the team needs more delivery capacity.",
    fit: "Product teams and agencies that can say which skills they need and who accepts the work.",
    receives: [
      "One mid-level engineer on your work, for the days agreed in writing.",
      "A named split: who specifies the work, who reviews it, and who accepts it.",
      "A monthly check on what shipped and what moves next.",
    ],
    excluded: [
      "A whole team, a tech lead, or a specialist seat at this rate",
      "Unlimited requests, or ownership of your roadmap",
      "Hiring, line management, or an on-call rota, unless agreed",
      "Hosting, licences, and third-party usage",
    ],
    pricing:
      "₹1,50,000 (about $1,579) per month is the starting rate for one mid-level engineer, for at least one month. It is not a team price. Senior, AI, or infrastructure work is quoted from the skills you need. Availability, notice, and what happens at the end of the month are in the proposal.",
    next: {
      label: "Request capacity",
      href: "/start?intent=capacity",
      analytics: "pricing_cta",
    },
  },
  {
    id: "ai-workflow",
    number: "04",
    title: "AI integration",
    shortTitle: "AI workflow",
    card: "One business workflow, with a way to judge the result.",
    priceLabel: "₹2,00,000",
    priceKind: "from" as const,
    usdNote: "About $2,105",
    priceHint: "Implementation. Model bills stay separate.",
    includes: [
      "One workflow, written down",
      "One main system it touches",
      "A test of the main path",
    ],
    action: "Scope a workflow",
    problem:
      "A workflow already exists, and it needs a defined AI capability.",
    fit: "Teams that can name the workflow, the data, and what a good result looks like.",
    receives: [
      "The workflow written down, including what the system must not do.",
      "Implementation against one main system.",
      "A written check of the main path, and a handover of how it runs.",
    ],
    excluded: [
      "A second system, a private data platform, or a security review, unless scoped",
      "Model, API, and hosting bills, unless the proposal includes them",
      "Ongoing tuning, monitoring, or a support retainer",
      "A guarantee about model accuracy",
    ],
    pricing:
      "Starts from ₹2,00,000 (about $2,105) for one workflow, one main integration, a way to tell a good result from a bad one, and a deployment you can run. More systems, private data, or a security review moves the price. This fee is the implementation. Model, API, and hosting costs are identified separately.",
    next: {
      label: "Scope a workflow",
      href: "/start?intent=ai",
      analytics: "pricing_cta",
    },
  },
] as const;

export const quoteSteps = [
  {
    title: "You describe the outcome",
    text: "The product or workflow, who it is for, and any system it already has to work with.",
  },
  {
    title: "We write the boundary",
    text: "What is in, what is out, and what we still need to know before a price is fair.",
  },
  {
    title: "The proposal states the terms",
    text: "The price, how payment is split, and what is handed over. Work starts after that is agreed.",
  },
  {
    title: "A new requirement is priced first",
    text: "Something outside the written scope changes the price and the timeline. We agree that before the extra work starts.",
  },
] as const;

export const pricingFaqs = [
  {
    question: "What does the written scope cover?",
    answer:
      "The proposal lists the deliverables, what is out of scope, and how you will know the work is done. The price matches that list. A conversation is not the scope.",
  },
  {
    question: "Who owns the work?",
    answer:
      "Ownership and handover are set in the project agreement, including the code, accounts, and access created for the work. The page does not replace that agreement.",
  },
  {
    question: "How does payment work?",
    answer:
      "Milestones, or the monthly rate and its notice period, are written in the proposal. We do not publish a single payment schedule, because a plan, a feature, and a monthly seat are not billed the same way.",
  },
  {
    question: "What if we need a change?",
    answer:
      "A change inside the written scope is part of the work. A new requirement is estimated and agreed before it starts, and it can move the date.",
  },
  {
    question: "Is maintenance included?",
    answer:
      "Maintenance, monitoring, and support after handover are included only when the proposal says so. Otherwise they are a separate engagement.",
  },
  {
    question: "Who pays for hosting and model usage?",
    answer:
      "Hosting, domains, third-party subscriptions, and model or API usage are identified separately unless the proposal includes them. Those bills can continue after our work ends.",
  },
] as const;
