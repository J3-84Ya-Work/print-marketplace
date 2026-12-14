'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { LISTINGS, CATEGORIES } from '../components/data';
import {
  Search, Sparkles, ArrowRight, ShieldCheck, BrainCircuit,
  ArrowLeftRight, Star, MapPin, Printer, CheckCircle,
  MonitorPlay, Zap, Database, Globe,
} from 'lucide-react';

/* ── Scroll-reveal hook ── */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal,.reveal-scale,.reveal-left,.reveal-right').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ── Count-up ── */
function useCountUp(target, started, duration = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!started) return;
    let raf, start = null;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setN(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(step); else setN(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, target, duration]);
  return n;
}

/* ── Mini listing card (hero right side) ── */
function HeroCard({ img, name, price, loc, tag, style }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/12 bg-white/8 backdrop-blur-md shadow-2xl w-56" style={style}>
      <div className="h-28 overflow-hidden relative">
        <img src={img} alt={name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className={`absolute bottom-2 left-2 text-[10px] px-2 py-0.5 rounded-full font-bold ${tag === 'new' ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30' : tag === 'dead' ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30' : 'bg-blue-400/20 text-blue-300 border border-blue-400/30'}`}>
          {tag === 'new' ? 'New' : tag === 'dead' ? 'Dead Stock' : 'Used'}
        </span>
      </div>
      <div className="p-3">
        <div className="text-white font-bold text-sm truncate">{name}</div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-orange-400 font-black text-sm">{price}</span>
          <span className="text-white/40 text-[11px] flex items-center gap-0.5"><MapPin size={9} />{loc}</span>
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  { Icon: BrainCircuit, color:'#8B5CF6', bg:'rgba(139,92,246,.1)', title:'AI Part Finder', size:'large',
    desc:'Describe any part in plain Hindi or English. AI identifies it and surfaces authorised suppliers — no part number needed.' },
  { Icon: ArrowLeftRight, color:'#14B8A6', bg:'rgba(20,184,166,.1)', title:'Dead Stock Exchange', size:'small',
    desc:'Clear unused machines, paper & ink. Zero commission.' },
  { Icon: ShieldCheck, color:'#F97316', bg:'rgba(249,115,22,.1)', title:'Verified Sellers', size:'small',
    desc:'KYC-verified suppliers only. Quality leads, not spam.' },
  { Icon: MonitorPlay, color:'#F59E0B', bg:'rgba(245,158,11,.1)', title:'E-Exhibition', size:'small',
    desc:'Monthly virtual exhibitions with interest-based leads.' },
  { Icon: Globe, color:'#3B82F6', bg:'rgba(59,130,246,.1)', title:'Pan-India Network', size:'small',
    desc:'18 states, 25,000+ buyers, 1,200+ verified sellers.' },
];

const HOW = [
  { n:'01', Icon: Search,       color:'#F97316', title:'Search or Describe', desc:'Type a name or describe it in plain language. AI understands both Hindi and English queries.' },
  { n:'02', Icon: BrainCircuit, color:'#8B5CF6', title:'AI Finds Suppliers', desc:'Engine scans 1,200+ verified suppliers, matches specs, surfaces the best options in seconds.' },
  { n:'03', Icon: ShieldCheck,  color:'#14B8A6', title:'Connect Directly',  desc:'No middlemen, no commission. Contact the seller directly and close the deal your way.' },
];

const TRUSTED = ['All India Federation of Master Printers','Print Pathshala','Offset Printers Association','PressMart','Multi-Hi-Tech Parts','Balaji Paper Mills','PrintTech Inks','DigiPrint Hub'];

export default function HomePage() {
  useReveal();
  const router = useRouter();
  const [q, setQ]         = useState('');
  const [statsOn, setOn]  = useState(false);
  const statsRef          = useRef(null);

  const c1 = useCountUp(2847,  statsOn);
  const c2 = useCountUp(1200,  statsOn);
  const c3 = useCountUp(25000, statsOn);
  const c4 = useCountUp(18,    statsOn);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true); }, { threshold: 0.3 });
    if (statsRef.current) io.observe(statsRef.current);
    return () => io.disconnect();
  }, []);

  const search = e => { e.preventDefault(); router.push(q.trim() ? `/marketplace?q=${encodeURIComponent(q)}` : '/marketplace'); };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* ══════════════════════════════════════════
          HERO  —  split layout
      ══════════════════════════════════════════ */}
      <section className="hero-bg relative overflow-hidden text-white min-h-[90vh] flex items-center">
        {/* orbs */}
        <div className="absolute -top-40 -left-32 w-[600px] h-[600px] rounded-full bg-orange-600/15 blur-[130px] anim-float-slow pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[110px] anim-float-med pointer-events-none" style={{animationDelay:'1.5s'}} />
        {/* grid */}
        <div className="absolute inset-0 opacity-[0.035]" style={{backgroundImage:'linear-gradient(rgba(255,255,255,.9) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.9) 1px,transparent 1px)',backgroundSize:'52px 52px'}} />

        <div className="relative max-w-screen-xl mx-auto px-5 py-20 w-full grid grid-cols-2 gap-16 items-center">

          {/* ── LEFT copy ── */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/15 border border-orange-500/25 text-orange-300 text-xs font-semibold mb-8" style={{animation:'fade-in .6s ease both'}}>
              <span className="relative flex h-2 w-2">
                <span className="anim-pulse-ring absolute h-full w-full rounded-full bg-orange-400 opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-orange-400 inline-block" />
              </span>
              India's First Dedicated Print Industry Marketplace
            </div>

            <h1 className="font-black leading-[1.0] mb-6" style={{fontSize:'clamp(40px,5vw,72px)', animation:'fade-up .7s .1s ease both'}}>
              Find Everything
              <br />for Your{' '}
              <span className="text-transparent bg-clip-text" style={{backgroundImage:'linear-gradient(90deg,#fb923c,#fbbf24,#fb923c)',backgroundSize:'200%',animation:'gradient-pan 4s ease infinite'}}>
                Print Business
              </span>
            </h1>

            <p className="text-white/50 text-lg leading-relaxed mb-10" style={{animation:'fade-in .8s .3s ease both', maxWidth:'480px'}}>
              Machines · Paper · Ink · Parts · Software — all in one place.
              Buy, sell, and connect with India's <span className="text-white/80 font-semibold">2.5 lakh</span> print professionals.
            </p>

            {/* search */}
            <form onSubmit={search} className="flex items-stretch rounded-2xl overflow-hidden bg-white shadow-[0_8px_40px_rgba(249,115,22,.25)] mb-6" style={{animation:'scale-in .7s .4s ease both', maxWidth:'520px'}}>
              <div className="flex-1 flex items-center px-5 gap-3">
                <Search size={16} className="text-slate-400 flex-shrink-0" />
                <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search or describe what you need…"
                  className="flex-1 py-4 text-slate-700 text-sm outline-none bg-transparent placeholder-slate-400" />
              </div>
              <button type="submit" className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm hover:from-orange-600 hover:to-amber-600 transition-all flex-shrink-0">
                <Sparkles size={14} /> AI Search
              </button>
            </form>

            {/* trending */}
            <div className="flex gap-2 items-center overflow-x-auto" style={{animation:'fade-in 1s .6s ease both', scrollbarWidth:'none', flexWrap:'nowrap'}}>
              <span className="text-white/30 text-xs font-medium">Trending:</span>
              {['Offset Machine','CMYK Ink','UV Machine','Dead Stock','Heidelberg Parts'].map(t => (
                <button key={t} onClick={() => router.push(`/marketplace?q=${encodeURIComponent(t)}`)}
                  className="px-3 py-1 rounded-full bg-white/8 border border-white/12 text-white/55 text-xs hover:bg-white/15 hover:text-white/90 hover:border-white/25 transition-all">
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* ── RIGHT floating cards ── */}
          <div className="relative h-[420px] hidden lg:block" style={{animation:'fade-in .8s .5s ease both'}}>
            <HeroCard {...LISTINGS[0]} style={{position:'absolute',top:'0',left:'20px', transform:'rotate(-4deg)', boxShadow:'0 20px 60px rgba(0,0,0,.5)', animation:'float-slow 6s ease-in-out infinite'}} />
            <HeroCard {...LISTINGS[5]} style={{position:'absolute',top:'110px',right:'0', transform:'rotate(3deg)', boxShadow:'0 20px 60px rgba(0,0,0,.5)', animation:'float-med 5s 1s ease-in-out infinite'}} />
            <HeroCard {...LISTINGS[6]} style={{position:'absolute',bottom:'60px',left:'60px', transform:'rotate(-2deg)', boxShadow:'0 20px 60px rgba(0,0,0,.5)', animation:'float-slow 7s 2s ease-in-out infinite'}} />

            {/* AI badge — below the Konica card (bottom-left area) */}
            <div className="absolute bottom-0 left-10 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-violet-600/30 border border-violet-400/30 backdrop-blur-md shadow-xl"
              style={{animation:'float-med 5s 0.5s ease-in-out infinite'}}>
              <BrainCircuit size={16} className="text-violet-300" />
              <div>
                <div className="text-white text-xs font-semibold">AI matched 3 suppliers</div>
                <div className="text-violet-300 text-[10px]">for "Heidelberg SM52 gripper nut"</div>
              </div>
            </div>
          </div>
        </div>

        {/* wave */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1440 56" fill="none" className="w-full h-14" preserveAspectRatio="none">
            <path d="M0 56V28Q360 0 720 28Q1080 56 1440 28V56Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          STATS STRIP
      ══════════════════════════════════════════ */}
      <section ref={statsRef} className="max-w-screen-xl mx-auto px-5 -mt-4 mb-4 relative z-10">
        <div className="bg-card border border-border rounded-3xl shadow-xl grid grid-cols-4 divide-x divide-border overflow-hidden">
          {[
            { val: c1,     suffix:'',  pre:'',   label:'Active Listings',     color:'text-orange-500' },
            { val: c2,     suffix:'+', pre:'',   label:'Verified Sellers',    color:'text-violet-500' },
            { val: c3,     suffix:'+', pre:'',   label:'Registered Buyers',   color:'text-teal-500'   },
            { val: c4,     suffix:'',  pre:'',   label:'States Covered',      color:'text-amber-500'  },
          ].map(({ val, suffix, label, color }) => (
            <div key={label} className="text-center py-8 px-4">
              <div className={`text-4xl font-black tabular-nums ${color}`}>{val.toLocaleString()}{suffix}</div>
              <div className="text-muted-foreground text-sm mt-1.5 font-medium">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CATEGORIES  —  bento grid
      ══════════════════════════════════════════ */}
      <section className="max-w-screen-xl mx-auto px-5 py-20">
        <div className="flex items-end justify-between mb-10 reveal">
          <div>
            <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Explore</p>
            <h2 className="text-4xl font-black text-foreground leading-tight">Shop by Category</h2>
            <p className="text-muted-foreground text-base mt-2">Industry-specific filters no generic platform offers</p>
          </div>
          <Link href="/marketplace" className="group flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
            View all <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Bento layout */}
        <div className="grid grid-cols-3 grid-rows-2 gap-4" style={{height:'460px'}}>
          {/* Big feature card — Machines */}
          <Link href="/marketplace?cat=Machines" className="row-span-2 group rounded-3xl overflow-hidden relative border border-border hover:border-primary/30 hover:shadow-2xl transition-all duration-500 reveal-left">
            <img src={CATEGORIES[0].img} alt="Machines" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <Badge variant="outline" className="border-white/25 text-white/60 text-[10px] mb-3">Featured</Badge>
              <div className="text-white font-black text-2xl leading-tight mb-1">{CATEGORIES[0].name}</div>
              <div className="text-white/50 text-sm mb-4">{CATEGORIES[0].count} active listings</div>
              <div className="flex items-center gap-2 text-orange-400 text-sm font-semibold group-hover:gap-3 transition-all">
                Browse now <ArrowRight size={14} />
              </div>
            </div>
          </Link>

          {/* Top-right row: 2 cards side by side */}
          {CATEGORIES.slice(1, 3).map(({ name, count, img }, i) => (
            <Link href={`/marketplace?cat=${encodeURIComponent(name)}`} key={name}
              className={`group rounded-3xl overflow-hidden relative border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-400 reveal d-${i}`}>
              <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-white font-bold text-base leading-tight">{name}</div>
                <div className="text-white/45 text-xs mt-0.5">{count} listings</div>
              </div>
            </Link>
          ))}

          {/* Bottom-right row: 2 cards */}
          {CATEGORIES.slice(3, 5).map(({ name, count, img }, i) => (
            <Link href={`/marketplace?cat=${encodeURIComponent(name)}`} key={name}
              className={`group rounded-3xl overflow-hidden relative border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-400 reveal d-${i + 2}`}>
              <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-white font-bold text-base leading-tight">{name}</div>
                <div className="text-white/45 text-xs mt-0.5">{count} listings</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FEATURED LISTINGS  —  editorial layout
      ══════════════════════════════════════════ */}
      <section className="bg-secondary/50 border-y border-border py-20">
        <div className="max-w-screen-xl mx-auto px-5">
          <div className="flex items-end justify-between mb-10 reveal">
            <div>
              <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Fresh Arrivals</p>
              <h2 className="text-4xl font-black text-foreground">Featured Listings</h2>
              <p className="text-muted-foreground text-base mt-2">Verified, updated daily across India</p>
            </div>
            <Link href="/marketplace" className="group flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
              Browse all 2,847 <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Hero card + 4 smaller */}
          <div className="grid grid-cols-3 gap-5">
            {/* Big card */}
            {(() => { const l = LISTINGS[0]; return (
              <div key={l.id} className="col-span-1 row-span-2 product-card group reveal-left" style={{gridRow:'span 2'}}>
                <div className="relative h-64 overflow-hidden">
                  <img src={l.img} alt={l.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="badge-used">Used</span>
                    {l.verified && <span className="badge-verified"><ShieldCheck size={9} /> Verified</span>}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-white font-black text-2xl">{l.price}</div>
                    <div className="text-white/55 text-xs flex items-center gap-1 mt-1"><MapPin size={9}/>{l.loc}</div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-black text-foreground text-xl mb-1">{l.name}</p>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{l.sub}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_,j) => <Star key={j} size={12} fill={j<Math.floor(l.rating)?'#F59E0B':'none'} className={j<Math.floor(l.rating)?'text-amber-400':'text-muted-foreground/30'} />)}
                      <span className="text-xs text-muted-foreground ml-1">({l.reviews})</span>
                    </div>
                    <Button size="sm" className="h-8 px-4 text-xs">Contact →</Button>
                  </div>
                </div>
              </div>
            );})()}

            {/* 4 compact cards — skip index 1 (Ryobi, already shown as hero) */}
            {[LISTINGS[2], LISTINGS[3], LISTINGS[5], LISTINGS[6]].map((l, i) => (
              <div key={l.id} className={`product-card group reveal d-${i % 2}`}>
                <div className="relative h-36 overflow-hidden">
                  <img src={l.img} alt={l.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-3 flex gap-1.5">
                    <span className={l.tag==='new'?'badge-new':l.tag==='dead'?'badge-dead':'badge-used'}>
                      {l.tag==='new'?'New':l.tag==='dead'?'Dead Stock':'Used'}
                    </span>
                  </div>
                </div>
                <div className="p-3.5">
                  <p className="font-bold text-foreground text-sm leading-snug">{l.name}</p>
                  <p className="text-muted-foreground text-xs mt-0.5 mb-2.5">{l.sub}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-black text-base">{l.price}</span>
                    <span className="text-muted-foreground text-[11px] flex items-center gap-0.5"><MapPin size={9}/>{l.loc}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════ */}
      <section className="max-w-screen-xl mx-auto px-5 py-24">
        <div className="text-center max-w-xl mx-auto mb-16 reveal">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Simple Process</p>
          <h2 className="text-4xl font-black text-foreground">From Search to Deal<br />in Minutes</h2>
        </div>
        <div className="grid grid-cols-3 gap-6 relative">
          <div className="absolute top-12 left-[calc(16.6%+32px)] right-[calc(16.6%+32px)] h-px pointer-events-none"
            style={{background:'linear-gradient(90deg, #F97316, #8B5CF6, #14B8A6)'}} />
          {HOW.map(({ n, Icon, color, title, desc }, i) => (
            <div key={n} className={`relative bg-card border border-border rounded-3xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 reveal d-${i}`}>
              <div className="absolute -top-5 left-8 text-6xl font-black select-none" style={{color, opacity:.15}}>{n}</div>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{background:`${color}12`,border:`1.5px solid ${color}25`}}>
                <Icon size={24} style={{color}} strokeWidth={1.7} />
              </div>
              <h3 className="font-black text-foreground text-lg mb-3">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FEATURES  —  bento
      ══════════════════════════════════════════ */}
      <section className="bg-secondary/50 border-y border-border py-20">
        <div className="max-w-screen-xl mx-auto px-5">
          <div className="flex items-end justify-between mb-10 reveal">
            <div>
              <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Why Us</p>
              <h2 className="text-4xl font-black text-foreground leading-tight">Built Only<br />for Print</h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs text-right">Every feature is designed around the printing industry — not ported from a generic portal.</p>
          </div>

          {/* Bento: 1 wide + 4 small */}
          <div className="grid grid-cols-3 gap-4">
            {/* Wide AI card */}
            <div className="col-span-2 bg-card border border-border rounded-3xl p-8 flex gap-8 items-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 reveal-left">
              <div className="w-20 h-20 rounded-2xl flex-shrink-0 flex items-center justify-center" style={{background:'rgba(139,92,246,.1)',border:'1.5px solid rgba(139,92,246,.2)'}}>
                <BrainCircuit size={36} style={{color:'#8B5CF6'}} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-black text-foreground text-2xl mb-2">AI Part Finder</h3>
                <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
                  Describe any part in plain Hindi or English — or upload a photo. AI identifies it and returns authorised suppliers instantly. Even without the part number.
                </p>
                <Link href="/marketplace" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-500 hover:gap-2.5 transition-all">
                  Try AI Search <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Small cards */}
            {FEATURES.slice(1).map(({ Icon, color, bg, title, desc }, i) => (
              <div key={title} className={`bg-card border border-border rounded-3xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 reveal d-${i}`}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{background:bg,border:`1px solid ${color}20`}}>
                  <Icon size={20} style={{color}} strokeWidth={1.8} />
                </div>
                <h3 className="font-bold text-foreground text-base mb-1.5">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          TRUSTED BY  —  marquee
      ══════════════════════════════════════════ */}
      <section className="py-12 border-b border-border overflow-hidden">
        <p className="text-center text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6 reveal">Trusted by India's Printing Community</p>
        <div className="flex gap-4 anim-marquee whitespace-nowrap select-none">
          {[...TRUSTED,...TRUSTED,...TRUSTED].map((t,i) => (
            <span key={i} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-card text-muted-foreground text-sm font-medium flex-shrink-0">
              <CheckCircle size={12} className="text-primary flex-shrink-0" />{t}
            </span>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════ */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 opacity-[0.035]" style={{backgroundImage:'linear-gradient(rgba(255,255,255,.8) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.8) 1px,transparent 1px)',backgroundSize:'52px 52px'}} />
        <div className="absolute top-0 left-[20%] w-96 h-96 rounded-full bg-orange-600/15 blur-[120px]" />
        <div className="absolute bottom-0 right-[15%] w-72 h-72 rounded-full bg-amber-500/10 blur-[90px]" />

        <div className="relative max-w-3xl mx-auto px-5 text-center reveal">
          <p className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-4">Join the Revolution</p>
          <h2 className="font-black text-white leading-[1.05] mb-6" style={{fontSize:'clamp(36px,5vw,64px)'}}>
            Ready to Transform<br />
            <span className="text-transparent bg-clip-text" style={{backgroundImage:'linear-gradient(90deg,#fb923c,#fbbf24)',backgroundSize:'200%',animation:'gradient-pan 4s ease infinite'}}>
              Your Print Business?
            </span>
          </h2>
          <p className="text-white/45 text-lg mb-10">Join 25,000+ print professionals. Free to register. Zero commission.</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/marketplace">
              <Button size="lg" className="gap-2 text-base px-8 shadow-[0_6px_30px_rgba(249,115,22,.45)]">
                <Search size={17} /> Browse Marketplace
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="gap-2 text-base px-8 bg-white/8 border-white/20 text-white hover:bg-white/15 hover:text-white hover:border-white/30">
              Post a Listing <ArrowRight size={15} />
            </Button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer className="bg-slate-950 text-white">
        <div className="max-w-screen-xl mx-auto px-5 py-16 grid grid-cols-5 gap-8 border-b border-white/[0.07]">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                <Printer size={18} className="text-white" />
              </div>
              <div>
                <div className="font-black text-lg">PressMart</div>
                <div className="text-white/25 text-[10px] tracking-wider">INDIA'S PRINT MARKETPLACE</div>
              </div>
            </div>
            <p className="text-white/35 text-sm leading-relaxed max-w-xs">India's first AI-powered B2B marketplace exclusively for the printing industry. Made for Printers. Made by Printers.</p>
            <div className="flex items-center gap-2 mt-5">
              {[
                { label:'Facebook', href:'#', path:'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                { label:'LinkedIn', href:'#', d:'linkedin' },
                { label:'YouTube',  href:'#', d:'youtube'  },
                { label:'Instagram',href:'#', d:'instagram'},
              ].map(({ label, d }) => (
                <a key={label} href="#" aria-label={label}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/35 hover:text-white/80 hover:border-white/35 hover:bg-white/8 cursor-pointer transition-all duration-200">
                  {label === 'Facebook' && (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                    </svg>
                  )}
                  {label === 'LinkedIn' && (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  )}
                  {label === 'YouTube' && (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                      <polygon fill="hsl(var(--background))" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
                    </svg>
                  )}
                  {label === 'Instagram' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
          {[
            { title:'Marketplace', links:['Machines','Paper & Board','Ink & Chemicals','Parts & Spares','Dead Stock','Software / ERP'] },
            { title:'Platform',    links:['AI Part Finder','E-Exhibition','Post a Listing','Verified Sellers','For Buyers','For Suppliers'] },
            { title:'Company',     links:['About Us','How It Works','Blog','Careers','Contact Us','Privacy Policy'] },
          ].map(({ title, links }) => (
            <div key={title}>
              <div className="font-bold text-sm text-white/60 mb-4">{title}</div>
              <ul className="space-y-2.5">
                {links.map(l => (
                  <li key={l}><Link href="/marketplace" className="text-white/30 text-sm hover:text-white/65 transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-screen-xl mx-auto px-5 py-5 flex items-center justify-between">
          <p className="text-white/20 text-xs">© 2025 PressMart Pvt. Ltd. All rights reserved.</p>
          <p className="text-white/15 text-xs">Made with ❤ for India's Printing Community</p>
        </div>
      </footer>
    </div>
  );
}
