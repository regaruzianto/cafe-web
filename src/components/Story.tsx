import * as I from '../icons'


function Story() {
  return (
    <section id="story" className="story">
      <div className="container split">
        <div className="photo"><img src={`${import.meta.env.BASE_URL}img/story.jpg`} alt="Pine Brew coffee and croissant" loading="lazy" /></div>
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="light">More than just coffee</h2>
          <p className="muted">Pine Brew is created for those who appreciate quality, comfort, and connection. We source the best beans, bake fresh daily, and craft every cup with care. This is your space to slow down and enjoy the moment.</p>
          <a href="#story" className="btn btn-orange btn-sm">Learn more <I.ArrowRight size={14} /></a>
        </div>
      </div>
    </section>
  )
}

export default Story