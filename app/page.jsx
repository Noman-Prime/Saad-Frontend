'use client';
import Link from 'next/link';
import { ArrowRight, Search, MapPin, CookingPot, UtensilsCrossed, RefreshCcw, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { ProductCard } from '../components/ProductCard';
import { useAuth } from '../components/AuthProvider';
export default function Home() {
  const { user } = useAuth();
  const [config, setConfig] = useState({ areas: [], categories: [] });
  const [filters, setFilters] = useState({ search: '', area: '', category: '' });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => { api('/config').then(setConfig).catch(()=>{}); }, [retry]);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError('');
    const timer = setTimeout(() => {
      const qs = new URLSearchParams(Object.entries(filters).filter(([,v])=>v));
      api('/products?' + qs, { signal: controller.signal }).then(d=>setProducts(d.products)).catch(e=>{if(e.name!=='AbortError') setError(e.message);}).finally(()=>{if(!controller.signal.aborted) setLoading(false);});
    }, 200);
    return ()=>{ clearTimeout(timer); controller.abort(); };
  }, [filters, retry]);
  const change = (key, value) => setFilters(old=>({...old, [key]:value}));
  return <div className="container home">
    <section className="hero">
      <div className="hero-copy"><span className="hero-kicker"><MapPin size={16}/> MADE IN LAHORE</span><h1>Good food.<br/><em>From home.</em></h1><p>Discover fresh, homemade meals from independent kitchens in your neighbourhood.</p><a className="btn btn-primary" href="#menu">Explore the menu <ArrowRight size={18}/></a></div>
      <div className="hero-visual" aria-hidden="true"><div className="hero-photo"/><div className="hero-photo-caption"><CookingPot size={19}/> Local kitchens · Lahore</div></div>
    </section>
    <section id="menu" className="catalog">
      <div className="section-head"><div><p className="eyebrow">Explore Lahore</p><h2>What's cooking?</h2></div><span className="subtle"><UtensilsCrossed size={16}/> {products.length} {products.length===1?'dish':'dishes'}</span></div>
      <div className="filters"><div className="search-field"><Search size={20}/><input aria-label="Search dishes or kitchens" placeholder="Search dishes or kitchens" value={filters.search} onChange={e=>change('search',e.target.value)}/></div><label className="filter-select"><MapPin size={18}/><select aria-label="Filter by area" value={filters.area} onChange={e=>change('area',e.target.value)}><option value="">All Lahore areas</option>{config.areas.map(a=><option key={a}>{a}</option>)}</select></label><label className="filter-select"><SlidersHorizontal size={18}/><select aria-label="Filter by category" value={filters.category} onChange={e=>change('category',e.target.value)}><option value="">All categories</option>{config.categories.map(c=><option key={c}>{c}</option>)}</select></label></div>
      <div aria-live="polite">{loading ? <div className="empty">Loading the menu…</div> : error ? <div className="empty"><p role="alert">{error}</p><button className="btn btn-secondary" onClick={()=>setRetry(r=>r+1)}><RefreshCcw size={16}/> Try again</button></div> : products.length ? <div className="product-grid">{products.map(p=><ProductCard product={p} key={p.id}/>)}</div> : <div className="empty"><span className="empty-icon"><CookingPot size={30}/></span><h3>No dishes found</h3><p>{Object.values(filters).some(Boolean) ? 'Try a different search or filter.' : 'Local kitchens can add their first dishes here.'}</p>{Object.values(filters).some(Boolean) ? <button className="btn btn-secondary" onClick={()=>setFilters({search:'',area:'',category:''})}>Clear filters</button> : user?.role==='vendor' ? <Link className="btn btn-primary" href="/dashboard">Add a dish</Link> : !user && <Link className="btn btn-secondary" href="/register?role=vendor">Join as a home kitchen</Link>}</div>}</div>
    </section>
    <section className="vendor-banner"><div><h2>Running a home kitchen?</h2><p>List your dishes and introduce your kitchen to Lahore.</p></div><Link className="btn btn-primary" href={user?'/dashboard':'/register?role=vendor'}>{user?'Go to dashboard':'Become a vendor'} <ArrowRight size={18}/></Link></section>
  </div>;
}
