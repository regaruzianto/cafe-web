import { useState } from 'react';
import Logo from './Logo'


function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    ['Home', '#home'],
    ['Menu', '#menu'],
    ['Our Story', '#story'],
    ['Visit Us', '#visit'],
    ['Contact', '#contact'],
  ]
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Logo />
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="#menu" className="btn btn-orange btn-sm nav-cta" onClick={() => setOpen(false)}>Order Now</a>
        </nav>
        <button className="burger" aria-label="Toggle menu" onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

export default Navbar;