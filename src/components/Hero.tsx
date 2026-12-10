import Checker from './Checker'
import * as I from '../icons'


function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Freshly brewed · every day</p>
          <h1>A place for refreshing coffee</h1>
          <Checker className="hero-checker" />
          <p className="hero-sub">Good coffee. Cozy vibes.<br />Made fresh for you,<br />right where you are.</p>
          <div className="btn-row">
            <a href="#menu" className="btn btn-orange">Order Now <span className="circle"><I.ArrowRight size={14} /></span></a>
            <a href="#menu" className="btn btn-outline">View Menu</a>
          </div>
        </div>
        <div className="hero-img">
          <img src={`${import.meta.env.BASE_URL}img/hero.jpg`} alt="Pine Brew cup with a fresh croissant" />
        </div>
      </div>
    </section>
  )
}

export default Hero;