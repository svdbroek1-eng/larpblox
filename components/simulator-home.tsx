'use client'

import { ChevronRight, ThumbsUp, UserPlus } from 'lucide-react'
import { games, type Game } from '@/lib/simulator'
import { AvatarPortrait, type Props } from './simulator-views'

function ExperienceRow({ title, items, openGame, go }: { title:string; items:Game[]; openGame:(game:Game)=>void; go:(page:string)=>void }) {
  return <section className="reference-section"><div className="reference-section-heading"><h2>{title}</h2><button onClick={()=>go('Discover')} aria-label={`See all ${title}`}><ChevronRight size={22}/></button></div><div className="reference-game-row">{items.map(game=><button className="reference-game" key={game.id} onClick={()=>openGame(game)}><img src={game.image} alt=""/><strong>{game.name}</strong><span><ThumbsUp size={14}/> {game.rating}% <span className="reference-separator">·</span> {game.players} playing</span></button>)}</div></section>
}

export function SimulatorHome({profile,go,openGame}:Props) {
 const recent = profile.recent.map(id=>games.find(game=>game.id===id)).filter((game):game is Game=>Boolean(game))
 const friends = profile.friends.filter(friend=>!friend.request)
 return <div className="reference-home"><div className="reference-tab">For you</div><button className="reference-profile" onClick={()=>go('Profile')}><AvatarPortrait avatar={profile.avatar} small/><strong>{profile.displayName}</strong><ChevronRight size={18}/></button><section className="reference-friends"><div className="reference-section-heading"><h2>Friends <span>({friends.length})</span></h2><button onClick={()=>go('Friends')} aria-label="See all fictional friends"><ChevronRight size={22}/></button></div><div className="reference-friend-row"><button className="reference-friend" onClick={()=>go('Friends')}><span className="reference-add-friend"><UserPlus size={27}/></span><strong>Add friends</strong></button>{friends.map((friend,index)=><button className="reference-friend" key={friend.id} onClick={()=>go('Friends')}><span className="reference-friend-image"><AvatarPortrait avatar={{...profile.avatar,hair:index%2?'Blonde':'Brown'}}/>{friend.online && <i/>}</span><strong>{friend.name}</strong></button>)}</div></section><ExperienceRow title="Continue" items={recent} openGame={openGame} go={go}/><ExperienceRow title="Recommended for you" items={[games[4],games[2],games[6],games[7],games[1],games[0]]} openGame={openGame} go={go}/><ExperienceRow title="Popular right now" items={[games[1],games[3],games[0],games[5],games[2]]} openGame={openGame} go={go}/><div className="reference-disclaimer">These experiences, players, and activity are fictional.</div></div>
}
