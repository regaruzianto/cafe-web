import Checker from './Checker'
import { testimonials } from '../data'
import * as I from '../icons'


function Reviews() {
  return (
    <section className="reviews">
      <div className="container">
        <div className="title-row">
          <Checker className="grow" />
          <h2>Customer Love</h2>
          <Checker className="grow" />
        </div>
        <div className="review-grid">
          {testimonials.map((t, i) => (
            <figure key={t.name} className={`review ${i === 1 ? 'dark' : ''}`}>
              <div className="stars">{Array.from({ length: 5 }, (_, k) => <I.Star key={k} />)}</div>
              <blockquote>“{t.text}”</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews