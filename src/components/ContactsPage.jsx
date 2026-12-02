import { contactsData } from '../data/contacts'
import PageHeader from './PageHeader'

const ContactsPage = ({ onNavigate }) => (
  <section className="section">
    <div className="container">
      <PageHeader
        title="Контакты и схема проезда"
        lead="Ждём вас в офисе в Ленинске-Кузнецком или выедем на объект в удобный день."
      />

      <div className="contacts">
        <div className="contacts__info">
          <dl className="contact-list">
            <div>
              <dt>Адрес офиса</dt>
              <dd>{contactsData.address}</dd>
            </div>
            <div>
              <dt>Режим работы</dt>
              <dd>{contactsData.hoursWeek}<br />{contactsData.hoursSat}</dd>
            </div>
            <div>
              <dt>Телефоны</dt>
              <dd>
                <a href={contactsData.phoneCityLink}>{contactsData.phoneCity}</a><br />
                <a href={contactsData.phoneMobLink}>{contactsData.phoneMob}</a> (WhatsApp)
              </dd>
            </div>
            <div>
              <dt>Электронная почта</dt>
              <dd><a href={'mailto:' + contactsData.email}>{contactsData.email}</a></dd>
            </div>
            <div>
              <dt>Выезд</dt>
              <dd>{contactsData.regions}</dd>
            </div>
          </dl>
          <button type="button" className="btn btn--primary" onClick={() => onNavigate('request')}>
            Подать заявку онлайн
          </button>
        </div>

        <div className="contacts__map">
          <iframe
            title="Офис ООО Компас на карте"
            src={contactsData.mapLink}
            width="100%"
            height="100%"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
)

export default ContactsPage
