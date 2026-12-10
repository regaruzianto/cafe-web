import { useState, FormEvent } from 'react'
import * as I from '../icons'
import Logo from './Logo'


function Club() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const perks = [
    { icon: <I.Coin size={18} />, t: 'Earn Points', s: 'On every purchase' },
    { icon: <I.Lock size={18} />, t: 'Member Offers', s: 'Exclusive deals' },
    { icon: <I.Gift size={18} />, t: 'Birthday Treat', s: 'A little gift from us' },
    { icon: <I.Bolt size={18} />, t: 'Early Access', s: 'New drops & events' },
  ]
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (/^\S+@\S+\.\S+$/.test(email)) setDone(true)
  }
  return (
    <section className="club">
      <div className="container">
        <div className="club-top">
          <div className="club-logo"><Logo small /></div>
          <div className="club-text">
            <p className="eyebrow dark">Members get more</p>
            <h2 className="light">Join the Pine Club</h2>
            <p>Earn rewards, unlock member-only perks, and be first to hear about new drinks and special events.</p>
          </div>
          {done ? (
            <p className="thanks">Thanks for joining the Pine Club! ☕</p>
          ) : (
            <form className="club-form" onSubmit={submit}>
              <input type="email" required placeholder="Enter your email address" value={email} onChange={e => setEmail(e.target.value)} aria-label="Email address" />
              <button type="submit" className="btn btn-green">Join Now</button>
            </form>
          )}
        </div>
        <div className="perks">
          {perks.map(p => (
            <div key={p.t} className="perk">
              <span className="perk-icon">{p.icon}</span>
              <div><strong>{p.t}</strong><small>{p.s}</small></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


export default Club 