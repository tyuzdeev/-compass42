import { useState } from 'react'
import { articlesData } from '../data/articles'
import { faqList } from '../data/faq'

const ArticlesPage = () => {
  const [activeArticle, setActiveArticle] = useState(null)

  if (activeArticle) {
    return (
      <section className="section">
        <div className="container article-reader">
          <button className="back-btn" onClick={() => setActiveArticle(null)}>
            ← Вернуться к статьям
          </button>
          <div className="quick-cat">{activeArticle.date}</div>
          <h1>{activeArticle.title}</h1>
          <div className="article-body">
            {activeArticle.text.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <h1>Полезные статьи и частые вопросы</h1>
          <p className="section-sub">
            Простым языком о межевании, оформлении домов и документах для Росреестра.
          </p>
        </div>

        <div className="articles-grid">
          {articlesData.map((art) => (
            <div key={art.id} className="article-card">
              <div>
                <div className="quick-cat">{art.date}</div>
                <h3>{art.title}</h3>
                <p>{art.short}</p>
              </div>
              <button className="link-more" onClick={() => setActiveArticle(art)}>
                Читать статью →
              </button>
            </div>
          ))}
        </div>

        <div className="faq-section">
          <h2>Частые вопросы</h2>
          <div className="faq-list">
            {faqList.map((item, index) => (
              <details key={index} className="faq-item">
                <summary>{item.question}</summary>
                <div className="faq-text">{item.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ArticlesPage
