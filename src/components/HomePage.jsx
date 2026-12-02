import { contactsData } from '../data/contacts'
import { servicesList } from '../data/services'
import ParcelPlan from './ParcelPlan'
import ServiceRow from './ServiceRow'

const metrics = [
  { value: 'с 2019', label: 'Работаем по участкам и ОКС' },
  { value: '3 региона', label: 'Кузбасс, НСО и Алтай' },
  { value: 'от 1 дня', label: 'Выезд на замерах своим авто' },
]

const steps = [
  {
    title: 'Заявка и разбор документов',
    text: 'Уточняем задачу, смотрим выписку или свидетельство и фиксируем ориентир по цене.',
  },
  {
    title: 'Полевой выезд и съёмка',
    text: 'Инженер выезжает на объект, снимает поворотные точки и размеры строений.',
  },
  {
    title: 'Пакет для Росреестра',
    text: 'Готовим межевой или технический план и подсказываем дальнейшие шаги по подаче.',
  },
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
            <span className="badge badge--dark">Кадастр и геодезия • Кузбасс</span>
            <h1 className="hero__title">Точные границы и документы без бюрократической суеты</h1>
            <p className="hero__lead">
              Межевание, технические планы, выдел долей и вынос точек в натуру. Замеры, расчёты и
              подготовка документов под требования Росреестра.
            </p>
            <div className="hero__actions">
              <button type="button" className="btn btn--light" onClick={() => onNavigate('request')}>
                Рассчитать стоимость
              </button>
              <button
                type="button"
                className="btn btn--ghost-light"
                onClick={() => onNavigate('services')}
              >
                Услуги и прайс
              </button>
            </div>
            <div className="hero__metrics">
              {metrics.map((m) => (
                <div key={m.value} className="hero__metric">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          <figure className="plan">
            <div className="plan__top">
              <span>Схема расположения ЗУ</span>
              <span className="plan__code">КН 42:25:0101001:45</span>
            </div>
            <ParcelPlan />
            <figcaption className="plan__caption">
              Пример схемы участка с поворотными точками, данные условные
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <div className="section__title-group">
              <span className="badge">Прайс и сроки</span>
              <h2>Услуги и цены</h2>
            </div>
            <button type="button" className="link-button" onClick={() => onNavigate('services')}>
              Все услуги и детали →
            </button>
          </div>
          <div className="service-grid">
            {servicesList.map((item) => (
              <ServiceRow key={item.id} item={item} onPick={onPickService} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section__head">
            <div className="section__title-group">
              <span className="badge">Процесс</span>
              <h2>Как идём от заявки до результата</h2>
            </div>
          </div>
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.title} className="steps__item">
                <span className="steps__num">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-band">
            <div className="contact-band__text">
              <span className="badge">Связь с инженерами</span>
              <h2>Уважаемые заявители</h2>
              <p>
                Принимаем заявки на межевание, техпланы и вынос границ через форму на сайте, по
                телефону, в WhatsApp или по электронной почте.
              </p>
              <p className="muted">
                Если линия занята дольше 15 секунд — оставайтесь на связи, вызов автоматически
                переведётся на свободного специалиста.
              </p>
            </div>

            <div className="contact-band__card">
              <a className="contact-band__phone" href={contactsData.phoneCityLink}>
                {contactsData.phoneCity}
              </a>
              <a className="contact-band__phone" href={contactsData.phoneMobLink}>
                {contactsData.phoneMob}
              </a>
              <p className="contact-band__meta">
                {contactsData.hoursWeek}
                <br />
                {contactsData.hoursSat}
              </p>
              <div className="contact-band__actions">
                <button
                  type="button"
                  className="btn btn--light"
                  onClick={() => onNavigate('request')}
                >
                  Подать заявку
                </button>
                <a
                  className="btn btn--ghost-light"
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage