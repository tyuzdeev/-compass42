import { useState } from 'react'
import { servicesList, regionsList } from '../data/services'
import PageHeader from './PageHeader'
import ServiceCard from './ServiceCard'

const categories = ['Все', 'Земля', 'Недвижимость', 'Геодезия']

const ServicesPage = ({ onPickService }) => {
  const [activeCategory, setActiveCategory] = useState('Все')

  const visible =
    activeCategory === 'Все'
      ? servicesList
      : servicesList.filter((item) => item.category === activeCategory)

  return (
    <section className="section">
      <div className="container">
        <PageHeader
          title="Услуги и цены"
          lead="Цены ориентировочные: точная стоимость зависит от адреса, площади и комплектности документов."
        />

        <div className="filter" role="group" aria-label="Категории услуг">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={activeCategory === category ? 'filter__btn filter__btn--active' : 'filter__btn'}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="card-grid">
          {visible.map((item) => (
            <ServiceCard key={item.id} item={item} onPick={onPickService} />
          ))}
        </div>

        <aside className="price-note">
          <div>
            <h2>Что влияет на стоимость</h2>
            <p>
              Площадь и сложность участка, наличие документов и расстояние до объекта. Выезд за
              пределы Ленинска-Кузнецкого учитывается отдельно.
            </p>
          </div>
          <table className="region-table">
            <caption>Доплата за выезд</caption>
            <tbody>
              {regionsList.map((region) => (
                <tr key={region.id}>
                  <th scope="row">{region.name}</th>
                  <td>{region.extraText}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </aside>
      </div>
    </section>
  )
}

export default ServicesPage
