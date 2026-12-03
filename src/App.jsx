import { useEffect, useState } from 'react'
import { servicesList } from './data/services'
import Header from './components/Header'
import HomePage from './components/HomePage'
import ServicesPage from './components/ServicesPage'
import CalculatorPage from './components/CalculatorPage'
import ArticlesPage from './components/ArticlesPage'
import ContactsPage from './components/ContactsPage'
import Footer from './components/Footer'

const validPages = ['home', 'services', 'calculator', 'articles', 'contacts']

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

  const openPage = (nextPage) => {
    setPage(nextPage)
    window.location.hash = nextPage === 'home' ? '' : nextPage
    window.scrollTo(0, 0)
  }

  const pickServiceAndCalc = (serviceId) => {
    setSelectedService(serviceId)
    openPage('calculator')
  }

  return (
    <div className="app-layout">
      <Header currentPage={page} onNavigate={openPage} />

      <main className="main-content">
        {page === 'home' && (
          <HomePage
            onNavigate={openPage}
            onPickService={pickServiceAndCalc}
          />
        )}
        {page === 'services' && (
          <ServicesPage onPickService={pickServiceAndCalc} />
        )}
        {page === 'calculator' && (
          <CalculatorPage
            selectedService={selectedService}
            setSelectedService={setSelectedService}
          />
        )}
        {page === 'articles' && <ArticlesPage />}
        {page === 'contacts' && <ContactsPage />}
      </main>

      <Footer onNavigate={openPage} />
    </div>
  )
}

export default App
