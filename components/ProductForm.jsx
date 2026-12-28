'use client';
import { useState } from 'react';
import { api } from '../lib/api';
import { X } from 'lucide-react';
const blank = { name:'', description:'', category:'', price:'', quantity:'', imageUrl:'', isActive:true };
export default function ProductForm({ product, categories, onSave, onCancel }) {
  const [form,setForm]=useState(product?{...product}:blank);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const change=(key,value)=>setForm(old=>({...old,[key]:value}));
  async function submit(e){
    e.preventDefault();setBusy(true);setError('');
    try{
      const body = {name:form.name,description:form.description,category:form.category,price:Number(form.price),quantity:Number(form.quantity),imageUrl:form.imageUrl||'',isActive:form.isActive};
      const data=await api(product?'/products/'+product.id:'/products',{method:product?'PUT':'POST',body});
      onSave(data.product);
    }catch(e){setError(e.message);}finally{setBusy(false);}
  }
  return <section className="panel product-form"><div className="form-heading"><h2>{product?'Edit dish':'Add a new dish'}</h2><button className="icon-btn" onClick={onCancel} aria-label="Close form"><X size={21}/></button></div>
    <form className="form" onSubmit={submit}>
      <label>Dish name<input required minLength={2} maxLength={120} value={form.name} onChange={e=>change('name',e.target.value)} placeholder="e.g. Chicken biryani"/></label>
      <label>Description<textarea required minLength={5} maxLength={1000} rows={4} value={form.description} onChange={e=>change('description',e.target.value)} placeholder="Describe ingredients, portion size and taste."/></label>
      <label>Category<select required value={form.category} onChange={e=>change('category',e.target.value)}><option value="">Choose category</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
      <div className="form-row"><label>Price (PKR)<input required type="number" min="1" max="1000000" step="1" value={form.price} onChange={e=>change('price',e.target.value)}/></label><label>Available portions<input required type="number" min="0" max="10000" step="1" value={form.quantity} onChange={e=>change('quantity',e.target.value)}/></label></div>
      <label>Photo URL (optional)<input type="url" placeholder="https://…" value={form.imageUrl} onChange={e=>change('imageUrl',e.target.value)}/><small>Use an HTTPS link to your dish photo.</small></label>
      <label className="check"><input type="checkbox" checked={form.isActive} onChange={e=>change('isActive',e.target.checked)}/> Show this dish in the public menu</label>
      {error&&<p className="error" role="alert">{error}</p>}
      <div className="actions"><button className="btn btn-primary" type="submit" disabled={busy}>{busy?'Saving…':product?'Save changes':'Publish dish'}</button><button className="btn btn-secondary" type="button" onClick={onCancel} disabled={busy}>Cancel</button></div>
    </form>
  </section>;
}
