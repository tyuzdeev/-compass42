import { contactsData } from '../data/contacts'
import { servicesList } from '../data/services'

const HomePage = ({ onNavigate, onPickService }) => {
  const waLink =
    'https://wa.me/' +
    contactsData.whatsapp +
    '?text=' +
    encodeURIComponent('Здравствуйте! Подскажите, пожалуйста, по кадастровым услугам.')

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-kicker">Кадастровые инженеры • С 2019 года</div>
            <h1>Межевание, технические планы и геодезия под ключ</h1>
            <p className="hero-lead">
              Оформляем земельные участки, жилые дома и доли для Росреестра. Выезжаем на собственном
              транспорте по Кемеровской, Новосибирской областям и Алтаю.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => onNavigate('calculator')}>
                Рассчитать стоимость
              </button>
              <a href={waLink} target="_blank" rel="noreferrer" className="btn btn-outline">
                Написать в WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-facts">
            <div className="fact-item">
              <div className="fact-num">6+ лет</div>
              <div className="fact-text">Практики в кадастре и геодезии</div>
            </div>
            <div className="fact-item">
              <div className="fact-num">3 региона</div>
              <div className="fact-text">Кузбасс, Новосибирская область и Алтай</div>
            </div>
            <div className="fact-item">
              <div className="fact-num">Под ключ</div>
              <div className="fact-text">От выезда с GPS до готовых документов</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Основные направления</h2>
              <p className="section-sub">Выберите нужную услугу, чтобы сразу перейти к расчёту</p>
            </div>
            <button className="link-more" onClick={() => onNavigate('services')}>
              Все услуги и цены →
            </button>
          </div>

          <div className="quick-grid">
            {servicesList.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="quick-card"
                onClick={() => onPickService(item.id)}
              >
                <span className="quick-cat">{item.category}</span>
                <h3>{item.title}</h3>
                <div className="quick-bottom">
                  <span className="quick-price">{item.priceText}</span>
                  <span className="quick-arrow">Рассчитать →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <h2 className="steps-title">Как проходит работа</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3>Консультация</h3>
              <p>Уточняем адрес объекта, проверяем имеющиеся документы и называем точную цену.</p>
            </div>
            <div className="step-card">
              <div className="step-num">02</div>
              <h3>Выезд инженера</h3>
              <p>Приезжаем на участок в удобный день на своём транспорте и проводим замеры.</p>
            </div>
            <div className="step-card">
              <div className="step-num">03</div>
              <h3>Готовые документы</h3>
              <p>Подготавливаем межевой или технический план для подачи в МФЦ и Росреестр.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
