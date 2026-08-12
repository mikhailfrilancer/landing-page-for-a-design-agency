import './Header.css';
import logoIcon from '../assets/icons/logo.svg';
import instaIcon from '../assets/icons/instagram.png'; // 👈 проверь точное имя файла
import fbIcon from '../assets/icons/facebook.png';    // 👈 проверь точное имя файла

export default function Header() {
  return (
    <header className="header">
      <div className="header__left">
        <div className="logo-icon">
          <img src={logoIcon} alt="Логотип" />
        </div>
        <span className="brand-name">Разрабатываем фирменные <br />стили с 2009 года</span>
      </div>

      <div className="header__right">
        <a href="tel:+74951563911" className="phone-link">
          8 (495) 156-39-11
        </a>
        
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
          <img src={instaIcon} alt="Instagram" />
        </a>
        
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
          <img src={fbIcon} alt="Facebook" />
        </a>
      </div>
    </header>
  );
}