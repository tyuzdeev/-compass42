import { contactsData } from '../data/contacts'
import { servicesList } from '../data/services'
import Badge from './Badge'
import Contours from './Contours'
import ParcelPlan from './ParcelPlan'
import ServiceTile from './ServiceTile'

const heroChips = ['С 2019 года', 'Выезд на своём транспорте', 'Кузбасс, Новосибирская область, Алтай']

// Раскладка плиток по порядку услуг: цвет и ширина.
const tileLayout = [
  { variant: 'blue', wide: true },
  { variant: 'white' },
  { variant: 'orange' },
  { variant: 'ink', wide: true },
  { variant: 'white' },
  { variant: 'sky', wide: true },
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
    <div className="container home">
      <section className="hero">
        <Contours className="hero__contours" cx={760} cy={330} />

        <div className="hero__grid">
          <div className="hero__text">
            <h1 className="hero__title">Точные границы вашего участка</h1>
            <p className="hero__lead">
              Кадастровый центр «Компас»: межевание, технические планы, выдел долей и вынос границ.
              Берём на себя замеры и все документы для Росреестра.
            </p>
            <div className="hero__actions">
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('request')}>
                Рассчитать стоимость
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => onNavigate('services')}>
                Услуги и цены
              </button>
            </div>
            <ul className="chips hero__chips">
              {heroChips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
            <p className="hero__geo">Ленинск-Кузнецкий · 54.66° с. ш. 86.17° в. д.</p>
          </div>

          <div className="hero__visual">
            <figure className="plan">
              <ParcelPlan />
              <figcaption className="plan__caption">Пример схемы участка, данные условные</figcaption>
            </figure>
            <Badge />
          </div>
        </div>
      </section>

      <section className="home__services">
        <div className="section__head">
          <h2>Услуги и цены</h2>
          <button type="button" className="btn btn--outline btn--small" onClick={() => onNavigate('services')}>
            Все услуги подробно
          </button>
        </div>
        <div className="tiles">
          {servicesList.map((item, index) => (
            <ServiceTile
              key={item.id}
              item={item}
              onPick={onPickService}
              variant={tileLayout[index].variant}
              wide={tileLayout[index].wide}
            />
          ))}
        </div>
      </section>

      <section className="steps-panel">
        <div className="section__head">
          <h2>Как проходит работа</h2>
        </div>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title} className="steps__item">
              <span className="steps__num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="contact-band">
        <Contours className="contact-band__contours" cx={880} cy={380} rings={18} />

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
      </section>
    </div>
  )
}

export default HomePage
