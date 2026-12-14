import { useState } from 'react'
import React from 'react'
import HeroSection, { InnerNav } from './HeroSection'
import FeaturedCollections from './FeaturedCollections'
import BestsellingBeds from './BestsellingBeds'
import WhyChooseUs from './WhyChooseUs'
import Testimonials from './Testimonials'
import FooterCTA from './FooterCTA'
import AboutUs from './AboutUs'
import MattressPage from './MattressPage'
import CollectionsPage from './CollectionsPage'
import ContactPage from './ContactPage'
import ProductDetail from './ProductDetail'
import PrivacyPolicyPage from './PrivacyPolicyPage'
import ReturnPolicyPage from './ReturnPolicyPage'
import NotFoundPage from './NotFoundPage'

import { getProductById } from './api'

const pages = ['home', 'about', 'mattresses', 'collections', 'contact', 'privacy', 'returns']

function currentRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const productMatch = path.match(/^\/product\/([^/]+)$/)
  if (productMatch) return { page: 'product', id: productMatch[1], from: history.state?.from || history.state?.product?._from }
  const page = path === '/' ? 'home' : path.slice(1)
  return { page: pages.includes(page) ? page : 'missing', category: new URLSearchParams(location.search).get('category') }
}

function App() {
  const [route, setRoute] = useState(currentRoute)
  const [lookup, setLookup] = useState(null)
  const { page } = route
  const result = lookup?.route === route ? lookup : null
  const selectedProduct = result?.product && { ...result.product, _from: route.from }

  React.useEffect(() => {
    const restore = () => setRoute(currentRoute())
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])

  React.useEffect(() => {
    if (page !== 'product') return
    let active = true
    getProductById(route.id).then(({ data }) => {
      if (active) setLookup({ route, product: data.product })
    }).catch(error => {
      if (active) setLookup({ route, status: error.response?.status || 503 })
    })
    return () => { active = false }
  }, [route, page])

  function go(path, state = null) {
    if (path !== location.pathname + location.search) history.pushState(state, '', path)
    setRoute(currentRoute())
    window.scrollTo(0, 0)
  }

  const navigateTo = (nextPage, category) => go(nextPage === 'home' ? '/' :
    '/' + nextPage + (category ? '?category=' + encodeURIComponent(category) : ''))
  const openProduct = product => go('/product/' + encodeURIComponent(product.id), { from: product._from })
  const goBack = () => route.from ? history.back() : navigateTo('collections')

  if (page === 'missing' || (page === 'product' && result?.status === 404)) return <NotFoundPage />
  if (page === 'product' && !selectedProduct) return (
    <main className="p-10" aria-live="polite">
      {result?.status ? <>Couldn’t load this product. <button onClick={() => setRoute(currentRoute())}>Retry</button></> : 'Loading product…'}
    </main>
  )

  return (
    <div className="min-h-screen w-full overflow-x-hidden" style={{ borderRadius: 0 }}>
      {page === 'home' && (
        <>
          <HeroSection onNavigate={navigateTo} />
          <FeaturedCollections onNavigate={navigateTo} />
          <BestsellingBeds onNavigate={navigateTo} onViewProduct={(p) => openProduct({ ...p, _from: 'home' })} />
          <WhyChooseUs />
          <Testimonials />
          <FooterCTA onNavigate={navigateTo} />
        </>
      )}
      {page === 'about' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="about" />
          <div style={{ paddingTop: '84px' }}><AboutUs /></div>
          <FooterCTA onNavigate={navigateTo} />
        </>
      )}
      {page === 'mattresses' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="mattresses" />
          <div style={{ paddingTop: '84px' }}>
            <MattressPage onViewProduct={(p) => openProduct({ ...p, _from: 'mattresses' })} />
          </div>
          <FooterCTA onNavigate={navigateTo} />
        </>
      )}
      {page === 'collections' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="collections" />
          <div style={{ paddingTop: '84px' }}>
            <CollectionsPage category={route.category} onViewProduct={(p) => openProduct({ ...p, _from: 'collections' })} />
          </div>
          <FooterCTA onNavigate={navigateTo} />
        </>
      )}
      {page === 'product' && selectedProduct && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="product" />
          <div style={{ paddingTop: '84px' }}>
            <ProductDetail product={selectedProduct} onBack={goBack} onNavigate={navigateTo} />
          </div>
          <FooterCTA onNavigate={navigateTo} />
        </>
      )}
      {page === 'contact' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="contact" />
          <div style={{ paddingTop: '84px' }}><ContactPage /></div>
          <FooterCTA onNavigate={navigateTo} />
        </>
      )}
      {page === 'privacy' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="privacy" />
          <div style={{ paddingTop: '84px' }}><PrivacyPolicyPage /></div>
          <FooterCTA onNavigate={navigateTo} />
        </>
      )}
      {page === 'returns' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="returns" />
          <div style={{ paddingTop: '84px' }}><ReturnPolicyPage /></div>
          <FooterCTA onNavigate={navigateTo} />
        </>
      )}
    </div>
  )
}

export default App
