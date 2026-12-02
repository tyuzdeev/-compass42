// Строка прайса. compact — короткий вариант для главной (без описания и состава работ).
const ServiceRow = ({ item, onPick, compact = false }) => (
  <article className="service-row">
    <div className="service-row__main">
      <h3 className="service-row__title">{item.title}</h3>
      {!compact && <p className="service-row__desc">{item.desc}</p>}
      {!compact && (
        <ul className="check-list">
          {item.includes.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )}
    </div>

    <div className="service-row__price">
      <strong>{item.priceText}</strong>
      <span>Срок: {item.time}</span>
    </div>

    <button type="button" className="btn btn--outline btn--small" onClick={() => onPick(item.id)}>
      Заказать
    </button>
  </article>
)

export default ServiceRow
