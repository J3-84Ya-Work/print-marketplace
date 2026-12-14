'use client';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ChevronDown, ShieldCheck, BrainCircuit, X, SlidersHorizontal, Search } from 'lucide-react';

/* ── Collapsible section ── */
function Section({ title, icon: Icon, iconColor, count = 0, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border last:border-0">
      <button onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full py-3 text-left group">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={13} style={{ color: iconColor || 'hsl(var(--muted-foreground))' }} />}
          <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{title}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {count > 0 && (
            <span className="text-[10px] bg-primary text-primary-foreground rounded-full w-4 h-4 flex items-center justify-center font-bold">{count}</span>
          )}
          <ChevronDown size={13} className={`text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? 'max-h-96 pb-3' : 'max-h-0'}`}>
        {children}
      </div>
    </div>
  );
}

/* ── Radio option ── */
function RadioOption({ label, value, current, onChange, count }) {
  const active = current === value;
  return (
    <button onClick={() => onChange(value)}
      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-sm transition-all duration-150 ${
        active ? 'bg-primary/10 text-primary font-semibold' : 'text-muted-foreground hover:bg-accent hover:text-foreground'
      }`}>
      <div className="flex items-center gap-2.5">
        <div className={`w-3.5 h-3.5 rounded-full border-2 flex-shrink-0 transition-colors flex items-center justify-center ${active ? 'border-primary' : 'border-muted-foreground/30'}`}>
          {active && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
        </div>
        {label}
      </div>
      {count !== undefined && (
        <span className={`text-[11px] tabular-nums ${active ? 'text-primary/70' : 'text-muted-foreground/60'}`}>{count}</span>
      )}
    </button>
  );
}

/* ── Checkbox option ── */
function CheckOption({ label, count }) {
  const [checked, setChecked] = useState(false);
  return (
    <button onClick={() => setChecked(c => !c)}
      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-sm transition-all duration-150 ${
        checked ? 'bg-primary/10 text-primary font-semibold' : 'text-muted-foreground hover:bg-accent hover:text-foreground'
      }`}>
      <div className="flex items-center gap-2.5">
        <div className={`w-3.5 h-3.5 rounded border-2 flex-shrink-0 transition-colors flex items-center justify-center ${checked ? 'border-primary bg-primary' : 'border-muted-foreground/30'}`}>
          {checked && <svg viewBox="0 0 10 8" fill="none" className="w-2.5 h-2"><polyline points="1,4 4,7 9,1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
        </div>
        {label}
      </div>
      {count !== undefined && (
        <span className={`text-[11px] tabular-nums ${checked ? 'text-primary/70' : 'text-muted-foreground/60'}`}>{count}</span>
      )}
    </button>
  );
}

/* ── Main export ── */
export default function FilterPanel({ cond, setCond, loc, setLoc, onlyVerified, setOV, hasFilters, clearFilters, onAIClick }) {
  const [minPrice, setMin] = useState('');
  const [maxPrice, setMax] = useState('');
  const [searchIn, setSearchIn] = useState('');

  const CONDS = [
    { v:'all', l:'All Conditions', n:1200 },
    { v:'new',  l:'New',           n:431  },
    { v:'used', l:'Used / 2nd Hand', n:598 },
    { v:'dead', l:'Dead Stock',    n:171  },
  ];
  const LOCS = [
    { v:'All India',  n:1200 }, { v:'Indore', n:186 }, { v:'Mumbai', n:203 },
    { v:'Delhi NCR',  n:178  }, { v:'Pune',   n:142 }, { v:'Surat',  n:98  },
    { v:'Chennai',    n:87   }, { v:'Bengaluru', n:112 },
  ];
  const BRANDS = [
    { l:'Heidelberg', n:312 }, { l:'Ryobi',  n:198 }, { l:'Komori', n:143 },
    { l:'Konica',     n:167 }, { l:'Ricoh',  n:89  }, { l:'Canon',  n:76  },
  ];
  const GSM = [
    { l:'60–80 GSM (News)', n:45 }, { l:'90–115 GSM (Office)', n:89 },
    { l:'130 GSM (Art)',    n:67 }, { l:'150–170 GSM (Premium)', n:43 },
    { l:'200+ GSM (Board)', n:31 },
  ];

  const activeCount = (cond !== 'all' ? 1 : 0) + (loc !== 'All India' ? 1 : 0) + (onlyVerified ? 1 : 0);

  return (
    <aside className="w-60 flex-shrink-0 space-y-3 sticky overflow-y-auto" style={{ top:'124px', height:'calc(100vh - 130px)', scrollbarWidth:'none' }}>

      {/* Active filters banner */}
      {hasFilters && (
        <div className="bg-primary/8 border border-primary/20 rounded-xl px-3.5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={13} className="text-primary" />
            <span className="text-sm font-semibold text-primary">{activeCount} filter{activeCount !== 1 ? 's' : ''} active</span>
          </div>
          <button onClick={clearFilters} className="flex items-center gap-1 text-xs text-primary/70 hover:text-primary font-medium transition-colors">
            <X size={11} /> Clear
          </button>
        </div>
      )}

      {/* Search within results */}
      <div className="sidebar-card py-3">
        <div className="relative">
          <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={searchIn} onChange={e => setSearchIn(e.target.value)}
            placeholder="Search within results…" className="pl-8 h-8 text-xs" />
        </div>
      </div>

      {/* Main filter card */}
      <div className="sidebar-card divide-y divide-border py-1">

        {/* Verified toggle */}
        <div className="py-3">
          <button onClick={() => setOV(v => !v)}
            className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg transition-all ${onlyVerified ? 'bg-primary/10' : 'hover:bg-accent'}`}>
            <div className="flex items-center gap-2">
              <ShieldCheck size={13} className={onlyVerified ? 'text-primary' : 'text-muted-foreground'} />
              <span className={`text-sm font-semibold ${onlyVerified ? 'text-primary' : 'text-foreground'}`}>Verified Sellers Only</span>
            </div>
            <div className={`relative w-8 h-[18px] rounded-full transition-colors duration-200 flex-shrink-0 ${onlyVerified ? 'bg-primary' : 'bg-muted-foreground/25'}`}>
              <div className={`absolute top-0.5 w-[14px] h-[14px] bg-white rounded-full shadow-sm transition-all duration-200 ${onlyVerified ? 'left-[18px]' : 'left-0.5'}`} />
            </div>
          </button>
        </div>

        {/* Condition */}
        <Section title="Condition" count={cond !== 'all' ? 1 : 0}>
          {CONDS.map(({ v, l, n }) => (
            <RadioOption key={v} label={l} value={v} current={cond} onChange={setCond} count={n} />
          ))}
        </Section>

        {/* Location */}
        <Section title="Location" count={loc !== 'All India' ? 1 : 0}>
          {LOCS.map(({ v, n }) => (
            <RadioOption key={v} label={v} value={v} current={loc} onChange={setLoc} count={n} />
          ))}
        </Section>

        {/* Machine Brand */}
        <Section title="Machine Brand" defaultOpen={false}>
          {BRANDS.map(({ l, n }) => <CheckOption key={l} label={l} count={n} />)}
        </Section>

        {/* Paper GSM */}
        <Section title="Paper GSM" defaultOpen={false}>
          {GSM.map(({ l, n }) => <CheckOption key={l} label={l} count={n} />)}
        </Section>

        {/* Price Range */}
        <Section title="Price Range (₹)" defaultOpen={false}>
          <div className="flex gap-2 mb-2">
            <Input value={minPrice} onChange={e => setMin(e.target.value)} placeholder="Min" className="h-8 text-xs" />
            <Input value={maxPrice} onChange={e => setMax(e.target.value)} placeholder="Max" className="h-8 text-xs" />
          </div>
          {/* Quick price presets */}
          <div className="flex flex-wrap gap-1.5 mt-1">
            {[['< ₹50K','0','50000'],['₹50K–2L','50000','200000'],['₹2L–10L','200000','1000000'],['> ₹10L','1000000','']].map(([l, mn, mx]) => (
              <button key={l} onClick={() => { setMin(mn); setMax(mx); }}
                className="text-[11px] px-2 py-1 rounded-md border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                {l}
              </button>
            ))}
          </div>
        </Section>
      </div>

      {/* AI Find Parts CTA */}
      <Button className="w-full gap-2 shadow-[0_4px_16px_rgba(249,115,22,.25)] hover:shadow-[0_6px_20px_rgba(249,115,22,.35)]" onClick={onAIClick}>
        <BrainCircuit size={15} /> Ask AI to Find Parts
      </Button>

      <p className="text-center text-[11px] text-muted-foreground px-2">
        Describe any part in plain language — AI will find authorised suppliers
      </p>
    </aside>
  );
}
