import './ComparisonTablet.css';

export default function ComparisonTablet() {
  return (
    <section className="comparison-tablet">
      <div className="container">
        <div className="tablet-table">
          
          {/* Колонка: Фрилансер */}
          <div className="tablet-col">
            <h3 className="tablet-title">Фрилансер</h3>
            <div className="tablet-content">
              <div className="tablet-label rounded-top-left">Философия</div>
              <div className="tablet-text">Часто замотивирован как можно быстрее сделать и получить деньги.</div>
              
              <div className="tablet-label rounded-top-left">Уровень дизайна</div>
              <div className="tablet-text">Как получится....</div>
              
              <div className="tablet-label rounded-top-left">Стоимость</div>
              <div className="tablet-text">В 90% случаев дешевле агентства.</div>
              
              <div className="tablet-label rounded-top-left">Отношение к клиенту</div>
              <div className="tablet-text">Как получится...</div>
              
              <div className="tablet-label rounded-top-left">Сроки</div>
              <div className="tablet-text">Иногда исполнитель вообще пропадает без связи</div>
            </div>
          </div>

          {/* Колонка: Free.creative (АКЦЕНТНАЯ) */}
          <div className="tablet-col tablet-col--featured">
            <h3 className="tablet-title highlight">Free.creative</h3>
            <div className="tablet-content">
              <div className="tablet-label"></div>
              <div className="tablet-text">Опытная команда профессионалов, нацеленная на результат. К каждому проекту относимся как к родному, работаем на качество, а не на количество.</div>
              
              <div className="tablet-label"></div>
              <div className="tablet-text">Высокий. За нас говорит наше портфолио и клиенты.</div>
              
              <div className="tablet-label"></div>
              <div className="tablet-text">Адекватная рынку и вашей задаче. Каждый кейс для нас — уникальный вызов, мы погружаемся в бриф и выходим с ценовым предложением.</div>
              
              <div className="tablet-label"></div>
              <div className="tablet-text">Нас можно назвать настоящими друзьями. Не бросаем в беде и сделаем всё, чтобы решить проблему. На связи 24/7, поддерживаем и консультируем.</div>
              
              <div className="tablet-label"></div>
              <div className="tablet-text">Мы адекватно подходим к срокам в нашем агентстве, не обещаем того, чего не можем выполнить. Чётко менеджирим своё время.</div>
            </div>
          </div>

          {/* Колонка: Большое агентство */}
          <div className="tablet-col">
            <h3 className="tablet-title">Большое агентство <br/> с именем</h3>
            <div className="tablet-content">
              <div className="tablet-label rounded-top-right"></div>
              <div className="tablet-text">Огромная сверхопытная команда экстра профессионалов. Замотивированы делать "большие" и дорогие проекты.</div>
              
              <div className="tablet-label rounded-top-right"></div>
              <div className="tablet-text">Высокий. За коллег говорит их портфолио и уровень клиентов.</div>
              
              <div className="tablet-label rounded-top-right"></div>
              <div className="tablet-text">Высокая, иногда откровенно завышенная, малобюджетные клиенты неинтересны.</div>
              
              <div className="tablet-label rounded-top-right"></div>
              <div className="tablet-text">Коммуникация ведется в рамках выделенных часов и сметы. Иногда можно ждать ответ на свой имейл больше дня — это норма.</div>
              
              <div className="tablet-label rounded-top-right"></div>
              <div className="tablet-text">Долго, несколько уровней менеджмента, бюрократия, очередь из больших клиентов.</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}