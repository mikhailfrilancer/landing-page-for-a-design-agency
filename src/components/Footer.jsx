import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const smiArticles = [
    {
      title: "История агентства FREE.creative",
      source: "vc.ru",
      link: "#"
    },
    {
      title: "Традиции и современность: брендинг ресторана-пекарни «Ешь Хлеб»",
      source: "vc.ru",
      link: "#"
    },
    {
      title: "Четыре боли крупных клиентов и целительная сила аккаунтинга",
      source: "vc.ru",
      link: "#"
    },
    {
      title: "Как выводить на рынок бренды будущего: кейс инновационной клиники витаминных коктейлей",
      source: "sostav.ru",
      link: "#"
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        {/* Верхняя часть: Форма и Контакты */}
        <div className="footer__top">
          <div className="footer__form-side">
            <h2>Связаться с нами</h2>
            <form className="footer__form">
              <input type="text" placeholder="Ваше Имя" />
              <input type="tel" placeholder="+7 (999) 999-99-99" />
              <div className="footer__checkbox">
                <input type="checkbox" id="policy-footer" />
                <label htmlFor="policy-footer">
                  Я принимаю <Link to="/policy">условия передачи персональных данных</Link>
                </label>
              </div>
              <button type="submit" className="footer__submit">Оставить заявку</button>
            </form>
          </div>

          <div className="footer__contacts">
            <h2>Контакты</h2>
            <div className="contact-item">
              <a href="tel:84951563911">8 (495) 156-39-11</a>
            </div>
            <div className="contact-item">
              <a href="mailto:brand@free-creative.com">brand@free-creative.com</a>
            </div>
            <div className="contact-item">
              <p>Москва, Садовническая улица 69</p>
            </div>
          </div>
        </div>

        {/* Средняя часть: Мы в СМИ */}
        <div className="footer__smi">
          <h2>Мы в СМИ</h2>
          <div className="smi-grid">
            {smiArticles.map((article, index) => (
              <a key={index} href={article.link} className="smi-card">
                <p className="smi-title">{article.title}</p>
                <span className="smi-source">{article.source}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Нижняя часть: Копирайт */}
        <div className="footer__bottom">
          <p>@ FREE.creative 2008—2020</p>
        </div>
      </div>
    </footer>
  );
}
