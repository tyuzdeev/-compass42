import { useState } from 'react'
import { servicesList } from '../data/services'

const categories = ['Все', 'Земля', 'Недвижимость', 'Геодезия']

const ServicesPage = ({ onPickService }) => {
  const [activeCat, setActiveCat] = useState('Все')

  const filtered =
    activeCat === 'Все'
      ? servicesList
      : servicesList.filter((item) => item.category === activeCat)

  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <h1>Услуги и ориентировочные цены</h1>
          <p className="section-sub">
            Точная стоимость зависит от площади объекта и комплектности документов.
          </p>
        </div>

        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={activeCat === cat ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="services-list">
          {filtered.map((item) => (
            <div key={item.id} className="service-row">
              <div className="service-row-info">
                <span className="quick-cat">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <div className="service-row-meta">
                <div className="service-price">{item.priceText}</div>
                <div className="service-time">Срок: {item.time}</div>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => onPickService(item.id)}
                >
                  Рассчитать
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesPage
