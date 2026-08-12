import { Link } from 'react-router-dom';
import './ContactForm.css';

export default function ContactForm() {
  return (
    <section className="contact-section" id="contact-form">
      <div className="container">
        <h2 className="section-title">Оставьте заявку на разработку вашего продукта</h2>
        <p className="section-subtitle">Наши эксперты свяжутся с вами в ближайшее время</p>
        
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-row">
            <input 
              type="text" 
              placeholder="Ваше Имя" 
              className="form-input" 
              required 
            />
            <input 
              type="tel" 
              placeholder="+7 (999) 999-99-99" 
              className="form-input" 
              required 
            />
            <button type="submit" className="btn btn--submit">
              Оставить заявку
            </button>
          </div>
          
          <div className="form-agreement">
            <label className="checkbox-label">
              <input type="checkbox" required className="custom-checkbox" />
              <span className="checkbox-text">
                Я принимаю <Link to="/policy">условия передачи персональных данных</Link>
              </span>
            </label>
          </div>
        </form>
      </div>
    </section>
  );
}