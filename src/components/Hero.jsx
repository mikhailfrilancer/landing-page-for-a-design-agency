import './Hero.css';

export default function Hero() {
  
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <h1 className="hero__title">Вам нужен фирменный <br />стиль или ребрендинг?</h1>
      <p className="hero__subtitle">Разработаем в срок от 10-ти дней</p>
      <div className="hero__buttons">
        <button 
          className="btn btn--outline" 
          onClick={() => scrollToSection('portfolio-section')}
        >
          Портфолио
        </button>
        <button 
          className="btn btn--primary" 
          onClick={() => scrollToSection('contact-form')}
        >
          Оставить заявку
        </button>
      </div>
    </section>
  );
}
