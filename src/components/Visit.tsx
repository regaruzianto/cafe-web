import * as I from '../icons'


function Visit() {
  const rows = [
    { icon: <I.Pin size={20} />, label: 'Address', value: '12 Pine Street, Central Square, Kuala Lumpur' },
    { icon: <I.Clock size={20} />, label: 'Opening Hours', value: 'Daily · 8:00 AM – 9:00 PM' },
    { icon: <I.Phone size={20} />, label: 'Contact', value: '+60 12-345 6789 · hello@pinebrew.com' },
  ]
  return (
    <section id="visit" className="visit">
      <div className="container split">
        <div className="photo"><img src={`${import.meta.env.BASE_URL}img/visit.jpg`} alt="Pine Brew cup and croissant" loading="lazy" /></div>
        <div>
          <p className="eyebrow">Visit us</p>
          <h2 className="light">Your cozy stop for good coffee &amp; slow moments</h2>
          <p className="muted">Drop by for handcrafted coffee, fresh pastries, and a calm little corner to slow down.</p>
          <ul className="info">
            {rows.map(r => (
              <li key={r.label}>
                <span className="info-icon">{r.icon}</span>
                <div><small>{r.label}</small><strong>{r.value}</strong></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}


export default Visit