'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CookingPot, MapPin, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from './AuthProvider';
export function Brand() { return <Link href="/" className="brand" aria-label="Saad home"><span className="brand-icon"><CookingPot size={23}/></span><span>saad<span className="brand-dot">.</span></span></Link>; }
export function Header() {
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  async function leave() { try { setError(''); await logout(); setOpen(false); router.push('/'); } catch (e) { setError(e.message); } }
  return <header className="site-header"><div className="container header-inner"><Brand/><span className="location"><MapPin size={16}/> Lahore, Pakistan</span>
    <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
      <Link href="/" onClick={()=>setOpen(false)}>Explore food</Link>
      {!loading && (user ? <><Link href="/dashboard" onClick={()=>setOpen(false)}>{user.role === 'vendor' ? 'My kitchen' : user.role === 'admin' ? 'Admin' : 'My account'}</Link><button className="btn btn-secondary btn-sm" onClick={leave}><LogOut size={16}/> Sign out</button></> : <><Link href="/login" onClick={()=>setOpen(false)}>Sign in</Link><Link className="btn btn-primary btn-sm" href="/register" onClick={()=>setOpen(false)}>Create account</Link></>)}
    </nav></div>{error && <div className="container error" role="alert">{error}</div>}</header>;
}
export function Footer() { return <footer className="footer"><div className="container footer-inner"><Brand/><span>Home kitchens, closer to home.</span><span>Lahore, Pakistan</span></div></footer>; }
