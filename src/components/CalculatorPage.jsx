import { useState } from 'react'
import { contactsData } from '../data/contacts'
import { servicesList, regionsList } from '../data/services'

const CalculatorPage = ({ selectedService, setSelectedService }) => {
  const [regionId, setRegionId] = useState(regionsList[0].id)
  const [phone, setPhone] = useState('')
  const [isSent, setIsSent] = useState(false)

  const currentService = servicesList.find((s) => s.id === selectedService) || servicesList[0]
  const currentRegion = regionsList.find((r) => r.id === regionId) || regionsList[0]
  const total = currentService.price + currentRegion.extra

  const handleSubmit = (e) => {
    e.preventDefault()

    const text =
      'Здравствуйте! Заявка с сайта compass42.ru:\n' +
      'Услуга: ' + currentService.title + '\n' +
      'Район: ' + currentRegion.name + '\n' +
      'Ориентир: от ' + total.toLocaleString('ru-RU') + ' ₽\n' +
      'Телефон: ' + phone

    const url = 'https://wa.me/' + contactsData.whatsapp + '?text=' + encodeURIComponent(text)
    window.open(url, '_blank')
    setIsSent(true)
  }

  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <h1>Расчёт стоимости работ</h1>
          <p className="section-sub">
            Выберите услугу и район выезда, чтобы узнать ориентировочную стоимость и отправить заявку.
          </p>
        </div>

        <div className="calc-card">
          <form onSubmit={handleSubmit} className="calc-form">
            <div className="field">
              <label htmlFor="service">1. Вид работ</label>
              <select
                id="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
              >
                {servicesList.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="region">2. Расположение объекта</label>
              <select
                id="region"
                value={regionId}
                onChange={(e) => setRegionId(e.target.value)}
              >
                {regionsList.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="phone">3. Телефон для связи</label>
              <input
                id="phone"
                type="tel"
                placeholder="+7 (999) 123-45-67"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-wide">
              Отправить заявку в WhatsApp
            </button>

            {isSent && (
              <p className="sent-msg">
                Заявка сформирована в WhatsApp. Если удобнее по телефону — звоните{' '}
                <a href={contactsData.phoneMobLink}>{contactsData.phoneMob}</a>.
              </p>
            )}
          </form>

          <div className="calc-summary">
            <div className="summary-label">Предварительный расчёт</div>
            <div className="summary-price">от {total.toLocaleString('ru-RU')} ₽</div>
            <div className="summary-rows">
              <div><span>Услуга:</span> <b>{currentService.title}</b></div>
              <div><span>Район:</span> <b>{currentRegion.name}</b></div>
              <div><span>Срок:</span> <b>{currentService.time}</b></div>
            </div>
            <p className="summary-note">
              Точную сумму назовёт кадастровый инженер после уточнения адреса и площади объекта.
              Консультация бесплатная.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CalculatorPage
