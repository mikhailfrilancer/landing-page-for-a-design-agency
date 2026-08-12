import './Workflow.css';
import searchIcon from '../assets/icons/idia.png'; 
import designIcon from '../assets/icons/pages.png';
import bookIcon from '../assets/icons/book.png';

export default function Workflow() {
  return (
    <section className="workflow">
      <div className="container">
        <h2 className="section-title">Этапы создания <br /> фирменного стиля и гайдлайна</h2>

        <div className="workflow__grid">
          
          {/* Этап 1: Погружение */}
          <div className="workflow__row">
            <div className="workflow__main-step">
              <div className="workflow__icon">
                <img src={searchIcon} alt="Погружение" />
              </div>
              <h3>Погружение <br /> в креативный поиск</h3>
            </div>
            
            <div className="workflow__sub-steps">
              <div className="sub-step">
                <h4>Исследование среды</h4>
                <p>Изучаем нишу и конкурентное поле, находим подходящую идею будущей коммуникации</p>
              </div>
              <div className="sub-step">
                <h4>Поиск тональности</h4>
                <p>Решаем, какая тональность подходит именно вашему бренду. Дерзкий характер или спокойный, строгий или ультрамодный</p>
              </div>
              <div className="sub-step">
                <h4>Формирование мудбордов</h4>
                <p>Составляем подборку креативных проектов, которые соответствуют поставленной тональности стиля</p>
              </div>
            </div>
          </div>

          {/* Этап 2: Разработка */}
          <div className="workflow__row">
            <div className="workflow__main-step">
              <div className="workflow__icon">
                <img src={designIcon} alt="Разработка" />
              </div>
              <h3>Разработка визуальной и вербальной айдентики</h3>
            </div>
            
            <div className="workflow__sub-steps">
              <div className="sub-step">
                <h4>Название и слоганы</h4>
                <p>Придумываем название для вашего бренда и запоминающиеся слоганы</p>
              </div>
              <div className="sub-step">
                <h4>Разработка логотипа, цвет</h4>
                <p>Создаем логотип — основной графический символ, важнейший элемент коммуникации, подбираем цветовую палитру</p>
              </div>
              <div className="sub-step">
                <h4>Основные носители фирменного стиля</h4>
                <p>Создаем дополнительные элементы дизайна: иллюстрации, фото, типографика. Прорабатываем дизайн на всех носителях.</p>
              </div>
            </div>
          </div>

          {/* Этап 3: Гайдлайн */}
          <div className="workflow__row">
            <div className="workflow__main-step">
              <div className="workflow__icon">
                <img src={bookIcon} alt="Создание гайдлайна" />
              </div>
              <h3>Создание гайдлайна</h3>
            </div>
            
            <div className="workflow__sub-steps">
              <div className="sub-step">
                <h4>Основные принципы стиля</h4>
                <p>Выявляем основные принципы, на которых построен фирменный стиль</p>
              </div>
              <div className="sub-step">
                <h4>Составление гайдлайна</h4>
                <p>Наглядно показываем все правила использования фирменного стиля, закрепляем результат в виде презентации</p>
              </div>
              <div className="sub-step">
                <h4>Вы получаете готовый бренд с набором всех необходимых инструментов</h4>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}