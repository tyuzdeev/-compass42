import { useState } from 'react'
import { contactsData } from '../data/contacts'

const menuItems = [
  { id: 'home', label: 'Главная' },
  { id: 'services', label: 'Услуги и цены' },
  { id: 'calculator', label: 'Калькулятор' },
  { id: 'articles', label: 'Статьи и вопросы' },
  { id: 'contacts', label: 'Контакты' },
]

const Header = ({ currentPage, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (id) => {
    onNavigate(id)
    setMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <button className="logo-btn" onClick={() => handleNav('home')}>
          <img src="./logo.png" alt="Кадастровый центр Компас" className="logo-img" />
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={currentPage === item.id ? 'nav-link active' : 'nav-link'}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-right">
          <a href={contactsData.phoneCityLink} className="header-phone">
            {contactsData.phoneCity}
          </a>
          <button className="burger-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'Закрыть' : 'Меню'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
