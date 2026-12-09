'use client'

import { useState } from 'react'
import { Check, Hexagon, Search, SlidersHorizontal, Trash2, X } from 'lucide-react'
import type { Avatar } from '@/lib/simulator'
import { AvatarPortrait, type Props } from './simulator-views'

type CatalogItem = { name: string; creator: string; price: string; image: string; category: string }
const items: CatalogItem[] = [
  { name: 'Ronin Katana', creator: 'Roblox', price: '41', image: '/catalog-1.png', category: 'Accessories' },
  { name: 'Earbuds + ipod bunii', creator: 'Hardsurfaced', price: '45', image: '/catalog-2.png', category: 'Accessories' },
  { name: 'Earbuds', creator: 'yumari', price: '45', image: '/catalog-3.png', category: 'Accessories' },
  { name: 'Black plaid scarf', creator: 'Snoopsie UGC', price: '45', image: '/catalog-4.png', category: 'Accessories' },
  { name: 'White gothic scarf', creator: 'Coast UGC', price: '45', image: '/catalog-5.png', category: 'Accessories' },
  { name: 'Blue chain', creator: 'Community creator', price: '45', image: '/catalog-6.png', category: 'Accessories' },
  { name: 'White puffer vest', creator: 'Community creator', price: '65', image: '/catalog-7.png', category: 'Clothing' },
  { name: 'Bottle accessory', creator: 'Community creator', price: '45', image: '/catalog-8.png', category: 'Accessories' },
  { name: 'Black cat', creator: 'Community creator', price: '75', image: '/catalog-9.png', category: 'Accessories' },
  { name: 'Silver rose crown', creator: 'Community creator', price: '65', image: '/catalog-10.png', category: 'Accessories' },
]
const featured = [ { name: 'Tix Wings', price: '15,750' }, { name: 'Paper Tix Hat', price: '675' }, { name: 'Ticket Scarf', price: '1,350' } ]
const categories = ['All', 'Avatars', 'Backgrounds', 'Body', 'Clothing', 'Accessories', 'Animations', 'Makeup']

function CatalogCard({ item, onSelect }: { item: CatalogItem; onSelect: (item: CatalogItem) => void }) {
  return <button className="catalog-card" onClick={() => onSelect(item)}><span className="catalog-art"><img src={item.image} alt=""/></span><strong>{item.name}</strong><span>{item.creator}</span><span className="catalog-price"><Hexagon size={15}/>{item.price}</span></button>
}

function Customize({ profile, update }: Pick<Props, 'profile' | 'update'>) {
  const [tab, setTab] = useState('Body')
  const avatar = profile.avatar
  function change(key: keyof Avatar, value: string) { update({ avatar: { ...avatar, [key]: value } }) }
  return <div className="customize-content"><div className="catalog-categories">{['Body', 'Clothing', 'Accessories', 'Face', 'Outfits'].map(value => <button key={value} className={tab === value ? 'selected' : ''} onClick={() => setTab(value)}>{value}</button>)}</div><div className="customize-fields">
    {tab === 'Body' && <><h2>Body &amp; hair</h2><label>Skin tone<input type="color" value={avatar.skin} onChange={e => change('skin', e.target.value)}/></label><label>Hairstyle<select value={avatar.hair} onChange={e => change('hair', e.target.value)}><option>Brown</option><option>Blonde</option><option>Black</option></select></label></>}
    {tab === 'Clothing' && <><h2>Clothing colors</h2><label>Shirt color<input type="color" value={avatar.shirt} onChange={e => change('shirt', e.target.value)}/></label><label>Pants color<input type="color" value={avatar.pants} onChange={e => change('pants', e.target.value)}/></label></>}
    {tab === 'Accessories' && <><h2>Accessories</h2><label>Accessory<select value={avatar.accessory} onChange={e => change('accessory', e.target.value)}><option>None</option><option>Cap</option><option>Glasses</option><option>Backpack</option></select></label></>}
    {tab === 'Face' && <><h2>Expression</h2><label>Face<select value={avatar.face} onChange={e => change('face', e.target.value)}><option>Smile</option><option>Happy</option><option>Cool</option></select></label></>}
    {tab === 'Outfits' && <><h2>Saved outfits</h2><button className="primary-button" onClick={() => update({ outfits: [...profile.outfits, { ...avatar }] })}>Save current outfit</button>{profile.outfits.length ? profile.outfits.map((outfit, i) => <div className="list-row" key={i}><AvatarPortrait avatar={outfit} small/><strong>Outfit {i + 1}</strong><button className="outline-button" onClick={() => update({ avatar: { ...outfit } })}>Wear</button><button className="icon-button" aria-label={`Delete outfit ${i + 1}`} onClick={() => update({ outfits: profile.outfits.filter((_, index) => index !== i) })}><Trash2 size={17}/></button></div>) : <p>No saved outfits yet.</p>}</>}
  </div></div>
}

export function AvatarView({ profile, update }: Props) {
  const [mode, setMode] = useState<'Marketplace' | 'Customize'>('Marketplace')
  const [category, setCategory] = useState('All')
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<CatalogItem | null>(null)
  const filtered = items.filter(item => (category === 'All' || item.category === category) && `${item.name} ${item.creator}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="catalog-layout"><div className="catalog-main"><div className="catalog-top"><div className="catalog-switch" aria-label="Avatar section"><button className={mode === 'Marketplace' ? 'selected' : ''} onClick={() => setMode('Marketplace')}>Marketplace</button><button className={mode === 'Customize' ? 'selected' : ''} onClick={() => setMode('Customize')}>Customize</button></div><button className="catalog-search-toggle" aria-label={searchOpen ? 'Close catalog search' : 'Search catalog'} onClick={() => setSearchOpen(!searchOpen)}>{searchOpen ? <X/> : <Search/>}</button></div>
    {mode === 'Marketplace' ? <>{searchOpen && <label className="catalog-search"><Search size={18}/><input aria-label="Search reference catalog" placeholder="Search marketplace" value={query} onChange={e => setQuery(e.target.value)}/></label>}<div className="catalog-category-row"><div className="catalog-categories">{categories.map(value => <button key={value} className={category === value ? 'selected' : ''} onClick={() => setCategory(value)}>{value}</button>)}</div><SlidersHorizontal size={22}/></div>{category === 'All' && !query && <div className="catalog-feature"><div className="catalog-feature-copy"><span>Featured</span><h1>Plus Days is here</h1><p>Explore featured items and find something new for your look.</p></div>{featured.map((item, index) => <div className="catalog-feature-item" key={item.name}><img src={`/featured-${index + 1}.png`} alt=""/><strong>{item.name}</strong><span><Hexagon size={16}/>{item.price}</span></div>)}</div>}<section className="catalog-section"><h2>{category === 'All' ? 'Recommended For You' : category}</h2><p className="catalog-note">Reference catalog items are for display only.</p>{filtered.length ? <div className="catalog-grid">{filtered.map(item => <CatalogCard key={item.name} item={item} onSelect={setSelected}/>)}</div> : <div className="catalog-empty">No reference items found in this category.</div>}</section></> : <Customize profile={profile} update={update}/>}</div>
    <aside className="catalog-preview"><div className="catalog-preview-toolbar"><img src="/reference-avatar.jpg" alt="Reference avatar"/><span><Hexagon size={16}/> {profile.balance.toLocaleString()}</span></div>{mode === 'Marketplace' ? <><img className="catalog-reference-avatar" src="/reference-avatar-preview.jpg" alt="Avatar shown in the supplied reference"/><p className="catalog-preview-note">Reference image · not a live avatar</p></> : <div className="catalog-live-avatar"><AvatarPortrait avatar={profile.avatar}/><strong>{profile.displayName}</strong><span>Simulated avatar preview</span></div>}</aside>
    {selected && <div className="catalog-dialog-backdrop"><div className="catalog-dialog" role="region" aria-labelledby="catalog-dialog-title"><button className="catalog-dialog-close" aria-label="Close item details" onClick={() => setSelected(null)}><X/></button><div className="catalog-dialog-art"><img src={selected.image} alt=""/></div><div><h2 id="catalog-dialog-title">{selected.name}</h2><p>By {selected.creator}</p><p><Hexagon size={16}/> {selected.price} <small>reference price</small></p><p>This reference item cannot be purchased or worn in the simulator.</p><button className="outline-button" onClick={() => setSelected(null)}><Check size={16}/> Close</button></div></div></div>}
  </div>
}
