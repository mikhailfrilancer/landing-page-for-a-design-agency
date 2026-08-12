import './BrandElement.css';

const elements = [
  { num: 1, title: 'Название компании' },
  { num: 2, title: 'Логотип — основной графический символ' },
  { num: 3, title: 'Фирменные цвета всей коммуникации (онлайн и оффлайн)' },
  { num: 4, title: 'Шрифт' },
  { 
    num: 5, 
    title: 'Носители фирменного стиля', 
    desc: 'Этот набор варьируется в зависимости от нужд и потребностей компании: визитные карточки, фирменные бланки и прочая деловая документация, упаковка, сувенирная продукция, брендинг автотранспорта.' 
  }
];

export default function BrandElement() {
  return (
    <section className="brand-element">
      <div className="container">
        <h2 className="section-title">
          Название и логотип — важные составляющие фирменного стиля, но на этом всё только начинается. Ниже основные элементы:
        </h2>

        <div className="elements-grid">
          {elements.map((el) => (
            <div key={el.num} className="element-item">
              <span className="element-num">{el.num}</span>
              <div className="element-text-wrapper">
                <p className="element-title">{el.title}</p>
                {el.desc && <p className="element-desc">{el.desc}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}