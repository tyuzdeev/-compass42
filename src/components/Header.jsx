import { useState } from 'react'
import { contactsData } from '../data/contacts'

const navItems = [
  { id: 'about', label: 'О компании' },
  { id: 'services', label: 'Услуги и цены' },
  { id: 'articles', label: 'Статьи' },
  { id: 'contacts', label: 'Контакты' },
]

const Header = ({ currentPage, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (id) => {
    onNavigate(id)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <button type="button" className="site-header__logo" onClick={() => go('home')} aria-label="На главную">
          <img src="./logo.png" alt="Кадастровый центр Компас" />
        </button>

        <nav id="main-nav" className={menuOpen ? 'nav nav--open' : 'nav'} aria-label="Основное меню">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              className={currentPage === item.id ? 'nav__link nav__link--active' : 'nav__link'}
              aria-current={currentPage === item.id ? 'page' : undefined}
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a className="nav__phone" href={contactsData.phoneMobLink}>{contactsData.phoneMob}</a>
          <button type="button" className="btn btn--primary btn--small nav__cta" onClick={() => go('request')}>
            Подать заявку
          </button>
        </nav>

        <a className="site-header__phone" href={contactsData.phoneMobLink}>
          <strong>{contactsData.phoneMob}</strong>
          <span>{contactsData.hoursWeek}</span>
        </a>

        <button
          type="button"
          className="site-header__burger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          {menuOpen ? 'Закрыть' : 'Меню'}
        </button>
      </div>
    </header>
  )
}

export default Header
