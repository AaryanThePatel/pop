// data.js — seed data + valuation logic. Everything hangs off window.PX.
window.PX = window.PX || {};

// Industry valuation multiples (revenue x, earnings x) — seeded lookup, transparent.
PX.MULTIPLES = {
  'SaaS':            { rev: 5.5, earn: 18 },
  'E-commerce':      { rev: 2.2, earn: 12 },
  'Food & Beverage': { rev: 1.6, earn: 9  },
  'Manufacturing':   { rev: 1.3, earn: 8  },
  'Health & Wellness':{ rev: 2.4, earn: 13 },
  'Professional Services': { rev: 1.5, earn: 7 },
  'Clean Energy':    { rev: 3.0, earn: 15 },
};

PX.INDUSTRIES = Object.keys(PX.MULTIPLES);
PX.INSTRUMENTS = ['Equity', 'Debt', 'Convertible'];
PX.STAGES = ['Seed', 'Growth', 'Expansion'];

// Transparent valuation estimate. Returns {low, mid, high, note}.
PX.estimateValuation = function (b) {
  const m = PX.MULTIPLES[b.industry] || { rev: 2, earn: 10 };
  const parts = [];
  if (b.annualRevenue > 0) parts.push(b.annualRevenue * m.rev);
  if (b.netIncome > 0)     parts.push(b.netIncome * m.earn);
  const book = (b.assets || 0) - (b.liabilities || 0);
  if (book > 0) parts.push(book);
  if (!parts.length) return { low: 0, mid: 0, high: 0, note: 'Add financials to generate an estimate.' };
  const mid = parts.reduce((a, c) => a + c, 0) / parts.length;
  // growth nudges the midpoint; thin data widens the spread.
  const growthAdj = 1 + Math.min(Math.max((b.growthRatePct || 0) / 100, -0.3), 0.6) * 0.5;
  const center = mid * growthAdj;
  const spread = parts.length >= 3 ? 0.18 : parts.length === 2 ? 0.28 : 0.4;
  return {
    low: Math.round(center * (1 - spread)),
    mid: Math.round(center),
    high: Math.round(center * (1 + spread)),
    note: `Blends ${parts.length} input(s) with ${b.industry} multiples (rev ${m.rev}x, earnings ${m.earn}x).`,
  };
};

PX.money = function (n) {
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1) + 'M';
  if (n >= 1e3) return '$' + (n / 1e3).toFixed(0) + 'k';
  return '$' + (n || 0).toLocaleString();
};

// Free monthly pitch allowance per business (no charge — just a cap).
PX.FREE_PITCHES = 5;

// Transparent business↔investor fit. Returns { score (0-100), reasons: [chips] }.
// This is the anti-overwhelm engine: businesses can only pitch investors they
// genuinely fit, and feeds rank by this score.
PX.matchScore = function (business, investor) {
  let score = 0;
  const reasons = [];
  if ((investor.industriesOfInterest || []).includes(business.industry)) {
    score += 35; reasons.push(business.industry);
  }
  if ((investor.preferredInstruments || []).includes(business.preferredInstrument)) {
    score += 20; reasons.push(business.preferredInstrument);
  }
  if (business.fundingAmountSought >= (investor.typicalCheckMin || 0) &&
      business.fundingAmountSought <= (investor.typicalCheckMax || Infinity)) {
    score += 25; reasons.push('Check fits');
  }
  if ((investor.preferredStages || []).includes(business.stage)) {
    score += 15; reasons.push(business.stage + ' stage');
  }
  const geo = investor.geoPreference || '';
  const region = (business.location || '').split(',').pop().trim(); // e.g. "OR"
  if (geo.includes('Nationwide') || (region && geo.includes(region))) {
    score += 5; reasons.push(geo.includes('Nationwide') ? 'Nationwide' : 'In region');
  }
  return { score, reasons };
};

// ---- Seed businesses ----
PX.seedBusinesses = [
  {
    id: 'b1', userId: 'bu1', legalName: 'Brightleaf Coffee Roasters', tagline: 'Specialty roasts for a third-wave city',
    industry: 'Food & Beverage', location: 'Portland, OR', website: 'brightleaf.co', contactEmail: 'maya@brightleaf.co', foundedYear: 2019,
    logo: '☕', color: '#7c4a2e',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    about: 'Direct-trade micro-roaster supplying 40+ local cafés and a fast-growing online subscription. Known for transparent sourcing and a loyal membership base.',
    fundingAmountSought: 350000, fundingPurpose: 'Open a second roastery and launch nationwide subscription shipping.',
    preferredInstrument: 'Equity', stage: 'Growth', screeningStatus: 'APPROVED',
    annualRevenue: 1200000, netIncome: 180000, growthRatePct: 38, grossMarginPct: 61, assets: 420000, liabilities: 150000,
    team: [
      { name: 'Maya Brooks', title: 'Founder & CEO', bio: '12 yrs specialty coffee; ex-Stumptown.' },
      { name: 'Dev Patel', title: 'Head of Ops', bio: 'Scaled two regional food brands.' },
    ],
    documents: [
      { label: 'Pitch Deck.pdf', visibility: 'PUBLIC' },
      { label: 'P&L 2024.pdf', visibility: 'APPROVED_INVESTORS' },
      { label: 'Balance Sheet.pdf', visibility: 'APPROVED_INVESTORS' },
    ],
    updates: [
      { id: 'u1', body: 'Crossed 2,000 active subscription members this month — up 22% QoQ.', daysAgo: 3 },
      { id: 'u2', body: 'Signed a wholesale deal with a 14-location regional grocer.', daysAgo: 12 },
    ],
  },
  {
    id: 'b2', userId: 'bu2', legalName: 'Nimbus Logistics Software', tagline: 'Routing software for regional fleets',
    industry: 'SaaS', location: 'Austin, TX', website: 'nimbusroute.io', contactEmail: 'aaron@nimbusroute.io', foundedYear: 2021,
    logo: '🚚', color: '#1b3a6b',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    about: 'B2B SaaS that cuts last-mile fuel costs for mid-size delivery fleets with live route optimization. Net revenue retention of 119%.',
    fundingAmountSought: 1500000, fundingPurpose: 'Hire enterprise sales and expand integrations with major TMS platforms.',
    preferredInstrument: 'Equity', stage: 'Growth', screeningStatus: 'APPROVED',
    annualRevenue: 2100000, netIncome: 240000, growthRatePct: 72, grossMarginPct: 82, assets: 900000, liabilities: 300000,
    team: [
      { name: 'Aaron Vance', title: 'Co-founder & CEO', bio: 'Ex-logistics PM, second-time founder.' },
      { name: 'Lena Cho', title: 'CTO', bio: 'Routing algorithms, 9 yrs.' },
    ],
    documents: [
      { label: 'Investor Memo.pdf', visibility: 'PUBLIC' },
      { label: 'ARR Breakdown.xlsx', visibility: 'APPROVED_INVESTORS' },
    ],
    updates: [
      { id: 'u3', body: 'Launched native integration with Samsara — 3 enterprise pilots already live.', daysAgo: 5 },
    ],
  },
  {
    id: 'b3', userId: 'bu3', legalName: 'Cedar & Stone Cabinetry', tagline: 'Custom millwork for premium builders',
    industry: 'Manufacturing', location: 'Asheville, NC', website: 'cedarstone.build', contactEmail: 'tomas@cedarstone.build', foundedYear: 2016,
    logo: '🪵', color: '#6b4f3a',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    about: 'Profitable custom cabinetry shop with a 6-month backlog from luxury home builders. Seeking growth capital to add a CNC line.',
    fundingAmountSought: 500000, fundingPurpose: 'Buy a second CNC line and double production capacity.',
    preferredInstrument: 'Debt', stage: 'Growth', screeningStatus: 'APPROVED',
    annualRevenue: 1850000, netIncome: 310000, growthRatePct: 18, grossMarginPct: 44, assets: 780000, liabilities: 210000,
    team: [ { name: 'Tomas Reed', title: 'Owner', bio: 'Master woodworker, 20 yrs.' } ],
    documents: [ { label: 'Capacity Plan.pdf', visibility: 'PUBLIC' } ],
    updates: [ { id: 'u4', body: 'Backlog now at 7 months after two new builder contracts.', daysAgo: 8 } ],
  },
  {
    id: 'b4', userId: 'bu4', legalName: 'PureGlow Skincare', tagline: 'Clean, dermatologist-formulated skincare',
    industry: 'Health & Wellness', location: 'Miami, FL', website: 'pureglow.com', contactEmail: 'sofia@pureglow.com', foundedYear: 2020,
    logo: '🧴', color: '#0a8076',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    about: 'DTC skincare brand with a cult serum and 48% repeat purchase rate. Expanding into retail.',
    fundingAmountSought: 750000, fundingPurpose: 'Fund first retail rollout (Target endcap) and inventory.',
    preferredInstrument: 'Convertible', stage: 'Seed', screeningStatus: 'APPROVED',
    annualRevenue: 980000, netIncome: 60000, growthRatePct: 55, grossMarginPct: 70, assets: 300000, liabilities: 120000,
    team: [ { name: 'Sofia Marin', title: 'Founder & CEO', bio: 'Ex-Estée Lauder brand manager.' } ],
    documents: [ { label: 'Brand Deck.pdf', visibility: 'PUBLIC' } ],
    updates: [ { id: 'u5', body: 'Accepted into Target emerging-brands program for Q3.', daysAgo: 2 } ],
  },
  {
    id: 'b5', userId: 'bu5', legalName: 'Volt Mobility', tagline: 'EV charging for apartment complexes',
    industry: 'Clean Energy', location: 'Denver, CO', website: 'voltmobility.io', contactEmail: 'priya@voltmobility.io', foundedYear: 2022,
    logo: '⚡', color: '#0fae9e',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    about: 'Installs and operates EV chargers at multifamily properties on a revenue-share model. Pre-screening, awaiting verification.',
    fundingAmountSought: 2000000, fundingPurpose: 'Scale installations across 3 new metros.',
    preferredInstrument: 'Equity', stage: 'Seed', screeningStatus: 'PENDING',
    annualRevenue: 320000, netIncome: -90000, growthRatePct: 140, grossMarginPct: 55, assets: 600000, liabilities: 450000,
    team: [ { name: 'Priya Nair', title: 'CEO', bio: 'Ex-cleantech ops lead.' } ],
    documents: [ { label: 'Expansion Plan.pdf', visibility: 'PUBLIC' } ],
    updates: [],
  },
];

// ---- Seed investors ----
PX.seedInvestors = [
  {
    id: 'i1', userId: 'iu1', name: 'Harold Whitfield', title: 'Managing Partner', company: 'Mainstreet Capital',
    photo: '👨🏻‍💼', email: 'harold@mainstreetcapital.com', linkedinUrl: 'linkedin.com/in/hwhitfield', accredited: true,
    bio: 'Backs profitable main-street businesses in the Southeast. Patient capital, operator-friendly.',
    investmentThesis: 'Cash-flowing small businesses with a moat and a real backlog. I love debt and revenue-share deals.',
    industriesOfInterest: ['Manufacturing', 'Food & Beverage', 'Professional Services'],
    preferredStages: ['Growth', 'Expansion'], preferredInstruments: ['Debt', 'Equity'],
    typicalCheckMin: 100000, typicalCheckMax: 750000, geoPreference: 'US Southeast', openToPitches: true,
  },
  {
    id: 'i2', userId: 'iu2', name: 'Renee Castellano', title: 'Angel Investor', company: 'Former VP, Shopify',
    photo: '👩🏽‍💼', email: 'renee@castellano.vc', linkedinUrl: 'linkedin.com/in/rcastellano', accredited: true,
    bio: 'Ex-operator turned angel. I help consumer brands go from DTC to retail.',
    investmentThesis: 'High-repeat consumer brands ready to scale distribution. Convertibles and equity.',
    industriesOfInterest: ['E-commerce', 'Health & Wellness', 'Food & Beverage'],
    preferredStages: ['Seed', 'Growth'], preferredInstruments: ['Convertible', 'Equity'],
    typicalCheckMin: 50000, typicalCheckMax: 400000, geoPreference: 'US Nationwide', openToPitches: true,
  },
];

// ---- Seed offers ----
PX.seedOffers = [
  { id: 'o1', investorId: 'i1', businessId: 'b3', instrument: 'Debt', tier: 'Growth',
    amount: 500000, equityPct: null, quarterlyRatePct: 3.0, termMonths: 36,
    note: 'Love the backlog. Straight debt to fund the CNC line, quarterly interest.', status: 'PENDING', daysAgo: 2 },
];

PX.seedMessages = [
  { id: 'm1', businessId: 'b3', investorId: 'i1', senderRole: 'INVESTOR',
    body: 'Hi Tomas — impressed by the 7-month backlog. Open to a debt structure?', daysAgo: 2 },
  { id: 'm2', businessId: 'b3', investorId: 'i1', senderRole: 'BUSINESS',
    body: 'Thanks Harold! Yes, debt fits us well. Happy to share the capacity plan.', daysAgo: 1 },
];

// ---- Seed pitches (business → matched investor; surfaces in investor's For You) ----
PX.seedPitches = [
  { id: 'p1', businessId: 'b1', investorId: 'i2', daysAgo: 1,
    note: 'We think Brightleaf is exactly your kind of brand — 2,000+ subscription members and 38% growth. Would love your retail expertise.' },
];

// ---- Pitch Reels social: likes (swipe-right) and comments ----
PX.seedLikes = [
  { investorId: 'i2', businessId: 'b1', daysAgo: 1 },
  { investorId: 'i1', businessId: 'b3', daysAgo: 2 },
];
PX.seedComments = [
  { id: 'c1', businessId: 'b1', author: 'Renee Castellano', body: 'Love the subscription growth — what is repeat rate?', daysAgo: 1 },
  { id: 'c2', businessId: 'b3', author: 'Harold Whitfield', body: 'That backlog is impressive. Debt could fit nicely.', daysAgo: 2 },
];
