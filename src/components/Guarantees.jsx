import './Guarantees.css';
import backpackBg from '../assets/images/backpuck.png'; // Убедись, что название файла совпадает

export default function Guarantees() {
  const benefits = [
    {
      id: 1,
      text: "Разработкой вашего фирменного стиля займется команда профессионалов с высшим профильным образованием."
    },
    {
      id: 2,
      text: "Все права на результат работ переходят от Исполнителя к Заказчику и это закреплено юридически в нашем с вами Договоре."
    },
    {
      id: 3,
      text: "Все сотрудники компании строго соблюдают правила коммерческой тайны по вашему проекту, мы никогда не разглашаем стоимость разработки вашего проекта и любые детали, связанные с проектом."
    },
    {
      id: 4,
      text: "Мы гарантируем, что любая разработка проходит проверку на оригинальность, вы получаете действительно уникальный продукт"
    },
    {
      id: 5,
      text: "Мы имеем опыт работы с малым, средним и крупным бизнесом, а также с международными корпорациями. Наша репутация - это 9-ть лет успешной работы. 8-мь из 10-ти клиентов после совместной разработки фирменного стиля обращаются к нам повторно."
    }
  ];

  return (
    <section className="guarantees" style={{ backgroundImage: `url(${backpackBg})` }}>
      <div className="container">
        <h2 className="guarantees__title">
          Гарантия качества: <br />
          5 фундаментальных преимуществ <br />
          работать с нами
        </h2>

        <div className="guarantees__grid">
          {benefits.map((item) => (
            <div key={item.id} className={`benefit-item item-${item.id}`}>
              <span className="benefit-number">{item.id}</span>
              <p className="benefit-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
