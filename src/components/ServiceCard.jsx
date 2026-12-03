// Подробная карточка услуги для страницы «Услуги и цены».
const ServiceCard = ({ item, onPick }) => (
  <article className="card">
    <div className="card__top">
      <span className="pill">{item.category}</span>
      <span className="card__time">Срок: {item.time}</span>
    </div>

    <h3 className="card__title">{item.title}</h3>
    <p className="card__desc">{item.desc}</p>

    <ul className="dot-list">
      {item.includes.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>

    <div className="card__foot">
      <strong className="card__price">{item.priceText}</strong>
      <button type="button" className="btn btn--ink btn--small" onClick={() => onPick(item.id)}>
        Заказать
      </button>
    </div>
  </article>
)

export default ServiceCard
