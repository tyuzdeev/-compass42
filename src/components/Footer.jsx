import { contactsData } from '../data/contacts'

const Footer = ({ onNavigate }) => (
  <footer className="site-footer">
    <div className="container">
      <div className="site-footer__grid">
        <div>
          <h2 className="site-footer__title">{contactsData.subtitle} {contactsData.company}</h2>
          <p>Официальный сайт: {contactsData.site}</p>
          <p>Выезд: {contactsData.regions}</p>
        </div>

        <div>
          <h2 className="site-footer__title">Разделы</h2>
          <ul className="site-footer__links">
            <li><button type="button" onClick={() => onNavigate('services')}>Услуги и цены</button></li>
            <li><button type="button" onClick={() => onNavigate('articles')}>Статьи</button></li>
            <li><button type="button" onClick={() => onNavigate('about')}>О компании</button></li>
            <li><button type="button" onClick={() => onNavigate('privacy')}>Политика конфиденциальности</button></li>
          </ul>
        </div>

        <div>
          <h2 className="site-footer__title">Контакты</h2>
          <p>{contactsData.address}</p>
          <p>{contactsData.hoursWeek}<br />{contactsData.hoursSat}</p>
          <p>
            <a href={contactsData.phoneCityLink}>{contactsData.phoneCity}</a>,{' '}
            <a href={contactsData.phoneMobLink}>{contactsData.phoneMob}</a>
          </p>
          <p><a href={'mailto:' + contactsData.email}>{contactsData.email}</a></p>
        </div>
      </div>

      <p className="site-footer__bottom">Кадастровый центр {contactsData.company}, 2019–2026</p>
    </div>
  </footer>
)

export default Footer
