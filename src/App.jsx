import { useEffect, useState } from 'react'
import { servicesList } from './data/services'
import Header from './components/Header'
import HomePage from './components/HomePage'
import AboutPage from './components/AboutPage'
import ServicesPage from './components/ServicesPage'
import ArticlesPage from './components/ArticlesPage'
import ContactsPage from './components/ContactsPage'
import RequestPage from './components/RequestPage'
import PrivacyPage from './components/PrivacyPage'
import Footer from './components/Footer'

const COMPANY = 'Кадастровый центр «Компас»'

const pageTitles = {
  home: COMPANY + ' — Ленинск-Кузнецкий',
  about: 'О компании — ' + COMPANY,
  services: 'Услуги и цены — ' + COMPANY,
  articles: 'Статьи и вопросы — ' + COMPANY,
  contacts: 'Контакты — ' + COMPANY,
  request: 'Подать заявку — ' + COMPANY,
  privacy: 'Политика конфиденциальности — ' + COMPANY,
}

const validPages = Object.keys(pageTitles)

function getPageFromHash() {
  const hash = window.location.hash.replace('#', '')
  return validPages.includes(hash) ? hash : 'home'
}

function App() {
  const [page, setPage] = useState(getPageFromHash)
  const [selectedService, setSelectedService] = useState(servicesList[0].id)

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title = pageTitles[page]
  }, [page])

  const openPage = (nextPage) => {
    setPage(nextPage)
    window.location.hash = nextPage === 'home' ? '' : nextPage
    window.scrollTo(0, 0)
  }

  const pickServiceAndRequest = (serviceId) => {
    setSelectedService(serviceId)
    openPage('request')
  }

  return (
    <div className="app">
      <Header currentPage={page} onNavigate={openPage} />

      <main className="app__main">
        {page === 'home' && <HomePage onNavigate={openPage} onPickService={pickServiceAndRequest} />}
        {page === 'about' && <AboutPage onNavigate={openPage} />}
        {page === 'services' && <ServicesPage onPickService={pickServiceAndRequest} />}
        {page === 'articles' && <ArticlesPage onNavigate={openPage} />}
        {page === 'contacts' && <ContactsPage onNavigate={openPage} />}
        {page === 'request' && (
          <RequestPage
            selectedService={selectedService}
            setSelectedService={setSelectedService}
            onNavigate={openPage}
          />
        )}
        {page === 'privacy' && <PrivacyPage onNavigate={openPage} />}
      </main>

      <Footer onNavigate={openPage} />
    </div>
  )
}

export default App
