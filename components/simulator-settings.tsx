'use client'

import { useState } from 'react'
import { Bell, Globe, LockKeyhole, Settings, ShieldCheck, UserRound } from 'lucide-react'
import type { Props } from './simulator-views'

const sections = [ { name: 'Account Info', icon: UserRound }, { name: 'Privacy', icon: LockKeyhole }, { name: 'Notifications', icon: Bell }, { name: 'Security', icon: ShieldCheck }, { name: 'App Settings', icon: Settings } ]

export function SettingsView({ profile, update, resetProfile }: Props & { resetProfile: () => void }) {
  const [section, setSection] = useState('Account Info')
  return <div className="settings-reference"><h1>Settings</h1><div className="settings-reference-layout"><nav className="settings-reference-nav" aria-label="Settings sections">{sections.map(({name,icon:Icon}) => <button key={name} className={section === name ? 'selected' : ''} onClick={() => setSection(name)}><Icon size={20}/><span>{name}</span></button>)}</nav><section className="settings-reference-content"><h2>{section}</h2>
    {section === 'Account Info' && <><div className="settings-row"><div><strong>Display Name</strong><p>Your fictional display name</p></div><input aria-label="Display Name" maxLength={30} value={profile.displayName} onChange={e => update({ displayName: e.target.value })}/></div><div className="settings-row"><div><strong>Username</strong><p>Your fictional username</p></div><input aria-label="Username" maxLength={20} value={profile.username} onChange={e => update({ username: e.target.value.replace(/[^a-zA-Z0-9_]/g, '') })}/></div><div className="settings-row"><div><strong>Email Address</strong><p>No real account is connected</p></div><span>Not connected</span></div><div className="settings-row"><div><strong>Account Location</strong><p>This simulator runs on your device.</p></div><Globe size={20}/></div></>}
    {section === 'Privacy' && <div className="settings-row"><div><strong>Who can see my profile?</strong><p>This is a simulated preference.</p></div><select aria-label="Who can see my profile?" value={profile.privacy} onChange={e => update({ privacy: e.target.value })}><option>Friends</option><option>Everyone</option><option>Only me</option></select></div>}
    {section === 'Notifications' && <label className="settings-row"><span><strong>Notifications</strong><p>Enable simulated notifications</p></span><input type="checkbox" checked={profile.notificationsEnabled} onChange={e => update({ notificationsEnabled: e.target.checked })}/></label>}
    {section === 'Security' && <div className="settings-row"><div><strong>Account security</strong><p>No real account, password, or payment information is connected.</p></div></div>}
    {section === 'App Settings' && <><label className="settings-row"><span><strong>Appearance</strong><p>Choose a display theme</p></span><select value={profile.appearance} onChange={e => update({ appearance: e.target.value })}><option>Light</option><option>Soft blue</option></select></label><label className="settings-row"><span><strong>Language</strong><p>Choose a language</p></span><select value={profile.language} onChange={e => update({ language: e.target.value })}><option>English</option></select></label><div className="settings-row"><div><strong>Reset profile</strong><p>Remove the current fictional account from this device.</p></div><button className="danger-button" onClick={resetProfile}>Reset profile</button></div></>}
    <p className="settings-footnote">These settings only affect this fictional simulator.</p></section></div></div>
}
