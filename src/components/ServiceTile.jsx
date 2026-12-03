// Плитка услуги для главной. variant задаёт цвет, wide — растягивает на две колонки.
const ServiceTile = ({ item, onPick, variant = 'white', wide = false }) => {
  const classes = ['tile', 'tile--' + variant]
  if (wide) classes.push('tile--wide')

  return (
    <article className={classes.join(' ')}>
      <span className="tile__tag">{item.category}</span>
      <h3 className="tile__title">{item.title}</h3>
      <div className="tile__foot">
        <div className="tile__price">
          <strong>{item.priceText}</strong>
          <span>Срок: {item.time}</span>
        </div>
        <button type="button" className="btn btn--small" onClick={() => onPick(item.id)}>
          Заказать
        </button>
      </div>
    </article>
  )
}

export default ServiceTile
