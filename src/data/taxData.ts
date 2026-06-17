/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TeamMember, ServiceDetail, CaseStudy, Review, BlogPost, FAQItem } from "../types";

export const FIRM_INFO = {
  name: "Jack Kapphahn Roadrunner Tax",
  tagline: "Accurate Tax Filing. Strategic Tax Planning. Trusted Representation.",
  address: "1515 Pine Tree Rd, Longview, TX 75604, United States",
  phone: "+19037594700",
  email: "office@roadrunnertax.com",
  hours: {
    weekdays: "8:00 AM - 6:00 PM",
    saturday: "9:00 AM - 3:00 PM (Tax Season Only)",
    sunday: "Closed",
  },
  established: "1998",
  mission: "To deliver high-precision tax preparation, forward-looking tax reduction strategies, and relentless IRS representation that secure our clients' hard-earned wealth and provide ultimate peace of mind.",
  values: [
    {
      title: "Unyielding Accuracy",
      description: "We verify micro-details to protect your filings and ensure absolute compliance with federal and Texas codes."
    },
    {
      title: "Strategic Aggression",
      description: "We ethically pursue every single deduction, credit, and loophole the tax code allows to minimize your liability."
    },
    {
      title: "Relentless Advocacy",
      description: "When the IRS sends an audit notice or back-tax letters, we stand firmly between you and the agency as your legal representative."
    },
    {
      title: "Longview Community First",
      description: "As a trusted East Texas establishment, we back our local business owners, contractors, and families."
    }
  ]
};

export const SERVICES: ServiceDetail[] = [
  {
    id: "individual-tax",
    title: "Individual Tax Preparation",
    tagline: "Maximize your refund and protect your financial future.",
    shortDescription: "Form 1040 filings for single filers, families, high-net-worth investors, and military personnel.",
    longDescription: "Our individual tax preparation service is far more than matching numbers to boxes. We perform an exhaustive audit checklist to uncover missed deductions, optimize filing status, model passive investment gains, and map child and education tax credits. Designed for simple and hyper-complex state/federal filing requirements.",
    iconName: "User",
    bulletPoints: [
      "Custom optimization for high-net-worth individuals",
      "Itemized deduction maximize analyses (Schedule A)",
      "Multi-state filing and foreign asset declarations (FBAR)",
      "Cryptocurrency, capital gains, and real estate Schedule D filings"
    ],
    faqs: [
      { question: "What is the standard deduction vs. itemizing?", answer: "The standard deduction is a fixed dollar amount that reduces your taxable income, based on your filing status. Itemizing allows you to list specific deductions (like mortgage interest, charity, medical bills) on Schedule A, which makes sense if the sum exceeds the standard deduction." },
      { question: "How long does it take to receive my refund?", answer: "The IRS typically issues refunds in less than 21 calendar days when you e-file and select direct deposit, though complex returns can require additional security screening." }
    ],
    route: "individual-prep"
  },
  {
    id: "business-tax",
    title: "Business Tax Preparation",
    tagline: "Bulletproof corporate filings with robust tax insulation.",
    shortDescription: "Precision tax preparation and compliance for S-Corps (1120S), partnerships (1065), LLCs, and C-Corps (1120).",
    longDescription: "We specialize in structured tax returns that satisfy state and federal regulators while retaining capital in your balance sheet. Our business tax experts handle depreciation tables, inventory modeling, QBI (Qualified Business Income) limits, and state franchise filings for Texas businesses.",
    iconName: "Briefcase",
    bulletPoints: [
      "Expert preparation of Form 1120, 1120S, 1065, and Schedule C",
      "Section 179 and bonus depreciation schedules",
      "Qualified Business Income (QBI) deduction maximization",
      "Texas Franchise Tax reports and multi-state allocation"
    ],
    faqs: [
      { question: "Can I write off my vehicle expenses?", answer: "Yes, you can deduct vehicle expenses using either the Standard Mileage Rate or the Actual Expense Method. You must maintain strict mileage logs detailed with dates, business destinations, and purposes." },
      { question: "What is the Section 179 deduction?", answer: "Section 179 allows businesses to deduct the full purchase price of qualifying equipment or software purchased or financed during the tax year, rather than depreciating it over several years." }
    ],
    route: "business-prep"
  },
  {
    id: "tax-planning",
    title: "Strategic Tax Planning",
    tagline: "Don't just report your taxes. Proactively control them.",
    shortDescription: "Year-round advisory services designed to insulate assets and systematically slash future tax burdens.",
    longDescription: "Real tax savings are created between April and December, not when filing in April. We consult with you throughout the fiscal year to structure corporate entities, optimize retirement contributions, time capital asset acquisitions, defer income, and structure transactions in advance of the deadline.",
    iconName: "TrendingUp",
    bulletPoints: [
      "Year-round legal tax avoidance and mitigation structural planning",
      "S-Corp salary-to-dividend optimization structures",
      "Optimized retirement contributions (Solo 401k, SEP-IRA, Backdoor Roth)",
      "Deferred tax planning on real estate (Section 1031 exchanges)"
    ],
    faqs: [
      { question: "Why do I need tax planning if I already file on time?", answer: "Filing is retrospective. Tax planning is prospective. Planning allows you to legally alter your financial operations before the tax year ends to guarantee lowest legal taxation." },
      { question: "At what income level should an LLC consider S-Corp tax status?", answer: "Generally, once a single-member LLC reaches approximately $50,000 to $60,000 in net self-employment earnings, converting to an S-Corp can save thousands of dollars annually on self-employment taxes." }
    ],
    route: "tax-planning"
  },
  {
    id: "tax-resolution",
    title: "Tax Resolution & IRS Debt Settlement",
    tagline: "Settle your back taxes, remove levies, and end IRS fear.",
    shortDescription: "Aggressive guidance on Installment Agreements, Offers in Compromise, and penalty abatement.",
    longDescription: "If you owe back taxes or have unfiled tax returns, the IRS possesses aggressive collection powers. We act as your buffer. We represent you in front of the agency to negotiate repayment structures, submit Offers in Compromise to settle taxes for a fraction of what is owed, or file currently-not-collectible requests.",
    iconName: "ShieldAlert",
    bulletPoints: [
      "Offers in Compromise (OIC) debt settlement submissions",
      "IRS Installment Agreements and structured payment programs",
      "Penalty Abatement requests under direct 'First-Time Abate' rules",
      "Lien clearance and wage garnishment releases"
    ],
    faqs: [
      { question: "What is an Offer in Compromise (OIC)?", answer: "An Offer in Compromise is an IRS program that allows qualifying taxpayers with severe financial distress to settle their entire tax liability for a lower, single, lump-sum payout." },
      { question: "Will the IRS garnish my wages?", answer: "Yes, if tax debts are ignored, the IRS can issue continuous wage levies to take a significant portion of your paycheck. Engaging an EA or CPA halts active levies while we negotiate a resolution." }
    ],
    route: "tax-resolution"
  },
  {
    id: "irs-audit",
    title: "IRS Audit Assistance & Team Representation",
    tagline: "Professional backup in front of IRS auditors.",
    shortDescription: "Complete audit defense, documentation restructuring, and representation by qualified Enrolled Agents.",
    longDescription: "Never face an IRS auditor alone or speak to them directly. We manage all audit communications, formulate legal responses, structure and compile supporting documentation, and argue tax-code precedents in IRS hearings to defend your claims and avoid catastrophic adjustments.",
    iconName: "Scale",
    bulletPoints: [
      "Direct power-of-attorney representation (IRS Form 2848)",
      "Audit documentation reconstruction and evidence audit packages",
      "Defense against standard mail-based audits and field audits",
      "IRS Office of Appeals formal reviews and filings"
    ],
    faqs: [
      { question: "What should I do if I get a CP2000 or Audit Notice?", answer: "First: stay calm. Second: do not contact the IRS directly because any statements you make can be used against you. Contact our office immediately. We will take over representation and review the IRS calculations." },
      { question: "How far back can the IRS audit my tax returns?", answer: "Typically, the IRS can audit returns filed within the last three years. However, if they identify a substantial error (such as understating income by 25%), the limit extends to six years, and there is no limit if fraud is suspected or no return was filed." }
    ],
    route: "audit-assistance"
  },
  {
    id: "payroll-tax",
    title: "Payroll Tax Services & Compliance",
    tagline: "Flawless employee tax withholding and corporate filings.",
    shortDescription: "Forms 941, 940, Texas Workforce Commission filing, and independent contractor 1099 compliance.",
    longDescription: "Unpaid or miscalculated payroll taxes attract the harshest penalties from federal authorities, including personal liability for business owners. We run rigorous employee tax reporting, coordinate quarterly payroll reports, and manage subcontractor categorization to insulate your company.",
    iconName: "FileCheck2",
    bulletPoints: [
      "Federal Quarterly Form 941 and Annual Form 940 preparation",
      "Federal Unemployment (FUTA) and Texas State Unemployment (SUTA) compliance",
      "Automated W-2 and 1099 filing and distribution",
      "Trust Fund Recovery Penalty defense guidance"
    ],
    faqs: [
      { question: "What is the Trust Fund Recovery Penalty?", answer: "It is a severe IRS penalty that allows the agency to hold business owners or key decision makers personally, individually liable for unpaid employee income and payroll taxes held in trust." },
      { question: "How do I classify a worker as a 1099 vs W-2 form?", answer: "The IRS reviews the degree of control (behavioral, financial, and relational) you wield over the worker. Independent contractors (1099) dictate their own schedule and how they work, utilizing their own tools." }
    ],
    route: "payroll-services"
  },
  {
    id: "self-employed",
    title: "Self-Employed & 1099 Tax Optimization",
    tagline: "Insulate your gig-economy and freelance revenue.",
    shortDescription: "Deduction mapping, dynamic expense allocations, and estimated tax schedules for freelancers.",
    longDescription: "For freelancers, Realtors, and gig professionals, self-employment tax (15.3%) can consume a massive portion of profits. We build systems to categorize write-offs, organize home office tax deductions, analyze vehicle write-off methods, and determine your quarterly estimated tax payments.",
    iconName: "Laptop",
    bulletPoints: [
      "Calculated quarterly pre-payments to eliminate IRS interest penalties",
      "Proportional vehicle write-offs and home office deductions mapping",
      "Schedule C optimization to reduce self-employment tax pressure",
      "Advisory on healthcare deduction and solo retirement accounts"
    ],
    faqs: [
      { question: "Am I required to pay quarterly estimated taxes?", answer: "If you expect to owe $1,000 or more in federal taxes when your return is filed, you are required to make quarterly estimated tax payments on April 15, June 15, September 15, and January 15." },
      { question: "What qualifies as a home office tax deduction?", answer: "To qualify, the space in your home must be used exclusively and regularly as your principal place of business or for meeting clients. It cannot be used for any personal purposes." }
    ],
    route: "self-employed"
  },
  {
    id: "small-business",
    title: "Small Business Accounting Advisory",
    tagline: "Corporate structure selection and ongoing tax protection.",
    shortDescription: "Entity formation optimization, tax health checks, and bookkeeping structures for Texas business startups.",
    longDescription: "A great tax return begins with highly structured books. Our accounting advisory services guide East Texas startups to select the correct business structure (Sole Proprietorship vs. LLC vs. S-Corp), establish clean ledger accounts, and audit financial trends for optimal tax resilience.",
    iconName: "Network",
    bulletPoints: [
      "Strategic LLC vs. S-Corp entity selection advisory",
      "Quarterly ledger health checks to prevent filing bottlenecks",
      "Deduction-centered bookkeeping policies structure",
      "Corporate tax planning for startup hardware depreciation and R&D"
    ],
    faqs: [
      { question: "What is the best business structure for a new startup?", answer: "For many, an LLC is the ideal starting point due to its simplicity, liability insulation, and flexible taxation options. We model your expected profits to advise on when to make an S-Corp election." },
      { question: "Can I deduct startup costs?", answer: "Yes, you can deduct up to $5,000 of organizational costs and $5,000 of startup costs in the first year of business, provided your total startup expenses do not exceed $50,000." }
    ],
    route: "small-business-accounting"
  }
];

export const TEAM: TeamMember[] = [
  {
    id: "jack-kapphahn",
    name: "Jack Kapphahn, EA",
    role: "Founder & Senior Tax Strategist",
    certifications: ["Enrolled Agent (IRS)", "NTPI Fellow", "Texas Society of Enrolled Agents"],
    experienceYears: 28,
    expertise: ["High-Net-Worth Individuals", "Strategic Tax Reduction Plans", "IRS Combat Representation"],
    bio: "Jack Kapphahn founded Roadrunner Tax in 1998 with a simple goal: to protect East Texas residents and business owners from overbearing tax compliance. As an Enrolled Agent (EA) fully credentialed by the federal government, Jack holds unlimited representation rights before the IRS. He combines rigorous, deep tax-code comprehension with practical, tough negotiation defense tactics.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=450",
    email: "jack@roadrunnertax.com"
  },
  {
    id: "melissa-andrews",
    name: "Melissa Andrews, CPA",
    role: "Senior Director of Business Taxation",
    certifications: ["Certified Public Accountant (Texas)", "American Institute of CPAs (AICPA)", "Texas Society of CPAs"],
    experienceYears: 18,
    expertise: ["S-Corporation & LLC Restructuring", "Multi-State Apportionment", "Texas Franchise Filing"],
    bio: "Melissa is in charge of our commercial and corporate filing team. Formerly a senior corporate accountant for a major Texas energy consultant, she holds an unwavering eye for operational balance sheets. Melissa ensures S-Corps, LLCs, and multi-state conglomerates in Longview retain maximum earning capital utilizing rigorous asset shielding strategy.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=450",
    email: "melissa@roadrunnertax.com"
  },
  {
    id: "marcus-lopez",
    name: "Marcus Lopez, EA",
    role: "Lead Advocate - Tax Resolution & Audits",
    certifications: ["Enrolled Agent (IRS)", "Former IRS Revenue Officer", "ASTPS Member"],
    experienceYears: 15,
    expertise: ["Offers in Compromise", "IRS Levy & Lien Releases", "Audit Defenses"],
    bio: "Marcus worked as an IRS Revenue Officer for seven years before joining the private bar. He knows exactly how the IRS structures collection algorithms, audits, and asset seizures. This inside perspective allows. him to write highly effective Offers in Compromise and penalty abatements that achieve resolution quickly.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=450",
    email: "marcus@roadrunnertax.com"
  },
  {
    id: "sarah-jenkins",
    name: "Sarah Jenkins",
    role: "Senior Accountant & Payroll Coordinator",
    certifications: ["Certified Payroll Specialist", "QuickBooks ProAdvisor"],
    experienceYears: 11,
    expertise: ["Quarterly Business Ledgers", "Commercial Payroll Taxes", "Subcontractor Compliance"],
    bio: "Sarah keeps business operations running smoothly year-round. Operating as our Lead Bookkeeping strategist and QuickBooks advisor, she interfaces directly with business clients in East Texas to construct tax-ready monthly balance chains, coordinate quarterly Forms 941, and safeguard employer compliance.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=450",
    email: "sarah@roadrunnertax.com"
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-1",
    title: "IRS Back-Tax Settlement Saving $114,000",
    category: "Tax Resolution & Offers in Compromise",
    challenge: "A Longview oilfield consultant had unfiled federal returns spanning 4 years, resulting in a staggering IRS collection assessment of $132,000 in backup taxes, penalties, and compounding interest, leading to an active levy on his accounts.",
    solution: "Marcus Lopez, EA, took over representing the client within 24 hours. He worked rapidly to reconcile and file correct returns for all missing years, neutralizing the default assessments. He then submitted a formal Offer in Compromise detailing low-income asset capabilities.",
    outcome: "The IRS accepted a settlement in full of $18,000, saving the client $114,000. All active garnishments were vacated, and the client resumed compliant Texas filing with completely rehabilitated status."
  },
  {
    id: "cs-2",
    title: "S-Corp Re-characterization Saves Local Construction Firm $24,500 Annually",
    category: "Strategic Tax Planning",
    challenge: "An East Texas construction firm styled as a sole-member LLC was earning $220,000 in net profit. The owner was paying self-employment tax on the entire pool, leading to massive annual taxes.",
    solution: "Melissa Andrews, CPA, conducted an optimization analysis. She initiated a late S-Corp election for the business and structured an elegant compensation plan split cleanly between reasonable wages (W-2) and corporate shareholder distributions.",
    outcome: "Under the new structure, self-employment tax was applied only to the wages, saving the firm owner $24,500 in taxes in the first year alone, while installing robust retirement funding rails."
  },
  {
    id: "cs-3",
    title: "Defending a High-Profile Dental Practice During an Active IRS Mail Audit",
    category: "Audit Representation",
    challenge: "A Local specialized dental office received an IRS CP2000 notice challenging $73,000 of business expense deductions, claiming a mismatch between invoices and commercial credit columns.",
    solution: "Jack Kapphahn, EA, launched defense. He immediately filed Form 2848 Power of Attorney to restrict auditor interaction. He rebuilt the financial logs, matched invoice statements to the General Ledger, and compiled a comprehensive proof of claims package.",
    outcome: "The IRS concluded the audited return with 'No Adjustments' found. All $73,000 in write-offs were successfully defended, requiring zero penalties or extra payments from the dentist."
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Gary Rutherford",
    role: "President, East Texas Oilfields Logistics",
    rating: 5,
    text: "Jack and his staff are absolute life-savers. We had audit papers that were throwing us for a loop. Jack took over communication with the IRS, did the heavy lifting, and handled everything with total professionalism. There's no one else in Longview I would trust with my commercial taxes.",
    date: "March 12, 2026",
    verified: true
  },
  {
    id: "rev-2",
    author: "Elena Vasquez",
    role: "Founder, Vasquez Landscaping Solutions LLC",
    rating: 5,
    text: "Converting our LLC taxes to an S-Corp on Melissa's recommendation saved us over twenty thousand dollars this past tax year. The bookkeeping advisory they provide is clear, easy, and invaluable. Outstanding team!",
    date: "April 18, 2026",
    verified: true
  },
  {
    id: "rev-3",
    author: "Dr. Ryan Vance, DDS",
    role: "Vance Dental Care, Longview",
    rating: 5,
    text: "I was randomly audited and in a complete panic. Marcus Lopez told me to take a breath and let him handle it. Truly incredible representation—he met with the IRS reps, answered their points, and won a zero-adjustment closing. It was worth every single dollar.",
    date: "May 2, 2026",
    verified: true
  },
  {
    id: "rev-4",
    author: "Clara Simmons",
    role: "Independent Broker / Consultant",
    rating: 5,
    text: "As a self-employed contractor, keeping track of write-offs and paying estimated taxes was a constant headache. Roadrunner Tax handles my filings, organizes my schedules, and optimizes my write-offs. Highly responsive and local!",
    date: "February 24, 2026",
    verified: true
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "The Comprehensive Small Business Tax Filing Checklist for Texas LLCs",
    slug: "texas-llc-small-business-tax-checklist",
    category: "Small Business Taxes",
    excerpt: "Avoid IRS penalty traps and state-level franchise defaults with our definitive filing guide tailored specifically for Texas LLCs.",
    content: "Operating a successful LLC in Texas is a point of pride, but navigating the dual filing deadlines of federal tax and state franchise reporting can be complex. In this guides, our senior financial team lays out the complete list of dates and forms required:\n\n### 1. Federal Filing forms\nRegardless of whether your LLC is characterized as a sole proprietorship, partnership, or corporation, you must coordinate:\n- **Schedule C**: Injected into Form 1040 for Sole Members.\n- **Form 1065**: Required for Partnerships due March 15.\n- **Form 1120S**: Required for electing S-Corporations due March 15.\n\n### 2. The Texas Franchise Tax Report\nEvery legal entity registered in Texas must file a Franchise Tax Report with the Texas Comptroller by May 15. Although small businesses earning under $2.47 million in total revenue are exempt from paying Franchise Tax under the current rules, you **MUST** still file a 'No Tax Due Information Report'. Failure to file can result in the loss of corporate standing and your legal protection.\n\n### 3. Key Bookkeeping Checklists\n- Reconcile corporate bank and credit cards to zero on December 31.\n- Separate all distributions and personal withdrawals from standard operations.\n- Maintain absolute mileage logs detailing trip date, purpose, and total miles.",
    date: "June 4, 2026",
    readTime: "6 min read",
    author: "Melissa Andrews, CPA",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400&h=250"
  },
  {
    id: "blog-2",
    title: "S-Corp Salaries: Avoid 'Reasonable Compensation' Red Flags From the IRS",
    slug: "scorp-reasonable-compensation-salary-red-flags",
    category: "Tax Planning",
    excerpt: "Find the sweet spot between dividend tax savings and W-2 payroll limits to insulate your S-Corp from costly IRS audits.",
    content: "One of the greatest tax reduction strategies for self-employed entities is electing S-Corp status to limit self-employment tax. However, this structure requires business owners who operate inside the firm to pay themselves a 'reasonable salary' declared via W-2 payroll before taking standard equity distributions.\n\n### Why the IRS Audits S-Corp Split Distributions\nDividends and distributions are exempt from the 15.3% self-employment tax. If an owner sets their salary to $0, taking the entire LLC profit as distributions, the IRS will retroactively re-characterize all distributions as wages, applying severe penalties and late payroll interest fees.\n\n### How to Establish a Reasonable Salary\nTo verify objective wages, we use the 'Multi-Factor' test utilized by tax courts:\n- **Market Comparisons**: What does a similar position earn in East Texas for your specific workload?\n- **Owner Experience**: Your certifications, years in the sector, and specialized duties.\n- **Commercial revenue**: The total volume of business earnings generated directly by your labor.\n\nWorking with an EA or CPA guarantees you file with verified, defendable salary metrics that survive IRS compliance challenges.",
    date: "May 15, 2026",
    readTime: "5 min read",
    author: "Jack Kapphahn, EA",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400&h=250"
  },
  {
    id: "blog-3",
    title: "Understanding IRS Notices: How to Respond to Letter CP2000 and Mail Audits",
    slug: "understanding-irs-notice-cp2000-response",
    category: "IRS Updates",
    excerpt: "Received an automated IRS tax bill or mismatch warning? Learn how the agency operates and why you should never ignore compliance letters.",
    content: "Receiving a legal envelope sealed with an IRS insignia can look intimidating, but understanding the system allows you to handle it with absolute composure.\n\n### What is IRS notice CP2000?\nNotice CP2000 is an automated document produced by the IRS computer network (AUR - Automated Underreporter). It is generated when your tax return does not match income records reported directly by banks, employers, or clients (W-2s, 1099s, or K-1 forms).\n\n### Key CP2000 Mistakes to Avoid\n1. **Do not immediately pay the proposed bill**: The CP2000 is a proposal, not a final assessment. The IRS calculations frequently miss your offset deductions or base-cost calculations, which of course significantly inflates what they claim you owe.\n2. **Do not ignore the response window**: Ignoring the letter will trigger an automated 'Notice of Deficiency' (90-day warning letter), leaving you with few resolution pathways outside of formal Tax Court.\n3. **Do not reply directly without representation**: Any disclosures or records you supply can be cross-examined. Have an Enrolled Agent evaluate the letter first.",
    date: "April 1, 2026",
    readTime: "7 min read",
    author: "Marcus Lopez, EA",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=400&h=250"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What documents do I need to supply to prepare my individual taxes?",
    answer: "You must provide proof of identification, income records (W-2, 1099-NEC, 1099-MISC, K-1s), investment profit reports (1099-B, crypto exchange spreadsheets), banking ledger values for home mortgage interest (Form 1098), real estate property assessment records, and medical or charitable spreadsheets if you plan to itemize deductions.",
    category: "Individual Filing"
  },
  {
    id: "faq-2",
    question: "How long does a professional tax preparation session take?",
    answer: "For common returns, once our staff receives all complete paperwork and files via e-form, we hold a final sign-off dashboard within 3 to 5 business days. Extremely complex returns spanning foreign companies or LLC distributions can require 10 to 14 days of strategic adjustment.",
    category: "Timelines"
  },
  {
    id: "faq-3",
    question: "Can an Enrolled Agent (EA) represent me in state and federal tax audits?",
    answer: "Yes, absolutely! Enrolled Agents are elite tax professionals authorized directly by the US Department of the Treasury. EAs hold unrestricted practice rights before the IRS, meaning they can represent any taxpayer across any state on audit, collection, or billing hearings, exactly like a CPAs or tax lawyers.",
    category: "Representation"
  },
  {
    id: "faq-4",
    question: "I owe back taxes that I cannot pay now. What options do I have?",
    answer: "Do not delay filing. Rest assured there are excellent, compliant resolution programs available. We can guide you to secure standard installment repayment programs (giving you 72 months to clear debt), apply for Currently Not Collectible status if you have high severe fiscal hardships, or craft an Offer in Compromise to settle the debt completely for less.",
    category: "Tax Resolution"
  },
  {
    id: "faq-5",
    question: "How should a self-employed professional prepare for quarterly taxes?",
    answer: "You should maintain clean monthly profit and loss balances. To avoid IRS non-payment penalties, we compute safe automated quarterly estimates based on either your prior-year tax or your active 1099 profit pace, coordinating payments directly through the online EFTPS system.",
    category: "Self-Employment"
  },
  {
    id: "faq-6",
    question: "What tax records should I keep, and for how long?",
    answer: "The general statute of limitations is three years from the date you filed your return. We strongly recommend that East Texas individual and commercial taxpayers maintain physical or secure cloud copies of returns, receipts, 1099 tables, and corporate transactions for a minimum of 7 years to be entirely audit-immune.",
    category: "Record Keeping"
  }
];

export const CHECKLISTS_BY_ROLE = {
  employee: [
    "Government-issued ID & Social Security cards for family",
    "Forms W-2 for all wages earned during the year",
    "Forms 1099-INT/DIV for bank and investment interest",
    "Form 1098 (Mortgage Interest Statement for homeowners)",
    "Property tax receipts and school district invoices",
    "Charitable donation receipts and value lists for donated items",
    "Form 1095-A (If in Health Insurance Marketplace)"
  ],
  self_employed: [
    "Form 1099-NEC and 1099-K records from all freelancing/contracting",
    "Comprehensive business expenses spreadsheet or clean accounting ledger",
    "Mileage logs detailing date, destination, miles, and business purpose",
    "Home office measurements (square footage of office vs entire home)",
    "Receipts for business equipment, software, cell phone, and internet bills",
    "Health insurance premiums paid personally as an independent agent"
  ],
  business_owner: [
    "Form 1120/1120S or corporate partner Form 1065 prior year return",
    "Full Trial Balance, Profit & Loss balance sheet, and General Ledger",
    "Reconciled bank statements matching December 31 cash balance",
    "S-Corp salary schedules and W-2 payroll quarterly receipts",
    "Invoices for major capital equipment purchased (Sect 179 analysis)",
    "Amounts paid to subcontractors (Form 1099-NEC required copies)"
  ],
  investor: [
    "Form 1099-B (Brokerage consolidated transactions reports)",
    "Schedule K-1 statements from active real estate assets or partnerships",
    "Cryptocurrency buy, sell, and conversion transaction tables (FIFO reports)",
    "Closing Disclosure (Form HUD-1) for any real estate sales or buyouts",
    "Depreciation tables from rental properties owned"
  ]
};
