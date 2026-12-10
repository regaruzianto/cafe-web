import * as I from '../icons'


function Why() {
  const items = [
    { icon: <I.Cup size={30} />, title: 'Premium Quality', text: 'We use premium beans and fresh ingredients for the best taste every time.', tone: 'green' },
    { icon: <I.Heart size={30} />, title: 'Made With Care', text: 'Every cup is prepared with passion so you enjoy comfort, warmth, and great flavor.', tone: 'orange' },
    { icon: <I.Users size={30} />, title: 'Warm Community', text: 'A cozy place to gather, relax, and enjoy meaningful moments with people you love.', tone: 'green' },
  ]
  return (
    <section className="why">
      <div className="container">
        <div className="title-row">
          <span className="line grow" />
          <h2>Why choose us?</h2>
          <span className="line grow" />
        </div>
        <div className="why-grid">
          {items.map(it => (
            <div key={it.title} className={`why-card ${it.tone}`}>
              <div className="why-icon">{it.icon}</div>
              <div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Why