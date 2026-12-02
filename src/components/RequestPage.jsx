import { useState } from 'react'
import { contactsData } from '../data/contacts'
import { servicesList, regionsList } from '../data/services'
import PageHeader from './PageHeader'

const RequestPage = ({ selectedService, setSelectedService, onNavigate }) => {
  const [regionId, setRegionId] = useState(regionsList[0].id)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [agreed, setAgreed] = useState(true)
  const [isSent, setIsSent] = useState(false)

  const currentService = servicesList.find((s) => s.id === selectedService) || servicesList[0]
  const currentRegion = regionsList.find((r) => r.id === regionId) || regionsList[0]
  const total = currentService.price + currentRegion.extra

  const handleSubmit = (e) => {
    e.preventDefault()

    const lines = [
      'Здравствуйте! Заявка с сайта compass42.ru:',
      'Услуга: ' + currentService.title,
      'Район: ' + currentRegion.name,
      'Ориентир: от ' + total.toLocaleString('ru-RU') + ' ₽',
      'Имя: ' + name,
      'Телефон: ' + phone,
    ]
    if (comment.trim()) {
      lines.push('Комментарий: ' + comment.trim())
    }

    const url = 'https://wa.me/' + contactsData.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'))
    window.open(url, '_blank')
    setIsSent(true)
  }

  return (
    <section className="section section--paper">
      <div className="container">
        <PageHeader
          title="Подать заявку и рассчитать стоимость"
          lead="Выберите услугу и оставьте контакты — заявка сразу откроется в WhatsApp."
        />

        <div className="request">
          <form className="request__form" onSubmit={handleSubmit}>
            <fieldset className="form-group">
              <legend>Что нужно сделать</legend>

              <div className="field">
                <label htmlFor="service">Вид работ</label>
                <select id="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
                  {servicesList.map((item) => (
                    <option key={item.id} value={item.id}>{item.title}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="region">Расположение объекта</label>
                <select id="region" value={regionId} onChange={(e) => setRegionId(e.target.value)}>
                  {regionsList.map((item) => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="comment">Адрес участка или комментарий (необязательно)</label>
                <textarea
                  id="comment"
                  rows="3"
                  placeholder="Например: кадастровый номер или населённый пункт"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
            </fieldset>

            <fieldset className="form-group">
              <legend>Как с вами связаться</legend>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">Ваше имя</label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Иван Иванович"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="phone">Телефон</label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+7 (999) 123-45-67"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <label className="checkbox">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} required />
                <span>
                  Согласен с{' '}
                  <button type="button" className="link-button link-button--small" onClick={() => onNavigate('privacy')}>
                    Политикой конфиденциальности
                  </button>
                </span>
              </label>

              <button type="submit" className="btn btn--primary btn--block">
                Отправить заявку в WhatsApp
              </button>

              {isSent && (
                <p className="request__sent" role="status">
                  Заявка сформирована в WhatsApp. Также можно позвонить по номеру{' '}
                  <a href={contactsData.phoneMobLink}>{contactsData.phoneMob}</a>.
                </p>
              )}
            </fieldset>
          </form>

          <aside className="summary">
            <div className="summary__label">Предварительный расчёт</div>
            <div className="summary__price">от {total.toLocaleString('ru-RU')} ₽</div>
            <dl className="summary__rows">
              <div>
                <dt>Услуга</dt>
                <dd>{currentService.title}</dd>
              </div>
              <div>
                <dt>Район</dt>
                <dd>{currentRegion.name}</dd>
              </div>
              <div>
                <dt>Срок</dt>
                <dd>{currentService.time}</dd>
              </div>
            </dl>
            <p className="summary__note">
              Итоговая стоимость зависит от площади и наличия документов. Кадастровый инженер
              перезвонит и бесплатно проконсультирует.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default RequestPage
