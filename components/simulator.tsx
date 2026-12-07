'use client'

import { useEffect, useState } from 'react'
import { Bell, ChevronDown, CircleHelp, Compass, CreditCard, Home, Menu, MessageCircle, Search, Settings, Shirt, ShoppingBag, Users, UserRound, X, Plus, Sparkles, MoreHorizontal } from 'lucide-react'
import { games, makeProfile, type Game, type Profile } from '@/lib/simulator'
import { AvatarPortrait, DiscoverView, GameView, ProfileView, AvatarView, WalletView, FriendsView, MessagesView, SettingsView, ProfilesView } from './simulator-views'
import { RobloxHome } from './roblox-home'
import { Marketplace } from './marketplace'
import { ReferenceProfile, ReferenceCharts } from './reference-pages'

type Store = { profiles: Profile[]; active: string }
const storageKey = 'playbox-simulator-v1'
const navigation = [ { name: 'Home', icon: Home }, { name: 'Discover', icon: Compass }, { name: 'Avatar', icon: Shirt }, { name: 'Avatar Shop', icon: ShoppingBag }, { name: 'Profile', icon: UserRound }, { name: 'Friends', icon: Users }, { name: 'Messages', icon: MessageCircle }, { name: 'Simulated Robux', icon: CreditCard }, { name: 'Settings', icon: Settings } ]

export function Simulator() {
  const [store, setStore] = useState<Store | null>(null)
  const [page, setPage] = useState('Home')
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)
  const [messageTarget, setMessageTarget] = useState('')
  const [search, setSearch] = useState('')
  const [menu, setMenu] = useState(false)
  const [notice, setNotice] = useState(false)
  const [switcher, setSwitcher] = useState(false)
  const [storageError, setStorageError] = useState(false)
  useEffect(() => { try { const saved = localStorage.getItem(storageKey); if (saved) { const parsed = JSON.parse(saved) as Store; if (parsed.profiles?.length && parsed.profiles.some(p => p.id === parsed.active)) { setStore(parsed); return } } const profile = makeProfile(); setStore({ profiles: [profile], active: profile.id }) } catch { const profile = makeProfile(); setStore({ profiles: [profile], active: profile.id }); setStorageError(true) } }, [])
  useEffect(() => { if (store) { try { localStorage.setItem(storageKey, JSON.stringify(store)) } catch { setStorageError(true) } } }, [store])
  if (!store) return <div className="loading-screen">Loading your fictional world…</div>
  const profile = store.profiles.find(p => p.id === store.active) || store.profiles[0]
  function update(changes: Partial<Profile> | ((p: Profile) => Profile)) { setStore(s => s ? { ...s, profiles: s.profiles.map(p => p.id === s.active ? typeof changes === 'function' ? changes(p) : { ...p, ...changes } : p) } : s) }
  function go(name: string) { setPage(name); setSelectedGame(null); setMenu(false); setNotice(false); setSwitcher(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  function openGame(game: Game) { setSelectedGame(game); setPage('Experience'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  function play(game: Game) { update(p => ({ ...p, recent: [game.id, ...p.recent.filter(id => id !== game.id)], notifications: p.notificationsEnabled ? [`You visited ${game.name} in the simulator.`, ...p.notifications] : p.notifications })); go('Home') }
  function addProfile(name: string) { const p = makeProfile(name); setStore(s => s ? { profiles: [...s.profiles, p], active: p.id } : s); go('Profile') }
  function switchProfile(id: string) { setStore(s => s ? { ...s, active: id } : s); go('Home') }
  function resetProfile() { if (window.confirm(`Reset ${profile.displayName}'s fictional account? This cannot be undone.`)) { const fresh = makeProfile(profile.displayName); setStore(s => s ? { ...s, profiles: s.profiles.map(p => p.id === profile.id ? { ...fresh, id: p.id } : p) } : s); go('Home') } }
  const props = { profile, update, go, openGame, openMessage: (id: string) => { setMessageTarget(id); go('Messages') }, messageTarget }
  return <div className={`app-shell ${profile.appearance === 'Soft blue' ? 'soft-blue' : ''}`}>
    <div className="simulation-bar"><Sparkles size={14}/><span>SIMULATOR MODE · UNOFFICIAL</span><span className="simulation-detail">Fictional account and currency · Not affiliated with Roblox</span></div>
    <header className="topbar"><button className="icon-button mobile-menu" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close navigation' : 'Open navigation'}>{menu ? <X/> : <Menu/>}</button><button className="brand" onClick={() => go('Home')} aria-label="Unofficial Roblox LARP simulator home"><img src="/roblox-wordmark.svg" alt="Roblox"/><span>UNOFFICIAL</span></button><nav className="top-links" aria-label="Main navigation"><button onClick={() => go('Discover')}>Charts</button><button onClick={() => go('Avatar Shop')}>Marketplace</button><button onClick={() => go('Profiles')}>Create</button><button onClick={() => go('Simulated Robux')}>Robux</button></nav><form className="search" onSubmit={e => { e.preventDefault(); go('Discover') }}><Search size={18}/><input aria-label="Search experiences" placeholder="Search experiences" value={search} onChange={e => setSearch(e.target.value)}/><span className="search-key">/</span></form><div className="top-actions"><button className="icon-button notification-button" aria-label="Notifications" onClick={() => { setNotice(!notice); setSwitcher(false) }}><Bell size={21}/>{profile.notifications.length > 0 && <i/>}</button><button className="balance-button" onClick={() => go('Simulated Robux')} aria-label={`${profile.balance} simulated Robux`}><span className="robux-icon" aria-hidden="true"/><strong>{profile.balance.toLocaleString()}</strong><Plus size={14}/></button><button className="account-button" onClick={() => { setSwitcher(!switcher); setNotice(false) }} aria-label="Switch fictional profile"><AvatarPortrait avatar={profile.avatar} small/><ChevronDown size={15}/></button></div>
      {notice && <div className="top-popover notice-popover"><div className="popover-title"><strong>Notifications</strong><button onClick={() => update({ notifications: [] })}>Clear all</button></div>{profile.notifications.length ? profile.notifications.map((n, i) => <p key={i}>{n}</p>) : <p>No notifications yet.</p>}</div>}
      {switcher && <div className="top-popover account-popover"><strong>Fictional profiles</strong>{store.profiles.map(p => <button className="profile-option" key={p.id} onClick={() => switchProfile(p.id)}><AvatarPortrait avatar={p.avatar} small/><span>{p.displayName}<small>@{p.username}</small></span>{p.id === profile.id && '✓'}</button>)}<button className="popover-link" onClick={() => go('Profiles')}>Manage profiles</button></div>}
    </header>
    <aside id="sidebar-navigation" className={`sidebar ${menu ? 'sidebar-open' : ''}`}><button className="side-account" onClick={() => go('Profile')}><AvatarPortrait avatar={profile.avatar} small/><span><strong>{profile.displayName}</strong><small>@{profile.username}</small></span></button><div className="sidebar-rule"/><nav aria-label="Sidebar navigation">{navigation.map(({name,icon:Icon}) => <button key={name} className={`nav-item ${page === name || (page === 'Experience' && name === 'Discover') ? 'active' : ''}`} onClick={() => go(name)}><Icon size={19}/><span>{name}</span>{name === 'Messages' && <span className="nav-dot"/>}</button>)}</nav><div className="sidebar-rule"/><button className={`nav-item ${page === 'Profiles' ? 'active' : ''}`} onClick={() => go('Profiles')}><Sparkles size={19}/><span>LARP mode</span></button><div className="side-bottom"><CircleHelp size={18}/><div><strong>Just playing pretend.</strong><p>All profiles, activity, and currency are simulated.</p></div></div></aside>
    <main className="main-content">{storageError && <div className="storage-error">Local storage is unavailable. Changes may not persist on this device.</div>}{page === 'Home' && <RobloxHome {...props}/>} {page === 'Avatar Shop' && <Marketplace {...props}/>} {page === 'Discover' && <ReferenceCharts {...props} search={search} setSearch={setSearch}/>} {page === 'Experience' && selectedGame && <GameView {...props} game={selectedGame} play={play}/>} {page === 'Profile' && <ReferenceProfile {...props}/>} {page === 'Avatar' && <AvatarView {...props}/>} {page === 'Simulated Robux' && <WalletView {...props}/>} {page === 'Friends' && <FriendsView {...props}/>} {page === 'Messages' && <MessagesView {...props}/>} {page === 'Settings' && <SettingsView {...props} resetProfile={resetProfile}/>} {page === 'Profiles' && <ProfilesView {...props} profiles={store.profiles} addProfile={addProfile} switchProfile={switchProfile} resetProfile={resetProfile}/>}<footer>LARP Simulator is an independent fictional simulator. Not affiliated with Roblox. <span>Made for imagination.</span></footer></main>
    <nav className="mobile-bottom" aria-label="Mobile navigation">{navigation.filter(n => ['Home','Discover','Avatar','Friends'].includes(n.name)).map(({name,icon:Icon}) => <button key={name} onClick={() => go(name)} className={page === name ? 'active' : ''}><Icon size={20}/><span>{name === 'Discover' ? 'Charts' : name}</span></button>)}<button onClick={() => setMenu(!menu)} className={menu ? 'active' : ''} aria-expanded={menu} aria-controls="sidebar-navigation"><MoreHorizontal size={20}/><span>More</span></button></nav>
  </div>
}
