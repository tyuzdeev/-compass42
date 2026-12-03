import { contactsData } from '../data/contacts'

const ContactsPage = () => {
  const waLink =
    'https://wa.me/' +
    contactsData.whatsapp +
    '?text=' +
    encodeURIComponent('Здравствуйте! Подскажите по кадастровым услугам.')

  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <h1>Контакты и схема проезда</h1>
          <p className="section-sub">
            Принимаем заявки в офисе, по телефону и в WhatsApp.
          </p>
        </div>

        <div className="contacts-grid">
          <div className="contacts-card">
            <div className="contact-row">
              <div className="contact-label">Офис</div>
              <div className="contact-val">{contactsData.address}</div>
            </div>
            <div className="contact-row">
              <div className="contact-label">График работы</div>
              <div className="contact-val">{contactsData.hours}</div>
            </div>
            <div className="contact-row">
              <div className="contact-label">Телефоны</div>
              <div className="contact-val">
                <a href={contactsData.phoneCityLink}>{contactsData.phoneCity}</a>
                <br />
                <a href={contactsData.phoneMobLink}>{contactsData.phoneMob}</a>
              </div>
            </div>
            <div className="contact-row">
              <div className="contact-label">Электронная почта</div>
              <div className="contact-val">
                <a href={'mailto:' + contactsData.email}>{contactsData.email}</a>
              </div>
            </div>
            <div className="contact-note">{contactsData.note}</div>
            <a href={waLink} target="_blank" rel="noreferrer" className="btn btn-primary btn-wide">
              Написать в WhatsApp
            </a>
          </div>

          <div className="contacts-map">
            <iframe
              title="Офис ООО Компас на карте"
              src={contactsData.mapLink}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '420px' }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactsPage
