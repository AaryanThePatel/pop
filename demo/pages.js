// pages.js — all screen components. Hangs off window.PX.Pages
window.PX = window.PX || {};
PX.Pages = {};
const { useState, useEffect } = React;

// ----------------------------------------------------------------------------
// LANDING
// ----------------------------------------------------------------------------
PX.Pages.Landing = function () {
  const { go } = PX.useStore();
  const { Btn, Badge, Card } = PX.UI;
  const Feature = ({ icon, title, body }) => (
    <Card className="p-6">
      <div className="text-3xl mb-3">{icon}</div>
      <div className="font-bold text-lg">{title}</div>
      <div className="text-slate-500 text-sm mt-1">{body}</div>
    </Card>
  );
  return (
    <div className="fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink via-ink-soft to-teal-deep text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 relative z-10">
          <Badge tone="gold">Where small businesses pitch with heart</Badge>
          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight max-w-3xl">
            Where <span className="text-gold">passion</span> meets capital.
          </h1>
          <p className="mt-5 text-lg text-white/70 max-w-2xl">
            Pitch of Passion connects vetted small businesses with people who want to back them.
            Browse real, pre-screened companies — no account needed — and reach out free when one
            speaks to you. We connect people, we never broker deals.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn size="lg" variant="gold" onClick={() => go('investor-search')}>Browse businesses — no sign-up →</Btn>
            <Btn size="lg" variant="outline" className="!bg-white/10 !text-white !border-white/20 hover:!border-white" onClick={() => go('login', { intent: 'BUSINESS' })}>List your business</Btn>
          </div>
          <div className="mt-10 flex flex-wrap gap-8 text-sm text-white/60">
            <div><span className="text-2xl font-extrabold text-white">100%</span><br/>Verified businesses</div>
            <div><span className="text-2xl font-extrabold text-white">Equity · Debt</span><br/>Flexible offers</div>
            <div><span className="text-2xl font-extrabold text-white">Free</span><br/>To browse &amp; connect</div>
          </div>
        </div>
        <div className="absolute -right-20 -bottom-24 w-96 h-96 rounded-full bg-teal/30 blur-3xl"></div>
        <div className="absolute right-40 top-10 w-72 h-72 rounded-full bg-gold/20 blur-3xl"></div>
      </section>

      {/* Problem / solution */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-6">
        <Card className="p-8">
          <div className="text-3xl">🌱</div>
          <h3 className="mt-3 text-xl font-bold">Struggling to raise capital?</h3>
          <p className="mt-2 text-slate-500">Banks say no, and reaching real investors means cold-emailing a tiny network. Promising businesses stay invisible.</p>
          <p className="mt-3 font-semibold text-teal-deep">→ Build a verified profile and let investors come to you.</p>
        </Card>
        <Card className="p-8">
          <div className="text-3xl">🔎</div>
          <h3 className="mt-3 text-xl font-bold">Hunting for vetted deal flow?</h3>
          <p className="mt-2 text-slate-500">Quality small-business deals are scattered and unverified. Due diligence on strangers is exhausting and risky.</p>
          <p className="mt-3 font-semibold text-teal-deep">→ Browse a curated pipeline of pre-screened businesses.</p>
        </Card>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-ink/5">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-extrabold text-center">How Pitch of Passion works</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {[['1','Browse freely','Explore verified businesses with no account and no fees. See real metrics, updates, and an estimated valuation.'],
              ['2','Reach out free','Found one you love? Create a free investor profile in seconds, then send a message or a structured offer.'],
              ['3','Connect &amp; grow','Chat on Pitch of Passion or by email, then negotiate and close off-platform with your own advisors.']].map(([n,t,b]) => (
              <div key={n} className="text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-teal text-white font-extrabold flex items-center justify-center text-lg">{n}</div>
                <div className="mt-4 font-bold text-lg" dangerouslySetInnerHTML={{__html:t}} />
                <div className="mt-1 text-slate-500 text-sm" dangerouslySetInnerHTML={{__html:b}} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-extrabold text-center mb-12">Built for trust</h2>
        <div className="grid md:grid-cols-3 gap-5">
          <Feature icon="✅" title="Vetted profiles" body="Every business is screened — KYB, documents, identity — before investors see it." />
          <Feature icon="🎯" title="Smart matching" body="Filter by industry, stage, revenue, location, and instrument to find your fit." />
          <Feature icon="🔁" title="Flexible funding" body="Equity, debt, or convertible — three preset tiers plus fully custom offers." />
          <Feature icon="📈" title="Transparent valuation" body="An estimated worth range on every profile, with clear methodology and disclaimers." />
          <Feature icon="📰" title="Real-time updates" body="A LinkedIn-style feed so investors track milestones and momentum over time." />
          <Feature icon="🔒" title="Secure docs &amp; chat" body="Sensitive financials shown only to verified investors a business approves." />
        </div>
        <div className="text-center mt-12">
          <Btn size="lg" variant="primary" onClick={() => go('investor-search')}>Browse businesses →</Btn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white/70">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-wrap justify-between gap-8">
            <div className="max-w-sm">
              <div className="text-white"><PX.UI.Logo /></div>
              <p className="mt-3 text-sm">Fueling small-business growth by connecting visionary businesses with strategic capital.</p>
            </div>
            <div className="text-sm space-y-2">
              <div className="font-semibold text-white">Platform</div>
              <div className="hover:text-white cursor-pointer" onClick={() => go('pricing')}>Pricing</div>
              <div className="hover:text-white cursor-pointer" onClick={() => go('login')}>Sign in</div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 text-xs leading-relaxed">
            ⚠️ <b>Important:</b> Pitch of Passion is a connection platform, not a broker-dealer, funding portal, or investment adviser.
            We facilitate introductions only. We do not solicit, negotiate, or execute securities transactions, and nothing here is investment advice.
            All valuations are estimates. All negotiation and closing happen off-platform with your own legal counsel.
          </div>
        </div>
      </footer>
    </div>
  );
};

// ----------------------------------------------------------------------------
// LOGIN (demo role picker)
// ----------------------------------------------------------------------------
PX.Pages.Login = function () {
  const { state, actions, go, route } = PX.useStore();
  const { Btn, Card, Avatar } = PX.UI;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 fade-in">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold">Choose a demo profile</h1>
        <p className="text-slate-500 mt-2">This is a prototype — pick any account to explore that side of the marketplace.</p>
      </div>

      <h2 className="font-bold text-slate-500 text-sm uppercase tracking-wide mb-3">Businesses</h2>
      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        {state.businesses.map(b => (
          <Card key={b.id} className="p-4 flex items-center gap-3" onClick={() => { actions.loginAs('BUSINESS', b.id); go('business-dashboard'); }}>
            <Avatar business={b} />
            <div className="min-w-0">
              <div className="font-bold truncate">{b.legalName}</div>
              <div className="text-xs text-slate-400">{b.industry}</div>
              <div className="mt-1"><PX.UI.Verified status={b.screeningStatus} /></div>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="font-bold text-slate-500 text-sm uppercase tracking-wide mb-3">Investors <span className="font-normal normal-case text-slate-400">— browsing is free &amp; open; this is just a demo shortcut</span></h2>
      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        {state.investors.map(i => (
          <Card key={i.id} className="p-4 flex items-center gap-3" onClick={() => { actions.loginAs('INVESTOR', i.id); go('investor-matches'); }}>
            <div className="text-3xl">{i.photo}</div>
            <div className="min-w-0">
              <div className="font-bold truncate">{i.name}</div>
              <div className="text-xs text-slate-400 truncate">{i.title}, {i.company}</div>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="font-bold text-slate-500 text-sm uppercase tracking-wide mb-3">Platform team</h2>
      <Card className="p-4 flex items-center gap-3" onClick={() => { actions.loginAs('ADMIN', null); go('admin-screening'); }}>
        <div className="text-3xl">🛡️</div>
        <div><div className="font-bold">Admin — Screening &amp; Trust</div><div className="text-xs text-slate-400">Review and verify business applications</div></div>
      </Card>
    </div>
  );
};

// ----------------------------------------------------------------------------
// BUSINESS DASHBOARD
// ----------------------------------------------------------------------------
PX.Pages.BusinessDashboard = function () {
  const { currentUser: b, state, go, actions } = PX.useStore();
  const { Card, Btn, Badge, Stat, Avatar } = PX.UI;
  if (!b) return null;
  const offers = state.offers.filter(o => o.businessId === b.id);
  const pending = offers.filter(o => o.status === 'PENDING').length;
  const completeness = (() => {
    let n = 0, t = 6;
    if (b.about) n++; if (b.team?.length) n++; if (b.annualRevenue) n++;
    if (b.documents?.length) n++; if (b.updates?.length) n++; if (b.fundingAmountSought) n++;
    return Math.round((n / t) * 100);
  })();

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 fade-in">
      <div className="flex items-start gap-4 mb-8">
        <Avatar business={b} />
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-extrabold">{b.legalName}</h1>
            <PX.UI.Verified status={b.screeningStatus} />
            {b.boosted && <Badge tone="gold">🚀 Boosted</Badge>}
          </div>
          <div className="text-slate-500">{b.tagline} · {b.location}</div>
        </div>
        <Btn variant="outline" size="sm" onClick={() => go('business-edit')}>Edit profile</Btn>
      </div>

      {b.screeningStatus === 'PENDING' && (
        <Card className="p-4 mb-6 bg-amber-50 border-amber-200 flex items-center justify-between">
          <div className="text-sm text-amber-900">⏳ Your verification is under review. You won't appear in investor search until approved.</div>
        </Card>
      )}

      <div className="grid md:grid-cols-3 gap-5">
        <Card className="p-5 md:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <div className="font-bold">Profile completeness</div>
            <span className="font-extrabold text-teal-deep">{completeness}%</span>
          </div>
          <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full bg-teal" style={{ width: completeness + '%' }}></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <Stat label="Offers" value={offers.length} sub={pending + ' pending'} />
            <Stat label="Seeking" value={PX.money(b.fundingAmountSought)} sub={b.preferredInstrument} />
            <Stat label="Updates" value={b.updates.length} />
            <Stat label="Pitch likes" value={'♥ ' + state.likes.filter(l => l.businessId === b.id).length} sub={b.videoUrl ? 'video live' : 'no video yet'} />
          </div>
        </Card>
        <PX.UI.ValuationCard business={b} />
      </div>

      <Card className="p-6 mt-5 bg-gradient-to-br from-teal-deep to-ink text-white flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="font-extrabold text-lg">Pitch to matched investors ♥</div>
          <div className="text-white/80 text-sm mt-1 max-w-xl">Reach out to investors whose thesis fits you — your pitch lands in their personal feed. Match-gated, so you only contact great fits.</div>
        </div>
        <Btn variant="gold" onClick={() => go('business-pitch')}>Find investors →</Btn>
      </Card>

      <div className="grid md:grid-cols-3 gap-5 mt-5">
        <Card className="p-5">
          <div className="font-bold mb-1">Offers received</div>
          <div className="text-3xl font-extrabold">{offers.length}</div>
          <Btn variant="ghost" size="sm" className="mt-2 !px-0" onClick={() => go('business-offers')}>Review offers →</Btn>
        </Card>
        <Card className="p-5">
          <div className="font-bold mb-1">Get more visibility</div>
          <div className="text-sm text-slate-500">Feature your raise at the top of investor search for 30 days.</div>
          <Btn variant="gold" size="sm" className="mt-3" onClick={() => { actions.boostBusiness(b.id); alert('🚀 Boosted! (demo) Your profile now ranks first in search.'); }} disabled={b.boosted}>{b.boosted ? 'Boost active' : 'Buy Boost · $99'}</Btn>
        </Card>
        <Card className="p-5">
          <div className="font-bold mb-1">Messages</div>
          <div className="text-sm text-slate-500">Talk to interested investors.</div>
          <Btn variant="ghost" size="sm" className="mt-2 !px-0" onClick={() => go('messages')}>Open inbox →</Btn>
        </Card>
      </div>

      {/* Updates feed */}
      <h2 className="text-xl font-extrabold mt-10 mb-3">Updates feed</h2>
      <PX.Pages._FeedComposer businessId={b.id} />
      <div className="space-y-3 mt-4">
        {b.updates.map(u => (
          <Card key={u.id} className="p-4">
            <div className="text-sm text-slate-400 mb-1">{u.daysAgo === 0 ? 'Just now' : u.daysAgo + ' days ago'}</div>
            <div>{u.body}</div>
          </Card>
        ))}
        {!b.updates.length && <div className="text-slate-400 text-sm">No updates yet — post your first milestone above.</div>}
      </div>
    </div>
  );
};

PX.Pages._FeedComposer = function ({ businessId }) {
  const { actions } = PX.useStore();
  const [text, setText] = useState('');
  return (
    <PX.UI.Card className="p-4">
      <PX.UI.Textarea rows={2} placeholder="Share a milestone, launch, or press mention…" value={text} onChange={e => setText(e.target.value)} />
      <div className="flex justify-end mt-2">
        <PX.UI.Btn size="sm" disabled={!text.trim()} onClick={() => { actions.addUpdate(businessId, text.trim()); setText(''); }}>Post update</PX.UI.Btn>
      </div>
    </PX.UI.Card>
  );
};

// ----------------------------------------------------------------------------
// BUSINESS PROFILE EDIT (financials drive valuation)
// ----------------------------------------------------------------------------
PX.Pages.BusinessEdit = function () {
  const { currentUser: b, actions, go } = PX.useStore();
  const [form, setForm] = useState({ ...b });
  if (!b) return null;
  const num = k => e => setForm({ ...form, [k]: Number(e.target.value) });
  const save = () => { actions.updateBusiness(b.id, form); go('business-dashboard'); };
  const { Card, Btn, Field, Input, Select } = PX.UI;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 fade-in">
      <h1 className="text-2xl font-extrabold mb-6">Edit profile</h1>
      <Card className="p-6 space-y-4">
        <Field label="Tagline"><Input value={form.tagline} onChange={e => setForm({ ...form, tagline: e.target.value })} /></Field>
        <Field label="About"><PX.UI.Textarea rows={3} value={form.about} onChange={e => setForm({ ...form, about: e.target.value })} /></Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Industry">
            <Select value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })}>
              {PX.INDUSTRIES.map(i => <option key={i}>{i}</option>)}
            </Select>
          </Field>
          <Field label="Preferred instrument">
            <Select value={form.preferredInstrument} onChange={e => setForm({ ...form, preferredInstrument: e.target.value })}>
              {PX.INSTRUMENTS.map(i => <option key={i}>{i}</option>)}
            </Select>
          </Field>
          <Field label="Funding sought ($)"><Input type="number" value={form.fundingAmountSought} onChange={num('fundingAmountSought')} /></Field>
          <Field label="Use of funds"><Input value={form.fundingPurpose} onChange={e => setForm({ ...form, fundingPurpose: e.target.value })} /></Field>
        </div>
      </Card>

      <h2 className="font-bold mt-8 mb-3">Pitch video <span className="text-slate-400 font-normal text-sm">— a short video shown in Pitch Reels &amp; on your profile</span></h2>
      <Card className="p-6">
        <Field label="Video link (YouTube, Vimeo, or an .mp4 URL)">
          <Input value={form.videoUrl || ''} onChange={e => setForm({ ...form, videoUrl: e.target.value })} placeholder="https://…/my-pitch.mp4" />
        </Field>
        {form.videoUrl && <video key={form.videoUrl} src={form.videoUrl} muted controls playsInline className="w-full rounded-xl mt-3 max-h-64 bg-black object-contain" />}
      </Card>

      <h2 className="font-bold mt-8 mb-3">Financials <span className="text-slate-400 font-normal text-sm">— these drive your valuation estimate</span></h2>
      <Card className="p-6 grid grid-cols-2 gap-4">
        <Field label="Annual revenue ($)"><Input type="number" value={form.annualRevenue} onChange={num('annualRevenue')} /></Field>
        <Field label="Net income ($)"><Input type="number" value={form.netIncome} onChange={num('netIncome')} /></Field>
        <Field label="Growth rate (%)"><Input type="number" value={form.growthRatePct} onChange={num('growthRatePct')} /></Field>
        <Field label="Gross margin (%)"><Input type="number" value={form.grossMarginPct} onChange={num('grossMarginPct')} /></Field>
        <Field label="Assets ($)"><Input type="number" value={form.assets} onChange={num('assets')} /></Field>
        <Field label="Liabilities ($)"><Input type="number" value={form.liabilities} onChange={num('liabilities')} /></Field>
      </Card>

      <div className="mt-5"><PX.UI.ValuationCard business={form} /></div>

      <div className="flex gap-3 mt-6">
        <Btn onClick={save}>Save changes</Btn>
        <Btn variant="ghost" onClick={() => go('business-dashboard')}>Cancel</Btn>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// BUSINESS: OFFERS RECEIVED
// ----------------------------------------------------------------------------
PX.Pages.BusinessOffers = function () {
  const { currentUser: b, state, actions, go } = PX.useStore();
  const { Card, Btn, Badge } = PX.UI;
  if (!b) return null;
  const offers = state.offers.filter(o => o.businessId === b.id);
  const investorOf = id => state.investors.find(i => i.id === id);
  const statusTone = { PENDING: 'amber', ACCEPTED: 'green', REJECTED: 'red', COUNTERED: 'blue' };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 fade-in">
      <h1 className="text-2xl font-extrabold mb-6">Offers received</h1>
      {!offers.length && <div className="text-slate-400">No offers yet.</div>}
      <div className="space-y-4">
        {offers.map(o => {
          const inv = investorOf(o.investorId);
          return (
            <Card key={o.id} className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{inv?.photo}</div>
                  <div><div className="font-bold">{inv?.name}</div><div className="text-xs text-slate-400">{inv?.company}</div></div>
                </div>
                <Badge tone={statusTone[o.status]}>{o.status}</Badge>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4 text-sm">
                <div><div className="text-slate-400 text-xs">Amount</div><div className="font-bold">{PX.money(o.amount)}</div></div>
                <div><div className="text-slate-400 text-xs">Type</div><div className="font-bold">{o.instrument} · {o.tier}</div></div>
                <div><div className="text-slate-400 text-xs">Terms</div><div className="font-bold">{o.equityPct ? o.equityPct + '% equity' : ''}{o.quarterlyRatePct ? o.quarterlyRatePct + '%/q · ' + o.termMonths + 'mo' : ''}</div></div>
              </div>
              {o.note && <div className="mt-3 text-sm text-slate-600 bg-mist rounded-xl p-3">"{o.note}"</div>}
              {o.status === 'PENDING' && (
                <div className="flex gap-2 mt-4">
                  <Btn size="sm" onClick={() => actions.setOfferStatus(o.id, 'ACCEPTED')}>Accept</Btn>
                  <Btn size="sm" variant="outline" onClick={() => actions.setOfferStatus(o.id, 'COUNTERED')}>Counter</Btn>
                  <Btn size="sm" variant="ghost" onClick={() => actions.setOfferStatus(o.id, 'REJECTED')}>Decline</Btn>
                  <Btn size="sm" variant="ghost" className="ml-auto" onClick={() => go('messages')}>Message →</Btn>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// INVESTOR SEARCH
// ----------------------------------------------------------------------------
PX.Pages.InvestorSearch = function () {
  const { state, go } = PX.useStore();
  const { Card, Badge, Avatar } = PX.UI;
  const [q, setQ] = useState('');
  const [industry, setIndustry] = useState('');
  const [instrument, setInstrument] = useState('');
  const [minRev, setMinRev] = useState(0);

  const results = state.businesses
    .filter(b => b.screeningStatus === 'APPROVED')
    .filter(b => !q || (b.legalName + b.about + b.industry + b.location).toLowerCase().includes(q.toLowerCase()))
    .filter(b => !industry || b.industry === industry)
    .filter(b => !instrument || b.preferredInstrument === instrument)
    .filter(b => b.annualRevenue >= minRev)
    .sort((a, b) => (b.boosted ? 1 : 0) - (a.boosted ? 1 : 0));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-2">
        <h1 className="text-2xl font-extrabold">Discover businesses</h1>
        <Badge tone="teal">✓ Every business verified</Badge>
      </div>
      <p className="text-slate-500 mb-6">Browse freely — no account needed. You only sign up (free) when you want to reach out.</p>

      <Card className="p-4 mb-6 grid md:grid-cols-4 gap-3">
        <PX.UI.Input placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} />
        <PX.UI.Select value={industry} onChange={e => setIndustry(e.target.value)}>
          <option value="">All industries</option>{PX.INDUSTRIES.map(i => <option key={i}>{i}</option>)}
        </PX.UI.Select>
        <PX.UI.Select value={instrument} onChange={e => setInstrument(e.target.value)}>
          <option value="">Any instrument</option>{PX.INSTRUMENTS.map(i => <option key={i}>{i}</option>)}
        </PX.UI.Select>
        <PX.UI.Select value={minRev} onChange={e => setMinRev(Number(e.target.value))}>
          <option value={0}>Any revenue</option>
          <option value={500000}>$500k+</option><option value={1000000}>$1M+</option><option value={2000000}>$2M+</option>
        </PX.UI.Select>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {results.map(b => {
          const v = PX.estimateValuation(b);
          return (
            <Card key={b.id} className="p-5" onClick={() => go('business-profile', { id: b.id })}>
              <div className="flex items-start gap-3">
                <Avatar business={b} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="font-bold truncate">{b.legalName}</div>
                    {b.boosted && <Badge tone="gold">🚀</Badge>}
                  </div>
                  <div className="text-sm text-slate-500 truncate">{b.tagline}</div>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    <Badge tone="teal">✓ Verified</Badge>
                    <Badge>{b.industry}</Badge>
                    <Badge>{b.location}</Badge>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4 text-sm">
                <div><div className="text-slate-400 text-xs">Revenue</div><div className="font-bold">{PX.money(b.annualRevenue)}</div></div>
                <div><div className="text-slate-400 text-xs">Seeking</div><div className="font-bold">{PX.money(b.fundingAmountSought)}</div></div>
                <div><div className="text-slate-400 text-xs">Est. value</div><div className="font-bold">{PX.money(v.mid)}</div></div>
              </div>
            </Card>
          );
        })}
      </div>

      {!results.length && <div className="text-center text-slate-400 py-10">No businesses match those filters.</div>}
    </div>
  );
};

// ----------------------------------------------------------------------------
// BUSINESS PUBLIC PROFILE (investor view) + Send Offer
// ----------------------------------------------------------------------------
PX.Pages.BusinessProfile = function () {
  const { route, state, currentUser: inv, actions, go } = PX.useStore();
  const { Card, Btn, Badge, Avatar, Stat } = PX.UI;
  const b = state.businesses.find(x => x.id === route.params.id);
  const [offerOpen, setOfferOpen] = useState(false);
  const [signup, setSignup] = useState(null); // pending contact intent for logged-out visitors
  if (!b) return <div className="p-10 text-center text-slate-400">Business not found.</div>;
  const v = PX.estimateValuation(b);
  const role = state.session?.role;
  const isInvestor = role === 'INVESTOR';
  const canContact = role !== 'BUSINESS' && role !== 'ADMIN';
  const saved = (inv?.saved || []).includes(b.id);
  const greeting = `Hi ${b.legalName} team — I found you on Pitch of Passion and would love to learn more.`;
  const doOffer = () => isInvestor ? setOfferOpen(true) : setSignup('offer');
  const doMessage = () => { if (isInvestor) { actions.sendMessage(b.id, inv.id, 'INVESTOR', greeting); go('messages'); } else setSignup('message'); };
  const doSave = () => isInvestor ? actions.saveBusiness(inv.id, b.id) : setSignup('save');
  const afterSignup = (newId) => {
    const intent = signup; setSignup(null);
    if (intent === 'offer') setOfferOpen(true);
    else if (intent === 'message') { actions.sendMessage(b.id, newId, 'INVESTOR', greeting); go('messages'); }
    else if (intent === 'save') actions.saveBusiness(newId, b.id);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 fade-in">
      <Btn variant="ghost" size="sm" className="mb-4 !px-0" onClick={() => go('investor-search')}>← Back to search</Btn>

      <Card className="p-6">
        <div className="flex items-start gap-4">
          <Avatar business={b} />
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-extrabold">{b.legalName}</h1>
              <Badge tone="teal">✓ Verified</Badge>
            </div>
            <div className="text-slate-500">{b.tagline}</div>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Badge>{b.industry}</Badge><Badge>{b.location}</Badge><Badge>Founded {b.foundedYear}</Badge><Badge>{b.website}</Badge>
            </div>
          </div>
          {canContact && (
            <div className="flex flex-col gap-2">
              <Btn onClick={doOffer}>Send offer</Btn>
              <Btn variant="outline" size="sm" onClick={doMessage}>Message</Btn>
              <Btn variant="ghost" size="sm" onClick={doSave}>{saved ? '★ Saved' : '☆ Save'}</Btn>
            </div>
          )}
        </div>
      </Card>

      {b.videoUrl && (
        <Card className="p-4 mt-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold">Pitch video</h3>
            <Btn variant="ghost" size="sm" className="!px-0" onClick={() => go('reels', { id: b.id })}>Open in Pitch Reels →</Btn>
          </div>
          <video key={b.videoUrl} src={b.videoUrl} controls muted playsInline className="w-full rounded-xl bg-black max-h-[60vh] object-contain" />
        </Card>
      )}

      <div className="grid md:grid-cols-3 gap-5 mt-5">
        <div className="md:col-span-2 space-y-5">
          <Card className="p-6"><h3 className="font-bold mb-2">About</h3><p className="text-slate-600">{b.about}</p></Card>

          <Card className="p-6">
            <h3 className="font-bold mb-3">Key metrics</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Stat label="Revenue" value={PX.money(b.annualRevenue)} />
              <Stat label="Net income" value={PX.money(b.netIncome)} />
              <Stat label="Growth" value={b.growthRatePct + '%'} />
              <Stat label="Gross margin" value={b.grossMarginPct + '%'} />
            </div>
            <div className="text-[11px] text-slate-400 mt-3">Self-reported by the business; verified during screening where documented.</div>
          </Card>

          <Card className="p-6">
            <h3 className="font-bold mb-1">Funding needs</h3>
            <div className="text-2xl font-extrabold text-teal-deep">{PX.money(b.fundingAmountSought)}</div>
            <div className="text-slate-500 text-sm">{b.preferredInstrument} preferred · {b.fundingPurpose}</div>
          </Card>

          <Card className="p-6">
            <h3 className="font-bold mb-3">Team</h3>
            <div className="space-y-3">
              {b.team.map((t, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-9 h-9 rounded-full bg-ink/10 flex items-center justify-center font-bold text-sm">{t.name[0]}</div>
                  <div><div className="font-semibold text-sm">{t.name} — <span className="text-slate-500 font-normal">{t.title}</span></div><div className="text-xs text-slate-400">{t.bio}</div></div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-bold mb-3">Updates</h3>
            <div className="space-y-3">
              {b.updates.map(u => (
                <div key={u.id} className="border-l-2 border-teal pl-3">
                  <div className="text-xs text-slate-400">{u.daysAgo === 0 ? 'Just now' : u.daysAgo + ' days ago'}</div>
                  <div className="text-sm">{u.body}</div>
                </div>
              ))}
              {!b.updates.length && <div className="text-slate-400 text-sm">No updates yet.</div>}
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="p-6">
            <h3 className="font-bold mb-2">Contact {b.legalName}</h3>
            {isInvestor ? (
              <>
                <p className="text-sm text-slate-500">Chat here on Pitch of Passion, or email them directly:</p>
                <a href={`mailto:${b.contactEmail}`} className="inline-block mt-2 text-teal-deep font-semibold text-sm">✉️ {b.contactEmail}</a>
                <div className="flex flex-col gap-2 mt-3">
                  <Btn onClick={doOffer}>Send a funding offer</Btn>
                  <Btn variant="outline" onClick={doMessage}>Message on the platform</Btn>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm text-slate-500">Create a free investor profile to message {b.legalName} or send an offer. Browsing stays free — you only sign up to reach out.</p>
                <Btn className="mt-3" onClick={() => setSignup('contact')}>Sign up free to contact</Btn>
              </>
            )}
          </Card>
          <PX.UI.ValuationCard business={b} />
          <Card className="p-6">
            <h3 className="font-bold mb-3">Documents</h3>
            <div className="space-y-2">
              {b.documents.map((d, i) => {
                const lockedDoc = d.visibility === 'APPROVED_INVESTORS' && !isInvestor;
                return (
                  <div key={i} className={`flex items-center gap-2 text-sm p-2 rounded-lg ${lockedDoc ? 'bg-slate-50 text-slate-400' : 'bg-mist'}`}>
                    <span>{lockedDoc ? '🔒' : '📄'}</span>
                    <span className="flex-1">{d.label}</span>
                    {lockedDoc && <Badge tone="amber">Sign up</Badge>}
                  </div>
                );
              })}
            </div>
            {!isInvestor && <div className="text-xs text-slate-400 mt-3">Sensitive financials unlock once you create a free investor profile.</div>}
          </Card>
        </div>
      </div>

      {offerOpen && <PX.Pages._OfferModal business={b} investor={inv} onClose={() => setOfferOpen(false)} />}
      {signup && <PX.Pages._SignupModal business={b} onClose={() => setSignup(null)} onDone={afterSignup} />}
    </div>
  );
};

PX.Pages._SignupModal = function ({ business, onClose, onDone }) {
  const { actions } = PX.useStore();
  const { Modal, Btn, Field, Input } = PX.UI;
  const [form, setForm] = useState({ name: '', email: '', company: '', accredited: false });
  const valid = form.name.trim() && /.+@.+\..+/.test(form.email) && form.accredited;
  const submit = () => {
    const id = actions.signupInvestor({
      name: form.name.trim(), email: form.email.trim(), title: 'Investor',
      company: form.company.trim(), accredited: true, bio: '', investmentThesis: '',
      industriesOfInterest: [], preferredStages: [], preferredInstruments: [], linkedinUrl: '',
    });
    onDone(id);
  };
  return (
    <Modal open onClose={onClose} title="Create your free investor profile">
      <p className="text-sm text-slate-500 mb-4">It's free to join and free to reach out{business ? ` to ${business.legalName}` : ''}. Takes about 10 seconds.</p>
      <div className="space-y-3">
        <Field label="Your name"><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Investor" /></Field>
        <Field label="Email (businesses see this to reach you)"><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="jane@email.com" /></Field>
        <Field label="Company / affiliation (optional)"><Input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} /></Field>
        <label className="flex items-start gap-2 text-sm text-slate-600 bg-mist rounded-xl p-3 cursor-pointer">
          <input type="checkbox" checked={form.accredited} onChange={e => setForm({ ...form, accredited: e.target.checked })} className="mt-0.5" />
          <span>I confirm I'm an accredited investor. <span className="text-slate-400">(A quick legal check that keeps the platform compliant — no documents needed here.)</span></span>
        </label>
      </div>
      <div className="flex gap-2 mt-5">
        <Btn disabled={!valid} onClick={submit}>Create profile &amp; continue</Btn>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
      </div>
      <div className="text-[11px] text-slate-400 mt-3">100% free. No payment, ever, to browse or contact businesses.</div>
    </Modal>
  );
};

PX.Pages._OfferModal = function ({ business, investor, onClose }) {
  const { actions, go } = PX.useStore();
  const { Modal, Btn, Field, Input, Select, Card } = PX.UI;
  const TIERS = {
    Seed:      { amount: 100000, equityPct: 8,  quarterlyRatePct: 2.5, termMonths: 24 },
    Growth:    { amount: 350000, equityPct: 12, quarterlyRatePct: 3.0, termMonths: 36 },
    Expansion: { amount: 750000, equityPct: 18, quarterlyRatePct: 3.5, termMonths: 48 },
  };
  const [instrument, setInstrument] = useState(business.preferredInstrument);
  const [tier, setTier] = useState('Growth');
  const [form, setForm] = useState({ ...TIERS.Growth, note: '' });
  const isDebt = instrument !== 'Equity';
  const pickTier = t => { setTier(t); if (t !== 'Custom') setForm({ ...TIERS[t], note: form.note }); };

  const submit = () => {
    actions.sendOffer({
      investorId: investor.id, businessId: business.id, instrument, tier,
      amount: Number(form.amount),
      equityPct: instrument === 'Equity' || instrument === 'Convertible' ? Number(form.equityPct) : null,
      quarterlyRatePct: isDebt ? Number(form.quarterlyRatePct) : null,
      termMonths: isDebt ? Number(form.termMonths) : null,
      note: form.note,
    });
    onClose();
    alert('✅ Offer sent (demo). The business can now accept, counter, or decline it.');
    go('investor-offers');
  };

  return (
    <Modal open onClose={onClose} title={`Send an offer to ${business.legalName}`}>
      <Field label="Instrument">
        <Select value={instrument} onChange={e => setInstrument(e.target.value)}>{PX.INSTRUMENTS.map(i => <option key={i}>{i}</option>)}</Select>
      </Field>
      <div className="grid grid-cols-4 gap-2 mt-4">
        {['Seed', 'Growth', 'Expansion', 'Custom'].map(t => (
          <button key={t} onClick={() => pickTier(t)} className={`py-2 rounded-xl text-sm font-semibold border ${tier === t ? 'border-teal bg-teal/10 text-teal-deep' : 'border-ink/10 text-slate-500'}`}>{t}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <Field label="Amount ($)"><Input type="number" value={form.amount} onChange={e => { setForm({ ...form, amount: e.target.value }); setTier('Custom'); }} /></Field>
        {!isDebt && <Field label="Equity (%)"><Input type="number" value={form.equityPct} onChange={e => { setForm({ ...form, equityPct: e.target.value }); setTier('Custom'); }} /></Field>}
        {isDebt && <Field label="Quarterly rate (%)"><Input type="number" value={form.quarterlyRatePct} onChange={e => { setForm({ ...form, quarterlyRatePct: e.target.value }); setTier('Custom'); }} /></Field>}
        {isDebt && <Field label="Term (months)"><Input type="number" value={form.termMonths} onChange={e => { setForm({ ...form, termMonths: e.target.value }); setTier('Custom'); }} /></Field>}
      </div>
      <Field label="Note to business"><PX.UI.Textarea rows={2} value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} placeholder="Why you're interested…" /></Field>
      <div className="text-[11px] text-slate-400 mt-3 bg-mist rounded-lg p-2">This is a non-binding proposal to start a conversation. Pitch of Passion does not execute or guarantee any transaction.</div>
      <div className="flex gap-2 mt-4"><Btn onClick={submit}>Send offer</Btn><Btn variant="ghost" onClick={onClose}>Cancel</Btn></div>
    </Modal>
  );
};

// ----------------------------------------------------------------------------
// INVESTOR: OFFERS SENT
// ----------------------------------------------------------------------------
PX.Pages.InvestorOffers = function () {
  const { currentUser: inv, state, go } = PX.useStore();
  const { Card, Badge, Btn } = PX.UI;
  if (!inv) return null;
  const offers = state.offers.filter(o => o.investorId === inv.id);
  const bizOf = id => state.businesses.find(b => b.id === id);
  const statusTone = { PENDING: 'amber', ACCEPTED: 'green', REJECTED: 'red', COUNTERED: 'blue' };
  return (
    <div className="max-w-3xl mx-auto px-6 py-10 fade-in">
      <h1 className="text-2xl font-extrabold mb-6">Offers sent</h1>
      {!offers.length && <div className="text-slate-400">No offers yet. <Btn variant="ghost" size="sm" onClick={() => go('investor-search')}>Find businesses →</Btn></div>}
      <div className="space-y-4">
        {offers.map(o => {
          const b = bizOf(o.businessId);
          return (
            <Card key={o.id} className="p-5" onClick={() => go('business-profile', { id: b.id })}>
              <div className="flex items-center justify-between">
                <div className="font-bold">{b?.legalName}</div>
                <Badge tone={statusTone[o.status]}>{o.status}</Badge>
              </div>
              <div className="text-sm text-slate-500 mt-1">{PX.money(o.amount)} · {o.instrument} · {o.tier}</div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// MESSAGES
// ----------------------------------------------------------------------------
PX.Pages.Messages = function () {
  const { state, currentUser, actions } = PX.useStore();
  const { Card, Btn } = PX.UI;
  const role = state.session?.role;
  const [text, setText] = useState('');

  // build conversation list relevant to current user
  let convos = [];
  if (role === 'BUSINESS') {
    const partners = [...new Set(state.messages.filter(m => m.businessId === currentUser.id).map(m => m.investorId))];
    convos = partners.map(iid => ({ businessId: currentUser.id, investorId: iid }));
  } else if (role === 'INVESTOR') {
    const partners = [...new Set(state.messages.filter(m => m.investorId === currentUser.id).map(m => m.businessId))];
    convos = partners.map(bid => ({ businessId: bid, investorId: currentUser.id }));
    // also allow new convo with offered businesses
    state.offers.filter(o => o.investorId === currentUser.id).forEach(o => {
      if (!convos.find(c => c.businessId === o.businessId)) convos.push({ businessId: o.businessId, investorId: currentUser.id });
    });
  }
  const [active, setActive] = useState(convos[0] || null);
  const biz = id => state.businesses.find(b => b.id === id);
  const investor = id => state.investors.find(i => i.id === id);

  if (!convos.length) return <div className="max-w-3xl mx-auto px-6 py-16 text-center text-slate-400">No conversations yet. Send or receive an offer to start one.</div>;
  const cur = active || convos[0];
  const thread = state.messages.filter(m => m.businessId === cur.businessId && m.investorId === cur.investorId);
  const send = () => { if (!text.trim()) return; actions.sendMessage(cur.businessId, cur.investorId, role, text.trim()); setText(''); };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 fade-in">
      <h1 className="text-2xl font-extrabold mb-6">Messages</h1>
      <div className="grid md:grid-cols-3 gap-5">
        <div className="space-y-2">
          {convos.map((c, i) => {
            const other = role === 'BUSINESS' ? investor(c.investorId)?.name : biz(c.businessId)?.legalName;
            const isActive = cur.businessId === c.businessId && cur.investorId === c.investorId;
            return <Card key={i} className={`p-3 ${isActive ? 'border-teal bg-teal/5' : ''}`} onClick={() => setActive(c)}><div className="font-semibold text-sm">{other}</div></Card>;
          })}
        </div>
        <Card className="md:col-span-2 p-5 flex flex-col h-[60vh]">
          <div className="border-b border-ink/5 pb-3 mb-3">
            <div className="font-bold">{role === 'BUSINESS' ? investor(cur.investorId)?.name : biz(cur.businessId)?.legalName}</div>
            {(() => {
              const email = role === 'BUSINESS' ? investor(cur.investorId)?.email : biz(cur.businessId)?.contactEmail;
              return email ? <a href={`mailto:${email}`} className="text-xs text-teal-deep font-semibold">or email directly: {email}</a> : null;
            })()}
          </div>
          <div className="flex-1 overflow-auto space-y-2">
            {thread.map(m => (
              <div key={m.id} className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${m.senderRole === role ? 'bg-teal text-white ml-auto' : 'bg-mist'}`}>{m.body}</div>
            ))}
            {!thread.length && <div className="text-slate-400 text-sm text-center mt-6">Say hello 👋</div>}
          </div>
          <div className="flex gap-2 mt-3">
            <PX.UI.Input placeholder="Type a message…" value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} />
            <Btn onClick={send}>Send</Btn>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// ADMIN SCREENING
// ----------------------------------------------------------------------------
PX.Pages.AdminScreening = function () {
  const { state, actions } = PX.useStore();
  const { Card, Btn, Badge, Avatar } = PX.UI;
  const CHECKS = ['EIN format valid', 'Business registration on file', 'Identity verified (KYB)', 'Financials provided', 'Sanctions screen clear'];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 fade-in">
      <h1 className="text-2xl font-extrabold mb-1">Screening &amp; Trust queue</h1>
      <p className="text-slate-500 mb-6">Only approved businesses appear in investor search. This verification is the product — and a paid step.</p>
      <div className="space-y-4">
        {state.businesses.map(b => (
          <Card key={b.id} className="p-5">
            <div className="flex items-center gap-3">
              <Avatar business={b} />
              <div className="flex-1">
                <div className="font-bold">{b.legalName}</div>
                <div className="text-xs text-slate-400">{b.industry} · {b.location} · seeking {PX.money(b.fundingAmountSought)}</div>
              </div>
              <PX.UI.Verified status={b.screeningStatus} />
            </div>
            <div className="grid sm:grid-cols-2 gap-1 mt-4">
              {CHECKS.map(c => <div key={c} className="text-sm text-slate-600 flex items-center gap-2"><span className="text-emerald-500">✓</span>{c}</div>)}
            </div>
            <div className="flex gap-2 mt-4">
              {b.screeningStatus !== 'APPROVED' && <Btn size="sm" onClick={() => actions.setScreening(b.id, 'APPROVED')}>Approve &amp; Verify</Btn>}
              {b.screeningStatus !== 'REJECTED' && <Btn size="sm" variant="ghost" onClick={() => actions.setScreening(b.id, 'REJECTED')}>Reject</Btn>}
              {b.screeningStatus === 'APPROVED' && <Btn size="sm" variant="outline" onClick={() => actions.setScreening(b.id, 'PENDING')}>Revoke</Btn>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// PRICING (the revenue model, made tangible)
// ----------------------------------------------------------------------------
PX.Pages.Pricing = function () {
  const { state, go } = PX.useStore();
  const { Card, Btn, Badge } = PX.UI;
  const role = state.session?.role;
  const Plan = ({ name, price, period, features, cta, highlight, onClick, disabled }) => (
    <Card className={`p-6 flex flex-col ${highlight ? 'ring-2 ring-teal' : ''}`}>
      {highlight && <Badge tone="teal">Most popular</Badge>}
      <div className="font-extrabold text-xl mt-1">{name}</div>
      <div className="mt-2"><span className="text-3xl font-extrabold">{price}</span><span className="text-slate-400 text-sm">{period}</span></div>
      <ul className="mt-4 space-y-2 text-sm text-slate-600 flex-1">
        {features.map((f, i) => <li key={i} className="flex gap-2"><span className="text-teal">✓</span>{f}</li>)}
      </ul>
      {cta && <Btn className="mt-5" variant={highlight ? 'primary' : 'outline'} onClick={onClick} disabled={disabled}>{cta}</Btn>}
    </Card>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 fade-in">
      <div className="text-center mb-3"><Badge tone="gold">Revenue model</Badge></div>
      <h1 className="text-3xl font-extrabold text-center">Free for investors. Fair for businesses.</h1>
      <p className="text-center text-slate-500 mt-2 max-w-2xl mx-auto">Investors browse and connect for free, always. We earn only from businesses — for verification and visibility — and never take a cut of any deal. That's what keeps Pitch of Passion a connection platform, not a broker.</p>

      <h2 className="font-bold text-slate-500 uppercase text-sm tracking-wide mt-12 mb-3">For businesses</h2>
      <div className="grid md:grid-cols-3 gap-5">
        <Plan name="Free" price="$0" period="" features={['Verified profile', 'Receive offers', 'Updates feed', 'Direct messaging']} />
        <Plan name="Verification" price="$199" period=" one-time" highlight
          features={['The Verified badge', 'KYB + document + identity checks', 'Listed in investor search', 'This is the trust that gets you seen']}
          cta={role === 'BUSINESS' ? 'You are verified ✓' : 'Get Verified'} disabled={role === 'BUSINESS'}
          onClick={() => alert('In production this runs KYB + doc review (demo).')} />
        <Plan name="Business Pro" price="$49" period="/mo"
          features={['Featured placement', '"Who viewed you" analytics', 'Priority in search', 'More document slots']}
          cta="Upgrade" onClick={() => alert('Business Pro (demo).')} />
      </div>

      <h2 className="font-bold text-slate-500 uppercase text-sm tracking-wide mt-12 mb-3">For investors</h2>
      <Card className="p-8 bg-gradient-to-br from-teal-deep to-ink text-white max-w-3xl">
        <div className="text-2xl font-extrabold">Always free. ♥</div>
        <p className="text-white/80 mt-2">Browse every verified business, see valuations and updates, and reach out — all free. No account needed until you contact someone, and we never take a cut of your deal.</p>
        <Btn variant="gold" className="mt-4" onClick={() => go('investor-search')}>Start browsing</Btn>
      </Card>

      <Card className="p-6 mt-10 bg-ink text-white/80">
        <div className="font-bold text-white">À-la-carte: Boost credits 🚀</div>
        <p className="text-sm mt-1">Businesses buy one-off Boosts ($99) to feature a raise at the top of search. The "tokens" idea — but only on optional visibility, never on the core connection.</p>
      </Card>
    </div>
  );
};

// ----------------------------------------------------------------------------
// INVESTOR "FOR YOU" — ranked matches feed (businesses can't spam; you pull)
// ----------------------------------------------------------------------------
PX.Pages.InvestorMatches = function () {
  const { currentUser: inv, state, actions, go } = PX.useStore();
  const { Card, Btn, Badge, Avatar } = PX.UI;
  const [prefsOpen, setPrefsOpen] = useState(false);
  if (!inv) return null;

  const myPitches = state.pitches.filter(p => p.investorId === inv.id);
  const pitchedIds = new Set(myPitches.map(p => p.businessId));
  const pitchNote = bid => (myPitches.find(p => p.businessId === bid) || {}).note;

  const matches = state.businesses
    .filter(b => b.screeningStatus === 'APPROVED')
    .map(b => ({ b, ...PX.matchScore(b, inv), pitched: pitchedIds.has(b.id) }))
    .filter(m => m.score >= 40)
    .sort((a, c) => (c.pitched - a.pitched) || (c.score - a.score));

  const hasCriteria = (inv.industriesOfInterest || []).length || (inv.preferredInstruments || []).length || (inv.preferredStages || []).length;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-2">
        <h1 className="text-2xl font-extrabold">For you</h1>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-600 cursor-pointer">
            <input type="checkbox" checked={!!inv.openToPitches} onChange={e => actions.updateInvestor(inv.id, { openToPitches: e.target.checked })} />
            Open to pitches
          </label>
          <Btn variant="outline" size="sm" onClick={() => setPrefsOpen(true)}>Edit preferences</Btn>
        </div>
      </div>
      <p className="text-slate-500 mb-6">Verified businesses matched to your thesis, ranked by fit. You choose who to reach out to — nobody can flood your inbox.</p>

      {!hasCriteria && (
        <Card className="p-8 text-center bg-gradient-to-br from-teal-deep to-ink text-white mb-6">
          <div className="text-xl font-extrabold">Tell us what you're looking for ♥</div>
          <p className="text-white/80 mt-2">Set your industries, stages, and check size — we'll surface the best-fit businesses right here.</p>
          <Btn variant="gold" className="mt-4" onClick={() => setPrefsOpen(true)}>Set your preferences</Btn>
        </Card>
      )}

      <div className="space-y-4">
        {matches.map(({ b, score, reasons, pitched }) => (
          <Card key={b.id} className="p-5" onClick={() => go('business-profile', { id: b.id })}>
            <div className="flex items-start gap-3">
              <Avatar business={b} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="font-bold">{b.legalName}</div>
                  {pitched && <Badge tone="gold">♥ Pitching you</Badge>}
                  <Badge tone="teal">{score}% match</Badge>
                </div>
                <div className="text-sm text-slate-500">{b.tagline} · {b.location}</div>
                <div className="flex gap-1.5 mt-2 flex-wrap">{reasons.map((r, i) => <Badge key={i}>{r}</Badge>)}</div>
                {b.videoUrl && (
                  <button onClick={e => { e.stopPropagation(); go('reels', { id: b.id }); }} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep hover:underline">
                    ▶ Watch pitch{state.likes.some(l => l.investorId === inv.id && l.businessId === b.id) ? ' · ♥ Liked' : ''}
                  </button>
                )}
                {pitched && pitchNote(b.id) && (
                  <div className="mt-3 text-sm text-slate-700 bg-gold/10 border border-gold/30 rounded-xl p-3">“{pitchNote(b.id)}”</div>
                )}
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs text-slate-400">Seeking</div>
                <div className="font-bold">{PX.money(b.fundingAmountSought)}</div>
                <div className="text-xs text-slate-400 mt-1">{b.preferredInstrument}</div>
              </div>
            </div>
          </Card>
        ))}
        {hasCriteria && !matches.length && (
          <div className="text-center text-slate-400 py-10">No matches yet — try widening your preferences, or <span className="underline cursor-pointer" onClick={() => go('investor-search')}>browse everything</span>.</div>
        )}
      </div>

      {prefsOpen && <PX.Pages._InvestorPrefsModal investor={inv} onClose={() => setPrefsOpen(false)} />}
    </div>
  );
};

PX.Pages._InvestorPrefsModal = function ({ investor, onClose }) {
  const { actions } = PX.useStore();
  const { Modal, Btn, Field, Input } = PX.UI;
  const [form, setForm] = useState({
    industriesOfInterest: investor.industriesOfInterest || [],
    preferredStages: investor.preferredStages || [],
    preferredInstruments: investor.preferredInstruments || [],
    typicalCheckMin: investor.typicalCheckMin || 0,
    typicalCheckMax: investor.typicalCheckMax || 0,
    geoPreference: investor.geoPreference || 'US Nationwide',
  });
  const toggle = (key, val) => setForm(f => ({ ...f, [key]: f[key].includes(val) ? f[key].filter(x => x !== val) : [...f[key], val] }));
  const Chip = ({ active, onClick, children }) => (
    <button onClick={onClick} className={`px-3 py-1.5 rounded-full text-sm font-semibold border ${active ? 'border-teal bg-teal/10 text-teal-deep' : 'border-ink/10 text-slate-500'}`}>{children}</button>
  );
  const save = () => { actions.updateInvestor(investor.id, { ...form, typicalCheckMin: Number(form.typicalCheckMin), typicalCheckMax: Number(form.typicalCheckMax) }); onClose(); };
  return (
    <Modal open onClose={onClose} title="Your match preferences">
      <div className="space-y-4">
        <div>
          <div className="text-xs font-semibold text-slate-500 mb-2">Industries</div>
          <div className="flex flex-wrap gap-2">{PX.INDUSTRIES.map(i => <Chip key={i} active={form.industriesOfInterest.includes(i)} onClick={() => toggle('industriesOfInterest', i)}>{i}</Chip>)}</div>
        </div>
        <div>
          <div className="text-xs font-semibold text-slate-500 mb-2">Stages</div>
          <div className="flex flex-wrap gap-2">{PX.STAGES.map(i => <Chip key={i} active={form.preferredStages.includes(i)} onClick={() => toggle('preferredStages', i)}>{i}</Chip>)}</div>
        </div>
        <div>
          <div className="text-xs font-semibold text-slate-500 mb-2">Instruments</div>
          <div className="flex flex-wrap gap-2">{PX.INSTRUMENTS.map(i => <Chip key={i} active={form.preferredInstruments.includes(i)} onClick={() => toggle('preferredInstruments', i)}>{i}</Chip>)}</div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Min check ($)"><Input type="number" value={form.typicalCheckMin} onChange={e => setForm({ ...form, typicalCheckMin: e.target.value })} /></Field>
          <Field label="Max check ($)"><Input type="number" value={form.typicalCheckMax} onChange={e => setForm({ ...form, typicalCheckMax: e.target.value })} /></Field>
        </div>
        <Field label="Geography"><Input value={form.geoPreference} onChange={e => setForm({ ...form, geoPreference: e.target.value })} /></Field>
      </div>
      <div className="flex gap-2 mt-5"><Btn onClick={save}>Save preferences</Btn><Btn variant="ghost" onClick={onClose}>Cancel</Btn></div>
    </Modal>
  );
};

// ----------------------------------------------------------------------------
// BUSINESS "FIND INVESTORS" — match-gated, capped pitching
// ----------------------------------------------------------------------------
PX.Pages.BusinessFindInvestors = function () {
  const { currentUser: b, state } = PX.useStore();
  const { Card, Btn, Badge } = PX.UI;
  const [pitchTo, setPitchTo] = useState(null);
  if (!b) return null;

  const used = state.pitches.filter(p => p.businessId === b.id).length;
  const remaining = Math.max(0, PX.FREE_PITCHES - used);
  const pitchedIds = new Set(state.pitches.filter(p => p.businessId === b.id).map(p => p.investorId));

  const matches = state.investors
    .map(inv => ({ inv, ...PX.matchScore(b, inv) }))
    .filter(m => m.score >= 50 && m.inv.openToPitches)
    .sort((a, c) => c.score - a.score);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-2">
        <h1 className="text-2xl font-extrabold">Find investors</h1>
        <Badge tone={remaining ? 'teal' : 'amber'}>{used} of {PX.FREE_PITCHES} pitches used</Badge>
      </div>
      <p className="text-slate-500 mb-6">These investors' stated criteria fit {b.legalName}. Pitch the ones you love — your note lands in their personal "For You" feed. You can only reach investors you genuinely match, so it never feels like spam.</p>

      {b.screeningStatus !== 'APPROVED' && (
        <Card className="p-4 mb-5 bg-amber-50 border-amber-200 text-sm text-amber-900">⏳ You can pitch investors once your business is verified.</Card>
      )}

      <div className="space-y-4">
        {matches.map(({ inv, score, reasons }) => {
          const done = pitchedIds.has(inv.id);
          return (
            <Card key={inv.id} className="p-5">
              <div className="flex items-start gap-3">
                <div className="text-3xl">{inv.photo}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="font-bold">{inv.name}</div>
                    <Badge tone="teal">{score}% match</Badge>
                  </div>
                  <div className="text-xs text-slate-400">{inv.title}{inv.company ? ', ' + inv.company : ''}</div>
                  {inv.investmentThesis && <div className="text-sm text-slate-600 mt-1">“{inv.investmentThesis}”</div>}
                  <div className="flex gap-1.5 mt-2 flex-wrap">{reasons.map((r, i) => <Badge key={i}>{r}</Badge>)}</div>
                </div>
                <div className="shrink-0">
                  {done ? <Badge tone="green">✓ Pitch sent</Badge>
                    : <Btn size="sm" disabled={!remaining || b.screeningStatus !== 'APPROVED'} onClick={() => setPitchTo(inv)}>Send pitch</Btn>}
                </div>
              </div>
            </Card>
          );
        })}
        {!matches.length && <div className="text-center text-slate-400 py-10">No matching investors are open to pitches right now. As more investors join and set their thesis, your best-fit matches will appear here.</div>}
      </div>

      {pitchTo && <PX.Pages._PitchModal business={b} investor={pitchTo} onClose={() => setPitchTo(null)} />}
    </div>
  );
};

PX.Pages._PitchModal = function ({ business, investor, onClose }) {
  const { actions } = PX.useStore();
  const { Modal, Btn } = PX.UI;
  const [note, setNote] = useState('');
  const submit = () => {
    actions.sendPitch(business.id, investor.id, note.trim());
    onClose();
    alert(`♥ Pitch sent to ${investor.name} (demo). It now appears in their For You feed.`);
  };
  return (
    <Modal open onClose={onClose} title={`Pitch to ${investor.name}`}>
      <p className="text-sm text-slate-500 mb-3">Add a short, heartfelt note on why you're a fit. It shows alongside your profile in their feed.</p>
      <PX.UI.Textarea rows={3} maxLength={140} value={note} onChange={e => setNote(e.target.value)} placeholder={`Hi ${investor.name.split(' ')[0]} — here's why we'd love your backing…`} />
      <div className="text-[11px] text-slate-400 mt-1 text-right">{note.length}/140</div>
      <div className="flex gap-2 mt-4"><Btn disabled={!note.trim()} onClick={submit}>Send pitch</Btn><Btn variant="ghost" onClick={onClose}>Cancel</Btn></div>
    </Modal>
  );
};

// ----------------------------------------------------------------------------
// PITCH REELS — TikTok-style video feed; swipe (buttons/arrows) left=pass, right=like
// ----------------------------------------------------------------------------
PX.Pages.PitchReels = function () {
  const { state, currentUser, actions, go, route } = PX.useStore();
  const { Card, Btn, Badge } = PX.UI;
  const role = state.session?.role;
  const isInvestor = role === 'INVESTOR';
  const me = isInvestor ? currentUser : null;

  const likeCount = bid => state.likes.filter(l => l.businessId === bid).length;

  // ranked feed: by match for investors, by popularity otherwise
  let reel = state.businesses.filter(b => b.screeningStatus === 'APPROVED' && b.videoUrl);
  reel = me
    ? reel.map(b => ({ b, s: PX.matchScore(b, me).score })).sort((a, c) => c.s - a.s).map(x => x.b)
    : reel.slice().sort((a, c) => likeCount(c.id) - likeCount(a.id));

  const startId = route.params.id;
  const [idx, setIdx] = useState(() => startId ? Math.max(0, reel.findIndex(b => b.id === startId)) : 0);
  const [passed, setPassed] = useState(new Set());
  const [signup, setSignup] = useState(null);
  const [showComments, setShowComments] = useState(false);

  const visible = reel.filter(b => !passed.has(b.id));
  const cur = visible[idx] || null;
  const liked = b => me && state.likes.some(l => l.investorId === me.id && l.businessId === b.id);

  const advance = () => { setShowComments(false); setIdx(i => i + 1); };
  const doPass = () => { if (cur) { setShowComments(false); setPassed(p => new Set(p).add(cur.id)); } };
  const doLike = () => {
    if (!cur) return;
    if (!isInvestor) { setSignup(cur); return; }
    actions.toggleLike(me.id, cur.id);
    advance();
  };
  const share = b => {
    const url = location.origin + location.pathname + '#pitch-' + b.id;
    try { navigator.clipboard.writeText(url); } catch (e) {}
    alert('🔗 Share link copied (demo):\n' + url);
  };

  // arrow keys: ← pass, → like  (no deps so closures stay fresh)
  useEffect(() => {
    const h = e => { if (e.key === 'ArrowRight') doLike(); else if (e.key === 'ArrowLeft') doPass(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  if (!cur) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center fade-in">
        <div className="text-5xl mb-3">🎬</div>
        <h1 className="text-2xl font-extrabold">You're all caught up</h1>
        <p className="text-slate-500 mt-2">No more pitch videos in your feed right now.</p>
        <div className="flex gap-2 justify-center mt-5">
          <Btn onClick={() => { setPassed(new Set()); setIdx(0); }}>Watch again</Btn>
          <Btn variant="outline" onClick={() => go(isInvestor ? 'investor-matches' : 'investor-search')}>Back to browse</Btn>
        </div>
      </div>
    );
  }

  const b = cur;
  const lc = likeCount(b.id);
  const myComments = state.comments.filter(c => c.businessId === b.id);

  return (
    <div className="max-w-md mx-auto px-4 py-6 fade-in">
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-xl font-extrabold">Pitch Reels</h1>
        <Badge>{idx + 1} / {visible.length}</Badge>
      </div>

      <Card className="overflow-hidden">
        <div className="relative bg-black">
          <video key={b.id} src={b.videoUrl} autoPlay muted loop playsInline controls className="w-full h-[56vh] object-cover" />
          {me && <div className="absolute top-3 left-3"><Badge tone="teal">{PX.matchScore(b, me).score}% match</Badge></div>}
          <div className="absolute top-3 right-3"><Badge tone="gold">♥ {lc}</Badge></div>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2">
            <div className="text-2xl">{b.logo}</div>
            <div className="flex-1 min-w-0">
              <div className="font-bold truncate">{b.legalName}</div>
              <div className="text-xs text-slate-500 truncate">{b.tagline}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Seeking</div>
              <div className="font-bold text-sm">{PX.money(b.fundingAmountSought)}</div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 mt-4">
            <button onClick={doPass} className="flex flex-col items-center gap-1 py-2 rounded-xl border border-ink/10 hover:border-rose-300 text-rose-500">
              <span className="text-xl leading-none">✕</span><span className="text-[11px] font-semibold">Pass</span>
            </button>
            <button onClick={() => setShowComments(s => !s)} className="flex flex-col items-center gap-1 py-2 rounded-xl border border-ink/10 hover:border-teal text-slate-600">
              <span className="text-xl leading-none">💬</span><span className="text-[11px] font-semibold">{myComments.length}</span>
            </button>
            <button onClick={() => share(b)} className="flex flex-col items-center gap-1 py-2 rounded-xl border border-ink/10 hover:border-teal text-slate-600">
              <span className="text-xl leading-none">↗</span><span className="text-[11px] font-semibold">Share</span>
            </button>
            <button onClick={doLike} className={`flex flex-col items-center gap-1 py-2 rounded-xl border ${liked(b) ? 'border-teal bg-teal/10 text-teal-deep' : 'border-ink/10 hover:border-teal text-teal-deep'}`}>
              <span className="text-xl leading-none">♥</span><span className="text-[11px] font-semibold">{liked(b) ? 'Liked' : 'Like'}</span>
            </button>
          </div>
          <div className="text-center text-[11px] text-slate-400 mt-2">← pass · like → · or tap the buttons</div>

          <Btn size="sm" variant="ghost" className="!px-0 mt-2" onClick={() => go('business-profile', { id: b.id })}>View full profile →</Btn>

          {showComments && (
            <div className="mt-3 border-t border-ink/5 pt-3">
              <div className="space-y-2 max-h-44 overflow-auto">
                {myComments.map(c => (
                  <div key={c.id} className="text-sm"><span className="font-semibold">{c.author}:</span> <span className="text-slate-600">{c.body}</span></div>
                ))}
                {!myComments.length && <div className="text-slate-400 text-sm">No comments yet — be the first.</div>}
              </div>
              <PX.Pages._CommentBox business={b} />
            </div>
          )}
        </div>
      </Card>

      {signup && <PX.Pages._SignupModal business={signup} onClose={() => setSignup(null)} onDone={(newId) => { const tgt = signup; setSignup(null); actions.toggleLike(newId, tgt.id); advance(); }} />}
    </div>
  );
};

PX.Pages._CommentBox = function ({ business }) {
  const { state, currentUser, actions } = PX.useStore();
  const { Btn } = PX.UI;
  const role = state.session?.role;
  const [text, setText] = useState('');
  if (role !== 'INVESTOR' && role !== 'BUSINESS') {
    return <div className="text-xs text-slate-400 mt-2">Tap ♥ Like to create a free profile and join the conversation.</div>;
  }
  const author = role === 'BUSINESS' ? currentUser.legalName + ' (founder)' : currentUser.name;
  const send = () => { if (!text.trim()) return; actions.addComment(business.id, author, text.trim()); setText(''); };
  return (
    <div className="flex gap-2 mt-2">
      <PX.UI.Input placeholder="Add a comment…" value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} />
      <Btn size="sm" onClick={send}>Post</Btn>
    </div>
  );
};
