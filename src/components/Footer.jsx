import { contactsData } from '../data/contacts'

const Footer = ({ onNavigate }) => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-copy">
          © {contactsData.company}, 2019–2026 • {contactsData.subtitle}
        </div>
        <div className="footer-links">
          <button onClick={() => onNavigate('services')}>Услуги</button>
          <button onClick={() => onNavigate('calculator')}>Калькулятор</button>
          <button onClick={() => onNavigate('articles')}>Статьи</button>
          <button onClick={() => onNavigate('contacts')}>Контакты</button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
