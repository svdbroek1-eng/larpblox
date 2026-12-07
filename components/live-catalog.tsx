'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { ExternalLink, Search } from 'lucide-react'

type CatalogItem = { id: number; type: 'Asset' | 'Bundle'; name: string; creator: string; price: number | null; priceStatus: string | null; image: string | null }
type CatalogResponse = { items: CatalogItem[] }
const fetcher = async (url: string): Promise<CatalogResponse> => { const response = await fetch(url); if (!response.ok) throw new Error('Unavailable'); return response.json() }

export function LiveCatalog() {
  const [input, setInput] = useState('')
  const [query, setQuery] = useState('')
  const { data, error, isLoading, mutate } = useSWR(`/api/catalog?q=${encodeURIComponent(query)}`, fetcher, { revalidateOnFocus: false, shouldRetryOnError: false })
  return <section aria-label="Roblox catalog">
    <p className="catalog-note">Real Roblox catalog items and listed prices, provided by Roblox. Prices can change; check Roblox for the latest. These items cannot be purchased or equipped in this simulator.</p>
    <form className="live-search" onSubmit={event => { event.preventDefault(); setQuery(input.trim()) }}><Search size={18}/><input aria-label="Search real Roblox items" placeholder="Search real Roblox items" maxLength={80} value={input} onChange={event => setInput(event.target.value)}/><button type="submit">Search</button></form>
    <div className="marketplace-filters" aria-label="Search suggestions">{['All', 'Hair', 'Accessories', 'Clothing', 'Faces', 'Heads', 'Body parts', 'Animation packs'].map(category => <button key={category} className={query === (category === 'All' ? '' : category) ? 'selected' : ''} onClick={() => { const term = category === 'All' ? '' : category; setInput(term); setQuery(term) }}>{category}</button>)}</div>
    {isLoading && <p role="status">Loading Roblox catalog…</p>}
    {error && <div className="catalog-error" role="alert"><p>Roblox catalog is temporarily unavailable or rate-limited. Try again shortly.</p><button className="outline-button" onClick={() => mutate()}>Try again</button></div>}
    {data && !data.items.length && <p>No matching items found on Roblox.</p>}
    {data && <div className="shop-grid live-grid">{data.items.map(item => <a className="shop-item live-item" key={`${item.type}-${item.id}`} href={`https://www.roblox.com/${item.type === 'Bundle' ? 'bundles' : 'catalog'}/${item.id}`} target="_blank" rel="noopener noreferrer"><div className="live-item-image">{item.image ? <img src={item.image} alt="" loading="lazy"/> : <span>Preview unavailable</span>}</div><strong>{item.name}</strong><span>By {item.creator}</span><span className="item-price">{typeof item.price === 'number' && item.price > 0 && <span className="robux-icon" aria-hidden="true"/>}{item.price === 0 ? 'Free' : typeof item.price === 'number' ? `${item.price.toLocaleString()} Robux` : item.priceStatus || 'Price unavailable'} <ExternalLink size={14} aria-hidden="true"/></span></a>)}</div>}
  </section>
}
