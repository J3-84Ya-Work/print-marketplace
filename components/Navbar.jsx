'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Search, Sparkles, Bell, Plus, Printer, ShieldCheck, X, MapPin, Phone, Mail, CheckCircle } from 'lucide-react';

export default function Navbar() {
  const router  = useRouter();
  const [q, setQ]               = useState('');
  const [notifOpen, setNotif]   = useState(false);
  const [postOpen, setPost]     = useState(false);
  const [loginOpen, setLogin]   = useState(false);
  const [loginTab, setLoginTab] = useState('login');
  const [posted, setPosted]     = useState(false);

  function handleSearch(e) {
    e.preventDefault();
    router.push(q.trim() ? `/marketplace?q=${encodeURIComponent(q.trim())}` : '/marketplace');
  }

  const NOTIFS = [
    { icon:'🔔', text:'New listing: Heidelberg SM52 in Indore', time:'2 min ago', unread:true },
    { icon:'💬', text:'Raju Printers replied to your enquiry',   time:'14 min ago', unread:true },
    { icon:'🎪', text:'E-Exhibition June 10–12 — Register now',  time:'1 hr ago',   unread:false },
    { icon:'✅', text:'Your listing "Feeder Unit" was approved',  time:'3 hr ago',   unread:false },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border shadow-sm">
        {/* ── Single main row ── */}
        <div className="max-w-screen-xl mx-auto px-5 h-14 relative flex items-center">

          {/* Logo + Nav — left */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <Link href="/" className="flex items-center gap-2 mr-3 group">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <Printer size={15} className="text-primary-foreground" strokeWidth={2.2} />
              </div>
              <span className="font-black text-foreground text-[15px] tracking-tight whitespace-nowrap">
                Print<span className="text-primary"> Exchange</span>
              </span>
              <Badge variant="outline" className="text-[9px] py-0 px-1.5 font-bold text-muted-foreground hidden sm:flex">BETA</Badge>
            </Link>
            <nav className="hidden lg:flex items-center">
              {[
                { label:'Marketplace', href:'/marketplace' },
                { label:'Suppliers',   href:'/marketplace?cat=Suppliers' },
                { label:'Dead Stock',  href:'/marketplace?cond=dead' },
                { label:'E-Exhibition',href:'#exhibition' },
              ].map(({ label, href }) => (
                <Link key={label} href={href}
                  className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-accent rounded-lg transition-all whitespace-nowrap">
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Search — absolutely centered */}
          <form onSubmit={handleSearch}
            className="absolute left-1/2 -translate-x-1/2 flex items-stretch h-9 w-[380px]">
            <div className="relative flex-1">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <Input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search machines, paper, ink, parts…"
                className="pl-8 h-9 rounded-r-none border-r-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            <Button type="submit" size="sm" className="rounded-l-none h-9 w-9 px-0 flex-shrink-0">
              <Search size={14} />
            </Button>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 ml-auto flex-shrink-0">
            <Button variant="outline" size="sm" className="gap-1.5 h-8 hidden md:flex" onClick={() => setPost(true)}>
              <Plus size={13} /> Post Listing
            </Button>

            {/* Notification */}
            <div className="relative">
              <Button variant="ghost" size="icon" className="h-8 w-8 relative" onClick={() => setNotif(v => !v)}>
                <Bell size={15} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full border-2 border-background" />
              </Button>
              {notifOpen && (
                <div className="absolute top-10 right-0 w-72 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                    <span className="font-bold text-sm">Notifications</span>
                    <Badge variant="default" className="text-[10px] px-1.5 py-0">2 new</Badge>
                  </div>
                  {NOTIFS.map((n, i) => (
                    <div key={i} className={`flex items-start gap-3 px-4 py-3 hover:bg-accent transition-colors cursor-pointer ${n.unread ? 'bg-primary/5' : ''}`}>
                      <span className="text-lg leading-none mt-0.5">{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-foreground leading-snug">{n.text}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
                      </div>
                      {n.unread && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />}
                    </div>
                  ))}
                  <div className="px-4 py-2 border-t border-border">
                    <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground">View all notifications</Button>
                  </div>
                </div>
              )}
            </div>

            <Button size="sm" className="h-8 px-4 gap-1.5" onClick={() => setLogin(true)}>Login</Button>
          </div>
        </div>

        {/* ── Announcement strip ── */}
        <div className="bg-primary text-primary-foreground py-1 text-xs font-medium">
          <div className="max-w-screen-xl mx-auto px-5 flex items-center justify-center gap-5">
            <span className="flex items-center gap-1.5"><ShieldCheck size={11} /> 1,200+ Verified Sellers</span>
            <span className="opacity-50">|</span>
            <span className="flex items-center gap-1.5"><Sparkles size={11} /> AI Part Search — Try Free</span>
            <span className="opacity-50">|</span>
            <span className="flex items-center gap-1.5"><MapPin size={11} /> Pan-India · 18 States</span>
            <span className="opacity-50">|</span>
            <span>🗓 Next E-Exhibition: June 10–12</span>
          </div>
        </div>
      </header>

      {/* ── Post Listing Modal ── */}
      {postOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={() => setPost(false)}>
          <div className="bg-card w-full max-w-md rounded-2xl shadow-2xl border border-border p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-black text-lg">Post a Listing</h2>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setPost(false)}><X size={14} /></Button>
            </div>
            {posted ? (
              <div className="text-center py-8">
                <CheckCircle size={40} className="text-emerald-500 mx-auto mb-3" />
                <div className="font-bold text-base">Listing Submitted!</div>
                <p className="text-muted-foreground text-sm mt-1">We'll review and publish it within 24 hours.</p>
                <Button className="mt-4 w-full" onClick={() => { setPost(false); setPosted(false); }}>Close</Button>
              </div>
            ) : (
              <div className="space-y-3">
                {[
                  { label:'Product / Machine Name', ph:'e.g. Heidelberg SM74' },
                  { label:'Category',               ph:'Machines / Paper / Ink / Parts…' },
                  { label:'Price (₹)',              ph:'e.g. 18,50,000' },
                  { label:'Location',               ph:'City, State' },
                  { label:'Your Mobile Number',     ph:'+91 XXXXX XXXXX' },
                ].map(({ label, ph }) => (
                  <div key={label}>
                    <label className="text-xs font-semibold text-muted-foreground mb-1 block">{label}</label>
                    <Input placeholder={ph} className="h-9 text-sm" />
                  </div>
                ))}
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">Condition</label>
                  <div className="flex gap-2">
                    {['New','Used','Dead Stock'].map(c => (
                      <Button key={c} variant="outline" size="sm" className="flex-1 text-xs h-8">{c}</Button>
                    ))}
                  </div>
                </div>
                <Button className="w-full mt-2" onClick={() => setPosted(true)}>Submit Listing →</Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Login / Register Modal ── */}
      {loginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={() => setLogin(false)}>
          <div className="bg-card w-full max-w-sm rounded-2xl shadow-2xl border border-border p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex gap-1 bg-muted rounded-lg p-1">
                {['login','register'].map(t => (
                  <button key={t} onClick={() => setLoginTab(t)}
                    className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-all capitalize ${loginTab === t ? 'bg-background shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                    {t === 'login' ? 'Login' : 'Register'}
                  </button>
                ))}
              </div>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setLogin(false)}><X size={14} /></Button>
            </div>
            <div className="space-y-3">
              {loginTab === 'register' && (
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">Full Name</label>
                  <Input placeholder="Your name" className="h-9 text-sm" />
                </div>
              )}
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1 block">Mobile Number</label>
                <div className="flex gap-2">
                  <span className="h-9 flex items-center px-3 border border-input rounded-lg text-sm text-muted-foreground bg-muted">+91</span>
                  <Input placeholder="98765 43210" className="h-9 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1 block">Password</label>
                <Input type="password" placeholder="••••••••" className="h-9 text-sm" />
              </div>
              {loginTab === 'register' && (
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">Business Type</label>
                  <div className="flex gap-2">
                    {['Printer', 'Supplier', 'Both'].map(b => (
                      <Button key={b} variant="outline" size="sm" className="flex-1 text-xs h-8">{b}</Button>
                    ))}
                  </div>
                </div>
              )}
              <Button className="w-full mt-1" onClick={() => setLogin(false)}>
                {loginTab === 'login' ? 'Login →' : 'Create Account →'}
              </Button>
              {loginTab === 'login' && (
                <p className="text-center text-xs text-muted-foreground pt-1">
                  No account?{' '}
                  <button onClick={() => setLoginTab('register')} className="text-primary font-semibold hover:underline">Register free</button>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
