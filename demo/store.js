// store.js — global state, persistence, and actions. Hangs off window.PX.
window.PX = window.PX || {};
const { useState, useEffect, useContext, createContext, useMemo } = React;

const STORAGE_KEY = 'verra_demo_v3'; // bumped: added pitches, likes, comments, video

function freshState() {
  return {
    businesses: JSON.parse(JSON.stringify(PX.seedBusinesses)),
    investors:  JSON.parse(JSON.stringify(PX.seedInvestors)),
    offers:     JSON.parse(JSON.stringify(PX.seedOffers)),
    messages:   JSON.parse(JSON.stringify(PX.seedMessages)),
    pitches:    JSON.parse(JSON.stringify(PX.seedPitches)),
    likes:      JSON.parse(JSON.stringify(PX.seedLikes)),
    comments:   JSON.parse(JSON.stringify(PX.seedComments)),
    session:    null, // { role, id }
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return freshState();
}

const StoreCtx = createContext(null);
PX.useStore = () => useContext(StoreCtx);

PX.StoreProvider = function ({ children }) {
  const [state, setState] = useState(load);
  const [route, setRoute] = useState({ name: 'landing', params: {} });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }, [state]);

  const go = (name, params = {}) => { setRoute({ name, params }); window.scrollTo(0, 0); };

  const actions = {
    resetDemo() { localStorage.removeItem(STORAGE_KEY); setState(freshState()); go('landing'); },

    loginAs(role, id) { setState(s => ({ ...s, session: { role, id } })); },
    logout() { setState(s => ({ ...s, session: null })); go('landing'); },

    // free investor sign-up — creates a profile and logs them in
    signupInvestor(profile) {
      const id = 'i' + Date.now();
      const inv = { id, userId: 'u' + id, photo: '🙂', saved: [], openToPitches: true, ...profile };
      setState(s => ({ ...s, investors: [...s.investors, inv], session: { role: 'INVESTOR', id } }));
      return id;
    },
    updateInvestor(id, patch) {
      setState(s => ({ ...s, investors: s.investors.map(i => i.id === id ? { ...i, ...patch } : i) }));
    },
    // business → matched investor pitch (surfaces in that investor's For You feed)
    sendPitch(businessId, investorId, note) {
      const pitch = { id: 'p' + Date.now(), businessId, investorId, note, daysAgo: 0 };
      setState(s => ({ ...s, pitches: [pitch, ...s.pitches] }));
    },
    // Pitch Reels: swipe-right like (toggle) + comments
    toggleLike(investorId, businessId) {
      setState(s => {
        const exists = s.likes.some(l => l.investorId === investorId && l.businessId === businessId);
        return { ...s, likes: exists
          ? s.likes.filter(l => !(l.investorId === investorId && l.businessId === businessId))
          : [{ investorId, businessId, daysAgo: 0 }, ...s.likes] };
      });
    },
    addComment(businessId, author, body) {
      const c = { id: 'c' + Date.now(), businessId, author, body, daysAgo: 0 };
      setState(s => ({ ...s, comments: [...s.comments, c] }));
    },
    boostBusiness(id) {
      setState(s => ({ ...s, businesses: s.businesses.map(b => b.id === id ? { ...b, boosted: true } : b) }));
    },

    updateBusiness(id, patch) {
      setState(s => ({ ...s, businesses: s.businesses.map(b => b.id === id ? { ...b, ...patch } : b) }));
    },
    addUpdate(businessId, body) {
      setState(s => ({ ...s, businesses: s.businesses.map(b => b.id === businessId
        ? { ...b, updates: [{ id: 'u' + Date.now(), body, daysAgo: 0 }, ...b.updates] } : b) }));
    },

    // screening (admin)
    setScreening(businessId, status) {
      setState(s => ({ ...s, businesses: s.businesses.map(b => b.id === businessId
        ? { ...b, screeningStatus: status } : b) }));
    },

    // offers
    sendOffer(offer) {
      const full = { id: 'o' + Date.now(), status: 'PENDING', daysAgo: 0, ...offer };
      setState(s => ({ ...s, offers: [full, ...s.offers] }));
      return full;
    },
    setOfferStatus(offerId, status) {
      setState(s => ({ ...s, offers: s.offers.map(o => o.id === offerId ? { ...o, status } : o) }));
    },

    // messaging
    sendMessage(businessId, investorId, senderRole, body) {
      const msg = { id: 'm' + Date.now(), businessId, investorId, senderRole, body, daysAgo: 0 };
      setState(s => ({ ...s, messages: [...s.messages, msg] }));
    },
    saveBusiness(investorId, businessId) {
      setState(s => ({ ...s, investors: s.investors.map(i => {
        if (i.id !== investorId) return i;
        const saved = i.saved || [];
        return { ...i, saved: saved.includes(businessId) ? saved.filter(x => x !== businessId) : [...saved, businessId] };
      }) }));
    },
  };

  // convenience selectors
  const currentUser = useMemo(() => {
    if (!state.session) return null;
    if (state.session.role === 'BUSINESS') return state.businesses.find(b => b.id === state.session.id);
    if (state.session.role === 'INVESTOR') return state.investors.find(i => i.id === state.session.id);
    return { role: 'ADMIN' };
  }, [state]);

  const value = { state, setState, actions, route, go, currentUser };
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
};
