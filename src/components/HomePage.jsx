import { contactsData } from '../data/contacts'
import { servicesList } from '../data/services'
import ParcelPlan from './ParcelPlan'
import ServiceRow from './ServiceRow'

const heroFacts = [
  'Работаем с 2019 года',
  'Выезжаем на своём транспорте в удобное время',
  contactsData.regions,
]

const steps = [
  { title: 'Заявка и консультация', text: 'Уточняем задачу, проверяем имеющиеся документы и согласовываем стоимость.' },
  { title: 'Выезд на объект', text: 'Инженер приезжает на участок, выполняет геодезическую съёмку и необходимые замеры.' },
  { title: 'Передача документов', text: 'Передаём готовый межевой или технический план и объясняем дальнейшие шаги.' },
]

const HomePage = ({ onNavigate, onPickService }) => {
  const waLink =
    'https://wa.me/' +
    contactsData.whatsapp +
    '?text=' +
    encodeURIComponent('Здравствуйте! Хочу подать заявку на кадастровые работы.')

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__text">
            <h1 className="hero__title">Кадастровые и геодезические работы под ключ</h1>
            <p className="hero__lead">
              Межевание, технические планы, выдел долей и вынос границ. Берём на себя замеры,
              расчёты и полный пакет документов для Росреестра.
            </p>
            <div className="hero__actions">
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('request')}>
                Рассчитать стоимость
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('services')}>
                Услуги и цены
              </button>
            </div>
            <ul className="check-list hero__facts">
              {heroFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>

          <figure className="plan">
            <ParcelPlan />
            <figcaption className="plan__caption">Пример схемы расположения участка, данные условные</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Услуги и цены</h2>
            <button type="button" className="link-button" onClick={() => onNavigate('services')}>
              Подробнее об услугах
            </button>
          </div>
          <div className="service-list">
            {servicesList.map((item) => (
              <ServiceRow key={item.id} item={item} onPick={onPickService} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section__head">
            <h2>Как проходит работа</h2>
          </div>
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.title} className="steps__item">
                <span className="steps__num">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container contact-band">
          <div className="contact-band__text">
            <h2>Уважаемые заявители!</h2>
            <p>
              Кадастровый центр «Компас» принимает заявки на проведение межевания земельных участков
              и изготовление технических планов через сайт, по телефону, в WhatsApp или по почте.
            </p>
            <p className="muted">
              Если телефон не отвечает более 15 секунд — подождите, пожалуйста, звонок будет
              перенаправлен свободному специалисту.
            </p>
          </div>

          <div className="contact-band__card">
            <a className="contact-band__phone" href={contactsData.phoneCityLink}>{contactsData.phoneCity}</a>
            <a className="contact-band__phone" href={contactsData.phoneMobLink}>{contactsData.phoneMob}</a>
            <p className="contact-band__meta">{contactsData.hoursWeek}<br />{contactsData.hoursSat}</p>
            <div className="contact-band__actions">
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('request')}>
                Подать заявку
              </button>
              <a className="btn btn--outline" href={waLink} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
