import React, { useEffect, useState } from 'react'

const slides = [
  { image: '/atelier-bedroom.jpg', title: 'Sleep better.', emphasis: 'Live beautifully.', label: 'Explore collections', page: 'collections', eyebrow: 'Modo Mattress' },
  { image: '/linen.jpg', title: 'A softer', emphasis: 'place to land.', label: 'View mattresses', page: 'mattresses', eyebrow: 'Our mattresses' },
  { image: '/suite.jpg', title: 'The art of', emphasis: 'making beds.', label: 'Our story', page: 'about', eyebrow: 'Inside the atelier' },
]

const links = [['home', 'Home'], ['collections', 'Collections'], ['mattresses', 'Mattresses'], ['about', 'About us']]

function Arrow({ direction = '' }) {
  return <svg aria-hidden="true" className={direction} width="23" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M1 9h21m-7-7 7 7-7 7" /></svg>
}

export function InnerNav({ activePage, onNavigate }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 48)
    const escape = event => { if (event.key === 'Escape') setOpen(false) }
    scroll()
    window.addEventListener('scroll', scroll)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('keydown', escape)
    }
  }, [])
  function visit(page) {
    setOpen(false)
    onNavigate(page)
  }
  return (
    <nav aria-label="Main" className={`masthead ${activePage === 'home' && !scrolled && !open ? 'overlay' : ''}`}>
      <button aria-label="Modo Mattress home" className="brand" onClick={() => visit('home')}><img src="/logo.png" alt="Modo Mattress" /></button>
      <div className={`site-links ${open ? 'expanded' : ''}`} id="site-links">
        {links.map(([page, label]) => <button key={page} aria-current={activePage === page ? 'page' : undefined} onClick={() => visit(page)}>{label}</button>)}
      </div>
      <button className="contact-link" onClick={() => visit('contact')}>Contact us <Arrow direction="diagonal" /></button>
      <button className="menu-toggle" aria-expanded={open} aria-controls="site-links" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}><span/><span/></button>
    </nav>
  )
}

export default function HeroSection({ onNavigate }) {
  const [index, setIndex] = useState(0)
  const slide = slides[index]
  const change = step => setIndex(value => (value + step + slides.length) % slides.length)
  return <>
    <InnerNav activePage="home" onNavigate={onNavigate} />
    <section className="showcase" aria-label="Modo highlights" aria-roledescription="carousel">
      <img className="scene" key={slide.image} src={slide.image} alt="" fetchPriority="high" />
      <div className="story" aria-live="polite">
        <p className="kicker">{slide.eyebrow}</p>
        <h1>{slide.title}<br/>{slide.emphasis}</h1>
        <button className="explore" onClick={() => onNavigate(slide.page)}>{slide.label}<Arrow /></button>
      </div>
      <div className="hero-controls">
        <div className="slide-count">0{index + 1}<span><i style={{width: (index + 1) * 100 / slides.length + '%'}} /></span>03</div>
        <button className="discover" onClick={event => event.currentTarget.closest('section').nextElementSibling?.scrollIntoView({behavior: 'smooth'})}>Scroll to discover <Arrow direction="down" /></button>
        <div className="slide-buttons">
          <button aria-label="Previous slide" onClick={() => change(-1)}><Arrow direction="back" /></button>
          <button aria-label="Next slide" onClick={() => change(1)}><Arrow /></button>
        </div>
      </div>
    </section>
  </>
}
