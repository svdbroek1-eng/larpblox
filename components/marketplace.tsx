'use client'

import { useState } from 'react'
import { ChevronRight, Diamond, Search, X } from 'lucide-react'
import { type Props } from './simulator-views'
import { LiveCatalog } from './live-catalog'

const items = [
  { name: 'Brown Hair', key: 'hair', value: 'Brown', price: 0 },
  { name: 'Blonde Hair', key: 'hair', value: 'Blonde', price: 75 },
  { name: 'Black Hair', key: 'hair', value: 'Black', price: 75 },
  { name: 'Cap', key: 'accessory', value: 'Cap', price: 100 },
  { name: 'Glasses', key: 'accessory', value: 'Glasses', price: 125 },
  { name: 'Backpack', key: 'accessory', value: 'Backpack', price: 150 },
] as const

type Item = typeof items[number]

export function Marketplace({ profile, update, go }: Props) {
  const [mode, setMode] = useState<'catalog' | 'simulator'>('catalog')
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Item | null>(null)
  const [error, setError] = useState('')
  const owns = (item: Item) => item.price === 0 || (profile.inventory || []).includes(item.name)
  const filtered = items.filter(item => (filter === 'All' || (filter === 'Hair' && item.key === 'hair') || (filter === 'Accessories' && item.key === 'accessory') || (filter === 'Inventory' && owns(item))) && item.name.toLowerCase().includes(query.toLowerCase()))
  function purchase(item: Item) {
    if (owns(item)) { update({ avatar: { ...profile.avatar, [item.key]: item.value } }); setSelected(null); return }
    if (profile.balance < item.price) { setError('Not enough simulated Robux. Add a fictional balance in your wallet.'); return }
    if (!window.confirm(`Buy ${item.name} for ${item.price} simulated Robux? This is a fictional purchase.`)) return
    update(current => {
      if (current.balance < item.price || (current.inventory || []).includes(item.name)) return current
      return { ...current, balance: current.balance - item.price, inventory: [...(current.inventory || []), item.name], transactions: [{ id: crypto.randomUUID(), description: `Fictional purchase: ${item.name}`, amount: -item.price, date: new Date().toLocaleDateString() }, ...current.transactions], avatar: { ...current.avatar, [item.key]: item.value } }
    })
    setError('')
    setSelected(null)
  }
  return <div className="page shop-page">
    <div className="marketplace-heading"><h1>Marketplace</h1><div className="marketplace-tools">{mode === 'simulator' && <label className="marketplace-search"><Search size={18}/><input aria-label="Search simulator items" placeholder="Search simulator items" value={query} onChange={e => setQuery(e.target.value)}/></label>}<button className="primary-button" onClick={() => go('Simulated Robux')}>Simulated Robux</button></div></div>
    <div className="catalog-mode" role="tablist" aria-label="Marketplace mode"><button role="tab" aria-selected={mode === 'catalog'} onClick={() => setMode('catalog')}>Roblox catalog</button><button role="tab" aria-selected={mode === 'simulator'} onClick={() => setMode('simulator')}>Simulator items & inventory</button></div>
    {mode === 'catalog' ? <LiveCatalog/> : <>
    <p className="shop-note">Fictional items and currency only. No real purchases.</p>
    <div className="marketplace-filters" aria-label="Marketplace categories">{['All', 'Hair', 'Accessories', 'Inventory'].map(item => <button key={item} className={filter === item ? 'selected' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
    <div className="shop-grid">{filtered.map(item => <button className="shop-item marketplace-item" key={item.name} onClick={() => { setError(''); setSelected(item) }}><div className="shop-preview"><img className="sim-item-image" src={`/item-${item.name.toLowerCase().replaceAll(' ', '-')}.png`} alt=""/></div><strong>{item.name}</strong><span>By Simulator</span><span className="item-price">{owns(item) ? 'Owned · Simulated' : <><Diamond size={14}/> {item.price} simulated Robux</>}</span></button>)}</div>
    {!filtered.length && <p>No items found.</p>}
    <button className="text-action" onClick={() => go('Avatar')}>Open avatar editor <ChevronRight size={16}/></button></>}
    {selected && <div className="marketplace-overlay" onClick={() => setSelected(null)}><section className="marketplace-dialog" role="dialog" aria-modal="true" aria-labelledby="item-name" onClick={e => e.stopPropagation()}><button className="icon-button" aria-label="Close item details" onClick={() => setSelected(null)}><X size={20}/></button><div className="shop-preview"><img className="sim-item-image" src={`/item-${selected.name.toLowerCase().replaceAll(' ', '-')}.png`} alt=""/></div><h2 id="item-name">{selected.name}</h2><p>Fictional avatar item · {owns(selected) ? 'Owned' : `${selected.price} simulated Robux`}</p><p>Your simulated balance: {profile.balance.toLocaleString()}</p>{error && <p className="error" role="alert">{error}</p>}<button className="primary-button" onClick={() => purchase(selected)}>{owns(selected) ? 'Equip item' : 'Buy with simulated Robux'}</button></section></div>}
  </div>
}
