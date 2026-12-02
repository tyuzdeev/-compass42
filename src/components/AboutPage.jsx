import { contactsData } from '../data/contacts'
import PageHeader from './PageHeader'

const advantages = [
  {
    title: 'Квалифицированные инженеры',
    text: 'Выполняем кадастровые и геодезические работы в строгом соответствии с требованиями Росреестра и действующего законодательства.',
  },
  {
    title: 'Собственный транспорт и оборудование',
    text: 'Выезжаем на замеры в удобное для заказчика время по территории: ' + contactsData.regions + '.',
  },
  {
    title: 'Понятный результат',
    text: 'Берём на себя замеры, расчёты и подготовку полного пакета документов — вам остаётся только подать их в МФЦ или Росреестр.',
  },
]

const AboutPage = ({ onNavigate }) => (
  <section className="section">
    <div className="container">
      <PageHeader
        title="О компании"
        lead="Кадастровый центр ООО «Компас» работает с 2019 года и сопровождает собственников земли и недвижимости на всех этапах оформления."
      />

      <div className="advantages">
        {advantages.map((item) => (
          <div key={item.title} className="advantages__item">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <button type="button" className="btn btn--primary" onClick={() => onNavigate('request')}>
        Подать заявку на консультацию
      </button>
    </div>
  </section>
)

export default AboutPage
