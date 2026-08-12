import './Pricing.css';
import pricingImg from '../assets/images/pricing.png'; 

export default function Pricing() {
  return (
    <section className="pricing">
      <div className="container">
        <h2 className="pricing__title">Сколько стоит фирменный стиль?</h2>
        
        <div className="pricing__content">
          <div className="pricing__left">
            <p>
              Каждая задача по разработке фирменного стиля уникальна для нас — это новый вызов и новые эмоции. 
              Мы принципиально не предлагаем вам стандартизированные пакеты “эконом”, “стандарт”, или “премиум”, 
              мы не штампуем, мы — создаем.
            </p>
            <p>
              Стоимость разработки фирменного стиля в нашем агентстве начинается от 120 000 руб., 
              финальную планку без брифинга определить невозможно — давайте созвонимся и обсудим ваш проект!
            </p>
            <div className="pricing__banner">
              <p>
                Каждый клиент нашего агентства получает приятный бонус на финише проекта, о котором мы расскажем ниже ▼
              </p>
            </div>
          </div>

          <div className="pricing__right">
            <img src={pricingImg} alt="Примеры фирменного стиля aq.lifecare" />
          </div>
        </div>
      </div>
    </section>
  );
}