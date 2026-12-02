import { servicesList, regionsList } from '../data/services'
import PageHeader from './PageHeader'
import ServiceRow from './ServiceRow'

const categories = ['Земля', 'Недвижимость', 'Геодезия']

const ServicesPage = ({ onPickService }) => (
  <section className="section">
    <div className="container">
      <PageHeader
        title="Услуги и цены"
        lead="Цены ориентировочные: точная стоимость зависит от адреса, площади и комплектности документов."
      />

      {categories.map((category) => (
        <div key={category} className="service-group">
          <h2 className="service-group__title">{category}</h2>
          <div className="service-list">
            {servicesList
              .filter((item) => item.category === category)
              .map((item) => (
                <ServiceRow key={item.id} item={item} onPick={onPickService} />
              ))}
          </div>
        </div>
      ))}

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

export default ServicesPage
