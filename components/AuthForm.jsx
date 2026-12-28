'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ChefHat, UserRound, ArrowRight } from 'lucide-react';
import { api } from '../lib/api';
import { useAuth } from './AuthProvider';
export default function AuthForm({ mode }) {
  const register = mode === 'register';
  const { authenticate } = useAuth();
  const router = useRouter();
  const [form,setForm] = useState({name:'', email:'', password:'', role:'customer', area:'', kitchenName:''});
  const [areas,setAreas] = useState([]);
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(false);
  useEffect(()=>{
    if(register){
      if(new URLSearchParams(window.location.search).get('role')==='vendor') setForm(f=>({...f,role:'vendor'}));
      api('/config').then(d=>setAreas(d.areas)).catch(e=>setError(e.message));
    }
  },[register]);
  function change(key,value){setForm(f=>({...f,[key]:value}));}
  async function submit(e){
    e.preventDefault(); setBusy(true); setError('');
    try { const user=await authenticate(mode,register?form:{email:form.email,password:form.password}); router.replace(user.role==='customer'?'/':'/dashboard'); }
    catch(e){setError(e.message);} finally{setBusy(false);}
  }
  return <div className="container auth-layout">
    <aside className="auth-side"><p className="eyebrow">Saad · Lahore</p><h1>{register?'Your neighbourhood. Your kitchen.':'Welcome back to your neighbourhood.'}</h1><p>Bring local home cooking closer to the people who love it.</p><div className="auth-photo"/></aside>
    <section className="auth-panel"><h1>{register?'Create your account':'Sign in'}</h1><p className="muted">{register?'Join Saad as a customer or a home-kitchen vendor.':'Access your Saad account.'}</p>
      <form className="form" onSubmit={submit}>
        {register && <fieldset className="role-options"><legend>I want to</legend><button type="button" className={form.role==='customer'?'role active':'role'} onClick={()=>change('role','customer')}><UserRound size={22}/> Order food</button><button type="button" className={form.role==='vendor'?'role active':'role'} onClick={()=>change('role','vendor')}><ChefHat size={22}/> Sell food</button></fieldset>}
        {register && <label>Full name<input autoComplete="name" value={form.name} onChange={e=>change('name',e.target.value)} required minLength={2} maxLength={80}/></label>}
        <label>Email address<input type="email" autoComplete="email" value={form.email} onChange={e=>change('email',e.target.value)} required maxLength={254}/></label>
        <label>Password<input type="password" autoComplete={register?'new-password':'current-password'} value={form.password} onChange={e=>change('password',e.target.value)} required minLength={8} maxLength={128} placeholder={register?'At least 8 characters':''}/></label>
        {register && <><label>Lahore area<select required value={form.area} onChange={e=>change('area',e.target.value)}><option value="">Select your area</option>{areas.map(a=><option key={a}>{a}</option>)}</select></label>{form.role==='vendor'&&<label>Kitchen name<input value={form.kitchenName} onChange={e=>change('kitchenName',e.target.value)} required minLength={2} maxLength={100}/></label>}</>}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn btn-primary full" type="submit" disabled={busy}>{busy?'Please wait…':register?'Create account':'Sign in'} <ArrowRight size={18}/></button>
      </form>
      <p className="switch-auth">{register?'Already have an account?':'New to Saad?'} <Link href={register?'/login':'/register'}>{register?'Sign in':'Create account'}</Link></p>
    </section>
  </div>;
}
