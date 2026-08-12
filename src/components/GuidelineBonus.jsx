import './GuidelineBonus.css';
import guidelineImg from '../assets/images/gaidline.png'; // 👈 Не забудь закинуть картинку

export default function GuidelineBonus() {
  return (
    <section className="guideline-bonus">
      <div className="container">
        <h2 className="section-title">Гайдлайны в подарок</h2>
        
        <div className="guideline-content">
          {/* Левая колонка с изображением */}
          <div className="guideline-image">
            <img src={guidelineImg} alt="Разворот гайдлайна Dislife" />
          </div>
          
          {/* Правая колонка с текстом */}
          <div className="guideline-text">
            <div className="info-card blue-card">
              <h3>Что такое гайдлайн и зачем он нужен?</h3>
              <p>А теперь об обещанном бонусе: заказывая фирменный стиль в нашем агентстве вы получаете минимальный гайдлайн в подарок, это позволит вам уже быть на шаг впереди ваших конкурентов!</p>
            </div>
            
            <div className="info-description">
              <p><strong>Гайдлайн</strong> — это свод правил по воспроизведению фирменного стиля на носителях. Если коротко, то в гайдлайне описано, как должен выглядеть каждый элемент корпоративного стиля и какие правила его использования. Гайдлайн помогает вашему бизнесу экономить время и деньги, помогать масштабироваться, а также тиражировать ваш бизнес посредством франшизы.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}