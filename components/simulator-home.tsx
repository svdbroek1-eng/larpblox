'use client'

import { ChevronRight, QrCode, ThumbsUp, UserPlus } from 'lucide-react'
import { games, type Game } from '@/lib/simulator'
import { AvatarPortrait, type Props } from './simulator-views'

const referenceGames: Game[] = [
  { ...games[0], name: 'Barber Shop', rating: 74, image: '/reference-game-1.jpg' },
  { ...games[1], name: 'Rivals', rating: 93, image: '/reference-game-2.jpg' },
  { ...games[2], name: 'RoChess!', rating: 74, image: '/reference-game-3.jpg' },
  ...games.slice(3),
]

function ExperienceRow({ title, items, openGame, go }: { title: string; items: Game[]; openGame: (game: Game) => void; go: (page: string) => void }) {
  return <section className="reference-section"><div className="reference-section-heading"><h2>{title}</h2><button onClick={() => go('Discover')} aria-label={`See all ${title}`}><ChevronRight size={22}/></button></div><div className="reference-game-row">{items.map(game => <button className="reference-game" key={game.id} onClick={() => openGame(game)}><img src={game.image} alt=""/><strong>{game.name}</strong><span><ThumbsUp size={16}/> {game.rating}% rating</span></button>)}</div></section>
}

export function SimulatorHome({ profile, go, openGame }: Props) {
  const friends = profile.friends.filter(friend => !friend.request)
  return <div className="reference-home"><div className="reference-tab">For you</div><button className="reference-profile" onClick={() => go('Profile')}><img className="reference-profile-image" src="/reference-avatar.jpg" alt=""/><strong>{profile.displayName}</strong><ChevronRight size={18}/></button><section className="reference-friends"><div className="reference-friend-row"><button className="reference-friend" onClick={() => go('Friends')}><span className="reference-add-friend"><UserPlus size={38}/></span><strong>Add friends</strong></button><button className="reference-friend" onClick={() => go('Profile')}><span className="reference-add-friend"><QrCode size={38}/></span><strong>Profile</strong></button>{friends.length === 0 && <p className="reference-friend-empty"><strong>Let&apos;s go!</strong> Add your first friend.</p>}{friends.map((friend,index) => <button className="reference-friend" key={friend.id} onClick={() => go('Friends')}><span className="reference-friend-image"><AvatarPortrait avatar={{ ...profile.avatar, hair: index % 2 ? 'Blonde' : 'Brown' }}/>{friend.online && <i/>}</span><strong>{friend.name}</strong></button>)}</div></section><ExperienceRow title="Recommended for you" items={referenceGames} openGame={openGame} go={go}/><div className="reference-disclaimer">These experiences, players, and activity are fictional.</div></div>
}
