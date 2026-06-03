// app.js — top nav, router, root render.
window.PX = window.PX || {};

function NavBar() {
  const { state, currentUser, go, actions, route } = PX.useStore();
  const { Btn } = PX.UI;
  const role = state.session?.role;

  const links = role === 'BUSINESS'
    ? [['Dashboard', 'business-dashboard'], ['Find investors', 'business-pitch'], ['Offers', 'business-offers'], ['Messages', 'messages'], ['Pricing', 'pricing']]
    : role === 'INVESTOR'
    ? [['For You', 'investor-matches'], ['Reels', 'reels'], ['Browse', 'investor-search'], ['My offers', 'investor-offers'], ['Messages', 'messages']]
    : role === 'ADMIN'
    ? [['Screening', 'admin-screening']]
    : [['Pitch Reels', 'reels'], ['Browse businesses', 'investor-search'], ['For businesses', 'pricing']];

  const label = role === 'BUSINESS' ? currentUser?.legalName
    : role === 'INVESTOR' ? currentUser?.name
    : role === 'ADMIN' ? 'Admin' : null;

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-ink/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="cursor-pointer" onClick={() => go(role ? (role === 'BUSINESS' ? 'business-dashboard' : role === 'INVESTOR' ? 'investor-matches' : 'admin-screening') : 'landing')}>
          <PX.UI.Logo />
        </div>
        <div className="hidden md:flex items-center gap-1">
          {links.map(([t, r]) => (
            <button key={r} onClick={() => go(r)} className={`px-3 py-2 rounded-lg text-sm font-semibold ${route.name === r ? 'text-teal-deep bg-teal/10' : 'text-slate-500 hover:text-ink'}`}>{t}</button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {role ? (
            <>
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-600 max-w-[160px] truncate">{label}</span>
              </div>
              <Btn variant="ghost" size="sm" onClick={() => actions.logout()}>Log out</Btn>
            </>
          ) : (
            <Btn size="sm" onClick={() => go('login')}>Sign in</Btn>
          )}
        </div>
      </div>
    </nav>
  );
}

function Router() {
  const { route } = PX.useStore();
  const P = PX.Pages;
  const map = {
    'landing': P.Landing,
    'login': P.Login,
    'pricing': P.Pricing,
    'business-dashboard': P.BusinessDashboard,
    'business-edit': P.BusinessEdit,
    'business-offers': P.BusinessOffers,
    'business-pitch': P.BusinessFindInvestors,
    'investor-search': P.InvestorSearch,
    'investor-matches': P.InvestorMatches,
    'reels': P.PitchReels,
    'business-profile': P.BusinessProfile,
    'investor-offers': P.InvestorOffers,
    'messages': P.Messages,
    'admin-screening': P.AdminScreening,
  };
  const Page = map[route.name] || P.Landing;
  return <Page />;
}

function DemoBar() {
  const { actions, state, go } = PX.useStore();
  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 bg-ink text-white text-xs px-3 py-2 rounded-full shadow-xl">
      <span className="opacity-70">Pitch of Passion demo</span>
      <button className="underline hover:text-gold" onClick={() => go('login')}>Switch role</button>
      <button className="underline hover:text-gold" onClick={() => { if (confirm('Reset all demo data?')) actions.resetDemo(); }}>Reset</button>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <div className="flex-1"><Router /></div>
      <DemoBar />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <PX.StoreProvider><App /></PX.StoreProvider>
);
