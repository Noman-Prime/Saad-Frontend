'use client';
import { CookingPot, MapPin } from 'lucide-react';
import { useState } from 'react';
import { money } from '../lib/api';
export function ProductCard({ product, onEdit }) {
  const [broken, setBroken] = useState(false);
  return <article className="product-card">
    <div className="product-image">{product.imageUrl && !broken ? <img src={product.imageUrl} alt={product.name} onError={()=>setBroken(true)} referrerPolicy="no-referrer"/> : <div className="image-placeholder"><CookingPot size={40}/></div>}
      <span className={'pill product-status ' + (!product.isActive || !product.quantity ? 'muted-pill' : '')}>{!product.isActive ? 'Hidden' : product.quantity ? 'Available' : 'Sold out'}</span>
    </div>
    <div className="product-content"><span className="eyebrow small">{product.category}</span><h3>{product.name}</h3><p className="product-description">{product.description}</p>
      <span className="subtle"><MapPin size={14}/> {product.vendor?.kitchenName || 'Home kitchen'} · {product.vendor?.area || 'Lahore'}</span>
      <div className="product-bottom"><strong>{money(product.price)}</strong>{onEdit ? <button className="btn btn-secondary btn-sm" onClick={()=>onEdit(product)}>Edit</button> : <span className="muted">{product.quantity} portions</span>}</div>
    </div>
  </article>;
}
