import { useState, useEffect } from 'react';
import './Portfolio.css';

// Импорты главных превью
import project1 from '../assets/images/portfolio1.png';
import project2 from '../assets/images/portfolio2.png';
import project3 from '../assets/images/portfolio3.png';
import project4 from '../assets/images/portfolio4.png';
import project5 from '../assets/images/portfolio3.png'; 
import project6 from '../assets/images/portfolio4.png'; 

const projects = [
  { 
    id: 1, 
    title: "Amperia", 
    desc: "Бренд красивых сувениров и подарков для дома", 
    img: project1,
    slides: [project1, project2, project3, project4, project5, project6]
  },
  { 
    id: 2, 
    title: "Aq.Lifecare", 
    desc: "Инновационная терапия в сфере эстетической медицины", 
    img: project2,
    slides: [project2, project1, project3, project4, project5, project6]
  },
  { 
    id: 3, 
    title: "TechStart", 
    desc: "Айдентика для стартапа в сфере искусственного интеллекта", 
    img: project3,
    slides: [project3, project1, project2, project4, project5, project6]
  },
  { 
    id: 4, 
    title: "EcoFood", 
    desc: "Ребрендинг сети магазинов здорового питания", 
    img: project4,
    slides: [project4, project1, project2, project3, project5, project6]
  },
  { 
    id: 5, 
    title: "UrbanFit", 
    desc: "Фитнес-студия нового поколения", 
    img: project5,
    slides: [project5, project1, project2, project3, project4, project6]
  },
  { 
    id: 6, 
    title: "CoffeeHouse", 
    desc: "Сеть кофеен с авторским обжаром", 
    img: project6,
    slides: [project6, project1, project2, project3, project4, project5]
  }
];

export default function Portfolio() {
  const [visibleCount, setVisibleCount] = useState(4); 
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Блокируем скролл страницы при открытой модалке
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Чистим стиль при размонтировании компонента
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProject]);

  const isAllVisible = visibleCount >= projects.length;

  const handleToggle = () => {
    isAllVisible ? setVisibleCount(4) : setVisibleCount(prev => prev + 2);
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => 
      prev === selectedProject.slides.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => 
      prev === 0 ? selectedProject.slides.length - 1 : prev - 1
    );
  };

  const closeModal = () => {
    setSelectedProject(null);
    setCurrentSlide(0);
  };

  return (
    <section className="portfolio" id="portfolio-section">
      <div className="container">
        <h2 className="section-title">Наши проекты</h2>
        
        <div className="portfolio-list">
          {projects.slice(0, visibleCount).map((item) => (
            <div key={item.id} className="portfolio-item">
              <div className="item-image">
                <img src={item.img} alt={item.title} />
              </div>
              
              <div className="item-footer">
                <div className="item-text">
                  <h3 className="item-title">{item.title}</h3>
                  <p className="item-desc">{item.desc}</p>
                </div>
                <button 
                  className="item-btn" 
                  onClick={() => setSelectedProject(item)}
                >
                  Смотреть проект
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Модальное окно со слайдером */}
        {selectedProject && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal}>&times;</button>
              
              <div className="slider-container">
                {selectedProject.slides.length > 1 && (
                  <>
                    <button className="slider-nav prev" onClick={prevSlide}>&#10094;</button>
                    <button className="slider-nav next" onClick={nextSlide}>&#10095;</button>
                  </>
                )}
                
                <div className="slider-track">
                  <img 
                    src={selectedProject.slides[currentSlide]} 
                    alt={`Слайд ${currentSlide + 1}`} 
                  />
                </div>
              </div>

              <div className="modal-info">
                <h3 className="modal-title">{selectedProject.title}</h3>
                <p className="modal-desc">{selectedProject.desc}</p>
              </div>
            </div>
          </div>
        )}

        {projects.length > 4 && (
          <div className="portfolio-load-more">
            <button className="load-more-btn" onClick={handleToggle}>
              {isAllVisible ? "Скрыть все" : "Показать ещё работы"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
