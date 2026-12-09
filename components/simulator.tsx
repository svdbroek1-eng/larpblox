'use client'

import { useEffect, useState } from 'react'
import { BarChart3, Bell, CircleEllipsis, Home, MessageSquare, Search, Shirt, UserRound, Users, Wallet, Settings, Sparkles, Backpack, Shield, ShoppingBag, ChevronRight, Hexagon } from 'lucide-react'
import { makeProfile, type Game, type Profile } from '@/lib/simulator'
import { AvatarPortrait, DiscoverView, GameView, ProfileView, AvatarView, WalletView, FriendsView, MessagesView, SettingsView, ProfilesView } from './simulator-views'
import { SimulatorHome } from './simulator-home'

type Store = { profiles: Profile[]; active: string }
const storageKey = 'playbox-simulator-v1'
const navigation = [ { name: 'Home', icon: Home }, { name: 'Discover', label: 'Charts', icon: BarChart3 }, { name: 'Avatar', icon: Shirt }, { name: 'Messages', label: 'Chat', icon: MessageSquare }, { name: 'More', icon: CircleEllipsis } ]

export function Simulator() {
  const [store, setStore] = useState<Store | null>(null)
  const [page, setPage] = useState('Home')
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState(false)
  const [storageError, setStorageError] = useState(false)
  useEffect(() => { try { const saved = localStorage.getItem(storageKey); if (saved) { const parsed = JSON.parse(saved) as Store; if (parsed.profiles?.length && parsed.profiles.some(p => p.id === parsed.active)) { setStore(parsed); return } } const profile = makeProfile(); setStore({ profiles: [profile], active: profile.id }) } catch { const profile = makeProfile(); setStore({ profiles: [profile], active: profile.id }); setStorageError(true) } }, [])
  useEffect(() => { if (store) { try { localStorage.setItem(storageKey, JSON.stringify(store)) } catch { setStorageError(true) } } }, [store])
  if (!store) return <div className="loading-screen">Loading your fictional world…</div>
  const profile = store.profiles.find(p => p.id === store.active) || store.profiles[0]
  function update(changes: Partial<Profile> | ((p: Profile) => Profile)) { setStore(s => s ? { ...s, profiles: s.profiles.map(p => p.id === s.active ? typeof changes === 'function' ? changes(p) : { ...p, ...changes } : p) } : s) }
  function go(name: string) { setPage(name); setSelectedGame(null); setNotice(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  function openGame(game: Game) { setSelectedGame(game); setPage('Experience'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  function play(game: Game) { update(p => ({ ...p, recent: [game.id, ...p.recent.filter(id => id !== game.id)], notifications: [`You visited ${game.name} in the simulator.`, ...p.notifications] })); go('Home') }
  function addProfile(name: string) { const p = makeProfile(name); setStore(s => s ? { profiles: [...s.profiles, p], active: p.id } : s); go('Profile') }
  function switchProfile(id: string) { setStore(s => s ? { ...s, active: id } : s); go('Home') }
  function resetProfile() { if (window.confirm(`Reset ${profile.displayName}'s fictional account? This cannot be undone.`)) { const fresh = makeProfile(profile.displayName); setStore(s => s ? { ...s, profiles: s.profiles.map(p => p.id === profile.id ? { ...fresh, id: p.id } : p) } : s); go('Home') } }
  const props = { profile, update, go, openGame }
  return <div className="app-shell reference-shell">
    <div className="simulation-bar"><Sparkles size={14}/><span>SIMULATOR MODE</span><span className="simulation-detail">Fictional profiles and currency · Not affiliated with Roblox</span></div>
    <header className="reference-header">
      <button className="reference-brand" onClick={() => go('Home')} aria-label="Roblox simulator home"><img src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/roblox/default.svg" alt=""/><span>ROBLOX</span><small>SIMULATOR</small></button>
      <form className="reference-search" onSubmit={e => { e.preventDefault(); go('Discover') }}><Search size={20}/><input aria-label="Search fictional experiences" placeholder="Search" value={search} onChange={e => setSearch(e.target.value)}/></form>
      <div className="reference-actions"><button className="reference-balance" onClick={() => go('Simulated Robux')} aria-label={`${profile.balance} simulated Robux`}><Hexagon size={18}/><strong>{profile.balance.toLocaleString()}</strong><small>simulated</small></button><button className="reference-icon" aria-label="Notifications" onClick={() => setNotice(!notice)}><Bell size={22}/>{profile.notifications.length > 0 && <i/>}</button></div>
      {notice && <div className="top-popover notice-popover"><div className="popover-title"><strong>Notifications</strong><button onClick={() => update({ notifications: [] })}>Clear all</button></div>{profile.notifications.length ? profile.notifications.map((n, i) => <p key={i}>{n}</p>) : <p>No notifications yet.</p>}</div>}
    </header>
    <aside className="reference-sidebar"><nav aria-label="Main navigation">{navigation.map(({name,label,icon:Icon}) => <button key={name} className={page === name || (page === 'Experience' && name === 'Discover') ? 'active' : ''} onClick={() => go(name)}>{name === 'Avatar' ? <img className="reference-nav-avatar" src="/reference-avatar.jpg" alt=""/> : <Icon size={24}/>}<span>{label || name}</span></button>)}</nav></aside>
    <main className="reference-main">{storageError && <div className="storage-error">Local storage is unavailable. Changes may not persist on this device.</div>}{page === 'Home' && <SimulatorHome {...props}/>} {page === 'Discover' && <DiscoverView {...props} search={search} setSearch={setSearch}/>} {page === 'Experience' && selectedGame && <GameView {...props} game={selectedGame} play={play}/>} {page === 'Profile' && <ProfileView {...props}/>} {page === 'Avatar' && <AvatarView {...props}/>} {page === 'Simulated Robux' && <WalletView {...props}/>} {page === 'Friends' && <FriendsView {...props}/>} {page === 'Messages' && <MessagesView {...props}/>} {page === 'Settings' && <SettingsView {...props} resetProfile={resetProfile}/>} {page === 'Profiles' && <ProfilesView {...props} profiles={store.profiles} addProfile={addProfile} switchProfile={switchProfile} resetProfile={resetProfile}/>} {page === 'More' && <MoreView go={go}/>}<footer className="reference-footer">This is a fictional simulator and is not affiliated with Roblox.</footer></main>
    <nav className="reference-bottom" aria-label="Mobile navigation">{navigation.map(({name,label,icon:Icon}) => <button key={name} onClick={() => go(name)} className={page === name ? 'active' : ''}>{name === 'Avatar' ? <img className="reference-nav-avatar" src="/reference-avatar.jpg" alt=""/> : <Icon size={22}/>}<span>{label || name}</span></button>)}</nav>
  </div>
}

function MoreView({go}: {go:(page:string)=>void}) {
  const items = [ { label:'Marketplace', icon:ShoppingBag, page:'Avatar' }, { label:'Profile', icon:UserRound, page:'Profile' }, { label:'Friends', icon:Users, page:'Friends' }, { label:'Simulated Robux', icon:Wallet, page:'Simulated Robux' }, { label:'Inventory', icon:Backpack, page:'Avatar' }, { label:'Messages', icon:MessageSquare, page:'Messages' }, { label:'LARP mode', icon:Sparkles, page:'Profiles' }, { label:'Settings', icon:Settings, page:'Settings' } ]
  return <div className="page more-page"><h1>More</h1><div className="more-grid">{items.map(({label,icon:Icon,page})=><button key={label} onClick={()=>go(page)}><Icon size={34}/><strong>{label}</strong><ChevronRight size={16} className="more-chevron"/></button>)}</div><div className="more-note"><Shield size={18}/><span>All profiles, messages, and currency are fictional. Nothing connects to Roblox.</span></div></div>
}
