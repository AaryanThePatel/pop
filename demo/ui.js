// ui.js — reusable presentational components. Hangs off window.PX.UI
window.PX = window.PX || {};
PX.UI = {};
const { useState } = React;

PX.UI.Btn = function ({ children, onClick, variant = 'primary', size = 'md', className = '', disabled }) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition active:scale-[.98] disabled:opacity-40 disabled:cursor-not-allowed';
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' };
  const variants = {
    primary: 'bg-teal text-white hover:bg-teal-deep shadow-lg shadow-teal/20',
    gold: 'bg-gold text-ink hover:brightness-105 shadow-lg shadow-gold/20',
    dark: 'bg-ink text-white hover:bg-ink-soft',
    ghost: 'bg-transparent text-ink hover:bg-ink/5',
    outline: 'border border-ink/15 text-ink hover:border-teal hover:text-teal-deep bg-white',
  };
  return <button onClick={onClick} disabled={disabled} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>{children}</button>;
};

PX.UI.Badge = function ({ children, tone = 'slate' }) {
  const tones = {
    slate: 'bg-slate-100 text-slate-600',
    teal: 'bg-teal/10 text-teal-deep',
    gold: 'bg-gold/15 text-amber-700',
    green: 'bg-emerald-100 text-emerald-700',
    red: 'bg-rose-100 text-rose-700',
    amber: 'bg-amber-100 text-amber-700',
    blue: 'bg-blue-100 text-blue-700',
  };
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${tones[tone]}`}>{children}</span>;
};

PX.UI.Verified = function ({ status }) {
  if (status === 'APPROVED') return <PX.UI.Badge tone="teal">✓ Verified</PX.UI.Badge>;
  if (status === 'PENDING') return <PX.UI.Badge tone="amber">⏳ Pending review</PX.UI.Badge>;
  return <PX.UI.Badge tone="red">✗ Rejected</PX.UI.Badge>;
};

PX.UI.Card = function ({ children, className = '', onClick }) {
  return <div onClick={onClick} className={`bg-white rounded-2xl border border-ink/5 shadow-sm ${onClick ? 'cursor-pointer hover:shadow-md hover:border-teal/30 transition' : ''} ${className}`}>{children}</div>;
};

PX.UI.Logo = function ({ size = 'md' }) {
  const s = size === 'lg' ? 'text-xl' : 'text-lg';
  return (
    <div className="flex items-center gap-2">
      <div className={`${size === 'lg' ? 'w-10 h-10' : 'w-8 h-8'} rounded-xl bg-gradient-to-br from-teal to-ink flex items-center justify-center text-white font-extrabold`}>♥</div>
      <span className={`font-extrabold tracking-tight ${s}`}>Pitch of Passion</span>
    </div>
  );
};

// Valuation estimate card with mandatory disclaimer
PX.UI.ValuationCard = function ({ business, compact }) {
  const v = PX.estimateValuation(business);
  if (!v.mid) return (
    <PX.UI.Card className="p-5">
      <div className="text-sm text-slate-500">{v.note}</div>
    </PX.UI.Card>
  );
  return (
    <PX.UI.Card className="p-5">
      <div className="flex items-center justify-between mb-1">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Estimated valuation</div>
        <PX.UI.Badge tone="slate">Estimate</PX.UI.Badge>
      </div>
      <div className="text-2xl font-extrabold text-ink">{PX.money(v.low)} – {PX.money(v.high)}</div>
      <div className="text-sm text-teal-deep font-semibold mt-0.5">Midpoint {PX.money(v.mid)}</div>
      {!compact && <div className="mt-2 text-xs text-slate-500">{v.note}</div>}
      <div className="mt-3 text-[11px] leading-snug text-slate-400 border-t border-ink/5 pt-2">
        ⚠️ Estimate only — not an appraisal, not investment advice. Pitch of Passion connects parties and does not value or sell securities.
      </div>
    </PX.UI.Card>
  );
};

PX.UI.Field = function ({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-slate-500">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
};

PX.UI.Input = function (props) {
  return <input {...props} className={`w-full rounded-xl border border-ink/10 px-3 py-2 text-sm focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none ${props.className || ''}`} />;
};
PX.UI.Select = function ({ children, ...props }) {
  return <select {...props} className="w-full rounded-xl border border-ink/10 px-3 py-2 text-sm bg-white focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none">{children}</select>;
};
PX.UI.Textarea = function (props) {
  return <textarea {...props} className="w-full rounded-xl border border-ink/10 px-3 py-2 text-sm focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none" />;
};

PX.UI.Stat = function ({ label, value, sub }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-slate-400 font-semibold">{label}</div>
      <div className="text-lg font-extrabold text-ink">{value}</div>
      {sub && <div className="text-xs text-slate-400">{sub}</div>}
    </div>
  );
};

PX.UI.Avatar = function ({ business }) {
  return (
    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ background: (business.color || '#0fae9e') + '20' }}>
      {business.logo || '🏢'}
    </div>
  );
};

// Simple modal
PX.UI.Modal = function ({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-auto fade-in" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink/5 sticky top-0 bg-white">
          <h3 className="font-extrabold text-lg">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-ink text-xl leading-none">×</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};
