import { useState, useMemo } from 'react'
import Checker from './Checker'
import * as I from '../icons'
import type { Category } from '../data'
import { categories, menuItems } from '../data'

const PER_PAGE = 6

function Menu() {
  const [cat, setCat] = useState<'All' | Category>('All')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => (cat === 'All' ? menuItems : menuItems.filter(m => m.category === cat)), [cat])
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <section id="menu" className="menu">
      <div className="container">
        <div className="title-row">
          <Checker className="grow" />
          <h2>Explore Our Menu</h2>
          <Checker className="grow" />
        </div>

        <div className="chips" role="tablist">
          {categories.map(c => (
            <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => { setCat(c); setPage(1) }}>
              {c}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="empty">Coming soon — new items are on the way!</p>
        ) : (
          <div className="cards">
            {visible.map((m, i) => (
              <article key={m.id} className={`card ${(Math.floor(i / 3) + i) % 2 === 0 ? 'green' : 'orange'}`}>
                <div className="card-img">
                  <img src={m.image} alt={m.name} loading="lazy" />
                  <span className="num">{String(m.id).padStart(2, '0')}</span>
                  {m.badge && <span className="badge">{m.badge}</span>}
                </div>
                <div className="card-body">
                  <small className="cat">{m.category}</small>
                  <div className="card-head">
                    <h3>{m.name}</h3>
                    <span className="price">RM {m.price}</span>
                  </div>
                  <p>{m.description}</p>
                  <a href="#menu" className="details">View details <I.ArrowRight size={12} /></a>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="pager">
          <button className="pg pg-arrow" disabled={page === 1} onClick={() => setPage(p => p - 1)} aria-label="Previous page"><I.ArrowLeft size={16} /></button>
          {Array.from({ length: Math.max(pages, 3) }, (_, i) => i + 1).map(n => (
            <button key={n} className={`pg ${n === page ? 'active' : ''}`} disabled={n > pages} onClick={() => setPage(n)}>{n}</button>
          ))}
          <button className="pg pg-arrow" disabled={page >= pages} onClick={() => setPage(p => p + 1)} aria-label="Next page"><I.ArrowRight size={16} /></button>
        </div>
      </div>
    </section>
  )
}


export default Menu