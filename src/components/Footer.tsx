import * as I from '../icons'
import Logo from './Logo'
import Checker from './Checker'


function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container foot-grid">
        <div>
          <Logo small />
          <p className="muted small">Good coffee. Cozy vibes.<br />Made fresh for you.</p>
          <div className="socials">
            {[I.Instagram, I.Facebook, I.TikTok, I.XIcon].map((Ic, i) => (
              <a key={i} href="#home" className="social" aria-label="Social link"><Ic size={16} /></a>
            ))}
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            {[['Home', '#home'], ['Menu', '#menu'], ['Our Story', '#story'], ['Visit Us', '#visit'], ['Reviews', '#home']].map(([l, h]) => (
              <li key={l}><a href={h}>{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>+60 12-345 6789</li>
            <li>hello@pinebrew.com</li>
            <li>12 Pine Street, Central Square, Kuala Lumpur</li>
          </ul>
        </div>
        <div>
          <h4>Open Daily</h4>
          <p className="hours">8:00 AM – 9:00 PM</p>
          <p className="muted small">Drop in for your morning coffee, afternoon catch-up, or something sweet after dinner.</p>
        </div>
      </div>
      <Checker className="foot-checker" />
    </footer>
  )
}


export default Footer