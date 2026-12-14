'use client';
import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import FilterPanel from '../../components/FilterPanel';
import { LISTINGS } from '../../components/data';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import {
  Search, Sparkles, SlidersHorizontal, Grid, List,
  MapPin, Star, ShieldCheck, Heart, ChevronRight,
  BrainCircuit, Send, X, Phone, Mail, CheckCircle,
  LayoutGrid,
} from 'lucide-react';

const BRANDS = ['Heidelberg','Ryobi','Komori','Konica','Ricoh','Canon'];
const LOCS   = ['All India','Indore','Mumbai','Delhi NCR','Pune','Surat','Chennai','Bengaluru'];
const TABS   = ['All Categories','Machines','Paper & Board','Ink & Chemicals','Parts & Spares','Software / ERP','Dead Stock'];

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const router       = useRouter();

  const [cond, setCond]       = useState(searchParams.get('cond') || 'all');
  const [loc,  setLoc]        = useState('All India');
  const [cat,  setCat]        = useState('All Categories');
  const [q,    setQ]          = useState(searchParams.get('q') || '');
  const [onlyVerified, setOV] = useState(false);
  const [saved, setSaved]     = useState(new Set());
  const [gridView, setGrid]   = useState(true);

  const [aiOpen, setAiOpen]   = useState(false);
  const [aiMsg,  setAiMsg]    = useState('');
  const [aiChat, setAiChat]   = useState([]);

  const [contact, setContact] = useState(null); // listing obj
  const [sent,    setSent]    = useState(false);

  useEffect(() => {
    const qp = searchParams.get('q'); if (qp) setQ(qp);
    const cp = searchParams.get('cond'); if (cp) setCond(cp);
  }, [searchParams]);

  const filtered = useMemo(() => LISTINGS.filter(l => {
    if (cond !== 'all' && l.tag !== cond) return false;
    if (loc !== 'All India' && l.loc !== loc) return false;
    if (cat !== 'All Categories') {
      const map = { 'Paper & Board':'Paper', 'Ink & Chemicals':'Ink', 'Parts & Spares':'Parts', 'Software / ERP':'Software', 'Dead Stock':'dead' };
      const key = map[cat] || cat;
      if (key === 'dead') { if (l.tag !== 'dead') return false; }
      else if (l.cat !== key) return false;
    }
    if (onlyVerified && !l.verified) return false;
    if (q.trim()) {
      const kw = q.toLowerCase();
      if (!l.name.toLowerCase().includes(kw) && !l.sub.toLowerCase().includes(kw) && !l.cat.toLowerCase().includes(kw)) return false;
    }
    return true;
  }), [cond, loc, cat, onlyVerified, q]);

  function sendAI() {
    if (!aiMsg.trim()) return;
    const msg = aiMsg; setAiMsg('');
    setAiChat(c => [
      ...c,
      { role:'user', text: msg },
      { role:'ai', text: `Analysing your query…\n\nBased on "${msg}", here are the closest matches:\n\n• **Heidelberg SM52/74 Parts** — Multi-Hi-Tech, Indore ✓\n• **Compatible Assembly Unit** — Print Parts India, Mumbai ✓\n• **OEM Alternatives** — Heidelberg Service Hub, Delhi\n\nShall I apply this as a filter on the listings?` },
    ]);
  }

  function clearFilters() {
    setCond('all'); setLoc('All India'); setCat('All Categories');
    setOV(false); setQ(''); router.push('/marketplace');
  }

  const hasFilters = cond !== 'all' || loc !== 'All India' || cat !== 'All Categories' || onlyVerified || q.trim();

  const Stars = ({ r }) => (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={10} fill={i < Math.floor(r) ? '#F59E0B' : 'none'} className={i < Math.floor(r) ? 'text-amber-400' : 'text-muted-foreground/30'} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── Sub-header ── */}
      <div className="bg-card border-b border-border sticky top-[calc(3.5rem+24px)] z-40">
        <div className="max-w-screen-xl mx-auto px-5">
          <nav className="flex items-center gap-0.5 overflow-x-auto" style={{ scrollbarWidth:'none' }}>
            {TABS.map((t) => (
              <button key={t} onClick={() => setCat(t)}
                className={`flex-shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  cat === t ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground/30'
                }`}>
                {t}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-5 py-6 flex gap-5">

        {/* ── SIDEBAR (FilterPanel component) ── */}
        <FilterPanel
          cond={cond} setCond={setCond}
          loc={loc}   setLoc={setLoc}
          onlyVerified={onlyVerified} setOV={setOV}
          hasFilters={hasFilters} clearFilters={clearFilters}
          onAIClick={() => setAiOpen(true)}
        />

        {/* ── MAIN ── */}
        <main className="flex-1 min-w-0">
          {/* Sort bar */}
          <div className="bg-card rounded-xl border border-border px-4 py-2.5 flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-foreground"><span className="text-primary font-black">{filtered.length}</span> listings</span>
              <div className="flex items-center gap-1 flex-wrap">
                {q.trim() && <Badge variant="outline" className="text-[10px] gap-1">"{q}" <button onClick={() => setQ('')}><X size={9} /></button></Badge>}
                {cond !== 'all' && <Badge variant="outline" className="text-[10px] gap-1 capitalize">{cond} <button onClick={() => setCond('all')}><X size={9} /></button></Badge>}
                {loc !== 'All India' && <Badge variant="outline" className="text-[10px] gap-1">{loc} <button onClick={() => setLoc('All India')}><X size={9} /></button></Badge>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select className="h-8 text-sm border border-input rounded-lg px-2.5 text-muted-foreground bg-background outline-none focus:border-primary">
                <option>Newest First</option>
                <option>Price: Low → High</option>
                <option>Price: High → Low</option>
                <option>Top Rated</option>
              </select>
              <Button variant={gridView ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => setGrid(true)}>
                <LayoutGrid size={14} />
              </Button>
              <Button variant={!gridView ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => setGrid(false)}>
                <List size={14} />
              </Button>
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Search size={40} className="text-muted-foreground/30 mb-3" />
              <p className="font-semibold text-muted-foreground">No listings match your filters</p>
              <Button variant="link" className="text-primary mt-1" onClick={clearFilters}>Clear filters</Button>
            </div>
          ) : (
            <div className={gridView ? 'grid grid-cols-3 gap-4' : 'flex flex-col gap-3'}>
              {filtered.map(({ id, img, name, cat: pcat, sub, price, loc: ploc, tag, rating, reviews, seller, verified }) => (
                gridView ? (
                  /* ── Grid Card ── */
                  <div key={id} className="product-card group relative">
                    <button
                      onClick={() => setSaved(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; })}
                      className="absolute top-3 right-3 z-10 w-7 h-7 bg-card/90 rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform">
                      <Heart size={12} fill={saved.has(id) ? '#EF4444' : 'none'} className={saved.has(id) ? 'text-red-500' : 'text-muted-foreground'} />
                    </button>
                    <div className="relative h-44 overflow-hidden">
                      <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3 flex gap-1.5">
                        <span className={tag === 'new' ? 'badge-new' : tag === 'dead' ? 'badge-dead' : 'badge-used'}>
                          {tag === 'new' ? 'New' : tag === 'dead' ? 'Dead Stock' : 'Used'}
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 right-3 bg-card/90 rounded-md px-1.5 py-0.5 text-[10px] font-bold text-foreground">{pcat}</div>
                    </div>
                    <div className="p-4">
                      <p className="font-bold text-foreground text-[15px] leading-snug mb-1">{name}</p>
                      <p className="text-muted-foreground text-xs mb-2.5 leading-relaxed">{sub}</p>
                      <div className="flex items-center gap-2 mb-3">
                        {verified && <span className="badge-verified"><ShieldCheck size={9} /> Verified</span>}
                        <Stars r={rating} />
                        <span className="text-[10px] text-muted-foreground">{rating} ({reviews})</span>
                      </div>
                      <div className="flex items-end justify-between border-t border-border pt-3">
                        <div>
                          <div className="text-lg font-black text-primary">{price}</div>
                          <div className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                            <MapPin size={9} /> {ploc} · {seller}
                          </div>
                        </div>
                        <Button size="sm" className="h-8 px-3.5 text-xs" onClick={() => { setContact({ id, name, price, seller, ploc }); setSent(false); }}>
                          Contact →
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ── List Card ── */
                  <div key={id} className="product-card group flex overflow-hidden">
                    <div className="relative w-44 flex-shrink-0">
                      <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-2 left-2">
                        <span className={tag === 'new' ? 'badge-new' : tag === 'dead' ? 'badge-dead' : 'badge-used'}>
                          {tag === 'new' ? 'New' : tag === 'dead' ? 'Dead Stock' : 'Used'}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 p-4 flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <p className="font-bold text-foreground text-base">{name}</p>
                        <p className="text-muted-foreground text-xs mt-0.5 mb-2">{sub}</p>
                        <div className="flex items-center gap-2">
                          {verified && <span className="badge-verified"><ShieldCheck size={9} /> Verified</span>}
                          <Stars r={rating} />
                          <span className="text-[10px] text-muted-foreground">({reviews})</span>
                          <span className="text-[11px] text-muted-foreground flex items-center gap-1"><MapPin size={9} /> {ploc}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="text-xl font-black text-primary">{price}</div>
                        <Button size="sm" onClick={() => { setContact({ id, name, price, seller, ploc }); setSent(false); }}>Contact →</Button>
                      </div>
                    </div>
                  </div>
                )
              ))}
            </div>
          )}

          {/* Pagination */}
          {filtered.length > 0 && (
            <div className="mt-8 flex items-center justify-center gap-1.5">
              <Button variant="outline" size="sm" className="h-8 px-3 text-xs">← Prev</Button>
              {[1,2,3,'…',12].map((p, i) => (
                <Button key={i} variant={p === 1 ? 'default' : 'outline'} size="icon"
                  className="h-8 w-8 text-xs">{p}</Button>
              ))}
              <Button variant="outline" size="sm" className="h-8 px-3 text-xs">Next →</Button>
            </div>
          )}
        </main>
      </div>

      {/* ── AI Panel ── */}
      {aiOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-card w-full max-w-md rounded-3xl shadow-2xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white">
              <div className="flex items-center gap-2.5">
                <BrainCircuit size={18} />
                <div><div className="font-bold text-sm">AI Part Finder</div><div className="text-violet-200 text-xs">Describe anything — I'll find it</div></div>
              </div>
              <button onClick={() => setAiOpen(false)} className="hover:bg-white/20 rounded-full p-1"><X size={16} /></button>
            </div>
            <div className="h-64 overflow-y-auto p-4 space-y-3 bg-muted/30">
              {aiChat.length === 0 && (
                <div className="text-center py-6">
                  <BrainCircuit size={28} className="text-violet-300 mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">Try: "I need a delivery gripper nut for Heidelberg SM52"</p>
                </div>
              )}
              {aiChat.map((m, i) => (
                <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.role === 'ai' && (
                    <div className="w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <BrainCircuit size={12} className="text-white" />
                    </div>
                  )}
                  <div className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs whitespace-pre-line leading-relaxed ${
                    m.role === 'user' ? 'bg-violet-600 text-white rounded-tr-sm' : 'bg-card border border-border text-foreground rounded-tl-sm shadow-sm'
                  }`}>{m.text}</div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-card border-t border-border flex gap-2">
              <Input value={aiMsg} onChange={e => setAiMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendAI()}
                placeholder="Describe the part or machine…" className="text-sm h-9" />
              <Button onClick={sendAI} size="icon" className="h-9 w-9 flex-shrink-0 bg-violet-600 hover:bg-violet-700"><Send size={13} /></Button>
            </div>
          </div>
        </div>
      )}

      {/* ── Contact Modal ── */}
      {contact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setContact(null)}>
          <div className="bg-card w-full max-w-sm rounded-2xl shadow-2xl border border-border p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-black text-base">Contact Seller</h2>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setContact(null)}><X size={14} /></Button>
            </div>

            {sent ? (
              <div className="text-center py-6">
                <CheckCircle size={36} className="text-emerald-500 mx-auto mb-2" />
                <div className="font-bold">Enquiry Sent!</div>
                <p className="text-muted-foreground text-sm mt-1">The seller will contact you within 24 hours.</p>
                <Button className="mt-4 w-full" onClick={() => setContact(null)}>Close</Button>
              </div>
            ) : (
              <>
                <div className="bg-muted rounded-xl p-3 mb-4 text-sm">
                  <div className="font-semibold text-foreground">{contact.name}</div>
                  <div className="text-primary font-black text-lg">{contact.price}</div>
                  <div className="text-muted-foreground text-xs flex items-center gap-1 mt-0.5"><MapPin size={10} /> {contact.ploc} · {contact.seller}</div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground mb-1 block">Your Name</label>
                    <Input placeholder="e.g. Ramesh Gupta" className="h-9 text-sm" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground mb-1 block">Mobile Number</label>
                    <Input placeholder="+91 98765 43210" className="h-9 text-sm" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground mb-1 block">Message (optional)</label>
                    <textarea placeholder="Tell the seller what you need…"
                      className="w-full h-16 border border-input rounded-lg px-3 py-2 text-sm resize-none outline-none focus:ring-1 focus:ring-ring bg-background" />
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1 gap-1.5" onClick={() => setSent(true)}><Mail size={13} /> Send Enquiry</Button>
                    <Button variant="outline" className="gap-1.5 px-3"><Phone size={13} /> Call</Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Marketplace() {
  return <Suspense><MarketplaceContent /></Suspense>;
}
