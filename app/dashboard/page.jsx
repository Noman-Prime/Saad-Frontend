'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth } from '../../components/AuthProvider';
import { api, money } from '../../lib/api';
import { ProductCard } from '../../components/ProductCard';
import ProductForm from '../../components/ProductForm';
import { Plus, MapPin, CookingPot, Users, Package, ArrowRight } from 'lucide-react';
export default function Dashboard(){
  const {user,loading}=useAuth();
  if(loading)return <div className="container empty">Checking your account…</div>;
  if(!user)return <div className="container empty"><h1>Sign in to continue</h1><Link className="btn btn-primary" href="/login">Sign in</Link></div>;
  if(user.role==='vendor')return <VendorDashboard user={user}/>;
  if(user.role==='admin')return <AdminDashboard/>;
  return <div className="container dashboard"><p className="eyebrow">My account</p><h1>Hello, {user.name}</h1><div className="panel profile"><h2>Your profile</h2><dl><dt>Email</dt><dd>{user.email}</dd><dt>Area</dt><dd>{user.area}, Lahore</dd><dt>Account type</dt><dd>Customer</dd></dl><Link className="btn btn-primary" href="/">Browse home-cooked food <ArrowRight size={18}/></Link></div></div>;
}
function VendorDashboard({user}){
  const [products,setProducts]=useState([]);
  const [categories,setCategories]=useState([]);
  const [edit,setEdit]=useState(undefined);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [retry,setRetry]=useState(0);
  useEffect(()=>{let active=true;setLoading(true);setError(''); Promise.all([api('/products/mine'),api('/config')]).then(([p,c])=>{if(active){setProducts(p.products);setCategories(c.categories);}}).catch(e=>{if(active)setError(e.message);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[retry]);
  const save = p=>{setProducts(items=>[p,...items.filter(item=>item.id!==p.id)]);setEdit(undefined);setNotice('Dish saved successfully.');};
  return <div className="container dashboard">
    <div className="section-head"><div><p className="eyebrow">Vendor workspace</p><h1>{user.kitchenName}</h1><p className="subtle"><MapPin size={16}/> {user.area}, Lahore</p></div><button className="btn btn-primary" onClick={()=>{setEdit(null);setNotice('');}} disabled={loading||!!error}><Plus size={19}/> Add dish</button></div>
    <div className="stats"><div className="stat"><CookingPot size={24}/><div><span>Total dishes</span><strong>{products.length}</strong></div></div><div className="stat"><Package size={24}/><div><span>Published</span><strong>{products.filter(p=>p.isActive).length}</strong></div></div><div className="stat"><Package size={24}/><div><span>Available portions</span><strong>{products.filter(p=>p.isActive).reduce((a,p)=>a+p.quantity,0)}</strong></div></div></div>
    {notice&&<div className="success" role="status">{notice}</div>}
    {edit!==undefined&&<ProductForm key={edit?.id||'new'} product={edit} categories={categories} onSave={save} onCancel={()=>setEdit(undefined)}/>}
    <h2 className="dashboard-heading">Your menu</h2>
    {loading?<div className="empty">Loading your dishes…</div>:error?<div className="empty"><p role="alert">{error}</p><button className="btn btn-secondary" onClick={()=>setRetry(r=>r+1)}>Try again</button></div>:products.length?<div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p} onEdit={p=>{setNotice('');setEdit(p);window.scrollTo({top:0,behavior:'smooth'});}}/>)}</div>:<div className="empty"><CookingPot size={38}/><h3>Your menu is empty</h3><p>Add your first dish so customers can discover your kitchen.</p><button className="btn btn-primary" onClick={()=>setEdit(null)}><Plus size={18}/> Add your first dish</button></div>}
  </div>;
}
function AdminDashboard(){
  const [data,setData]=useState(null);
  const [error,setError]=useState('');
  const [retry,setRetry]=useState(0);
  useEffect(()=>{let active=true;setError('');Promise.all([api('/admin/users'),api('/admin/products')]).then(([u,p])=>{if(active)setData({users:u.users,products:p.products});}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[retry]);
  return <div className="container dashboard"><p className="eyebrow">Administration</p><h1>Marketplace overview</h1>{error?<div className="empty"><p role="alert">{error}</p><button className="btn btn-secondary" onClick={()=>setRetry(r=>r+1)}>Try again</button></div>:!data?<div className="empty">Loading marketplace…</div>:<><div className="stats"><div className="stat"><Users size={24}/><div><span>Users listed</span><strong>{data.users.length}</strong></div></div><div className="stat"><CookingPot size={24}/><div><span>Vendors listed</span><strong>{data.users.filter(u=>u.role==='vendor').length}</strong></div></div><div className="stat"><Package size={24}/><div><span>Products listed</span><strong>{data.products.length}</strong></div></div></div><section className="panel"><h2>Users</h2><div className="table-scroll"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Area</th></tr></thead><tbody>{data.users.map(u=><tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td><span className="pill">{u.role}</span></td><td>{u.area}</td></tr>)}</tbody></table></div></section><section className="panel"><h2>Products</h2><div className="table-scroll"><table><thead><tr><th>Dish</th><th>Kitchen</th><th>Price</th><th>Stock</th><th>Visibility</th></tr></thead><tbody>{data.products.map(p=><tr key={p.id}><td>{p.name}</td><td>{p.vendor?.kitchenName}</td><td>{money(p.price)}</td><td>{p.quantity}</td><td>{p.isActive?'Published':'Hidden'}</td></tr>)}</tbody></table></div></section></>}</div>;
}
