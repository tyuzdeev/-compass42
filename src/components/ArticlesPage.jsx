import { useState } from 'react'
import { articlesData } from '../data/articles'
import { faqList } from '../data/faq'
import { contactsData } from '../data/contacts'
import PageHeader from './PageHeader'

const ArticlesPage = ({ onNavigate }) => {
  const [activeArticle, setActiveArticle] = useState(null)

  const openArticle = (article) => {
    setActiveArticle(article)
    window.scrollTo(0, 0)
  }

  if (activeArticle) {
    return (
      <section className="section">
        <div className="container container--narrow">
          <button type="button" className="link-button" onClick={() => setActiveArticle(null)}>
            ← Все статьи
          </button>

          <article className="article">
            <div className="meta">{activeArticle.category}, чтение {activeArticle.readTime}</div>
            <h1 className="article__title">{activeArticle.title}</h1>
            <div className="article__body">
              {activeArticle.text.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>

          <div className="article-cta">
            <div>
              <h2>Нужна консультация?</h2>
              <p>Расскажите о задаче — подскажем порядок действий и стоимость.</p>
            </div>
            <div className="article-cta__actions">
              <a className="article-cta__phone" href={contactsData.phoneMobLink}>{contactsData.phoneMob}</a>
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('request')}>
                Подать заявку
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <PageHeader
          title="Статьи и частые вопросы"
          lead="Полезные материалы для собственников земельных участков и жилых домов."
        />

        <ul className="article-list">
          {articlesData.map((article) => (
            <li key={article.id} className="article-list__item">
              <div className="meta">{article.category}, чтение {article.readTime}</div>
              <h3>
                <button type="button" className="article-list__link" onClick={() => openArticle(article)}>
                  {article.title}
                </button>
              </h3>
              <p>{article.short}</p>
            </li>
          ))}
        </ul>

        <div className="faq">
          <h2>Частые вопросы</h2>
          <div className="faq__list">
            {faqList.map((item) => (
              <details key={item.question} className="faq__item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ArticlesPage
