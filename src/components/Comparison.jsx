import './Comparison.css';

export default function Comparison() {
  return (
    <section className="comparison">
      <div className="container">
        <div className="comparison__table">
          {/* Левая синяя колонка с заголовками категорий */}
          <div className="comparison__labels">
            <div className="label-item">Философия</div>
            <div className="label-item">Уровень дизайна</div>
            <div className="label-item">Стоимость</div>
            <div className="label-item">Отношение к клиенту</div>
            <div className="label-item">Сроки</div>
          </div>

          {/* Колонка: Фрилансер */}
          <div className="comparison__col">
            <h3 className="col-title">Фрилансер</h3>
            <div className="col-content">
              <div className="content-item">Часто замотивирован как можно быстрее сделать и получить деньги.</div>
              <div className="content-item">Как получится....</div>
              <div className="content-item">В 90% случаев дешевле агентства.</div>
              <div className="content-item">Как получится...</div>
              <div className="content-item">Иногда исполнитель вообще пропадает без связи</div>
            </div>
          </div>

          {/* Колонка: Free.creative (АКЦЕНТНАЯ) */}
          <div className="comparison__col comparison__col--featured">
            <h3 className="col-title highlight">Free.creative</h3>
            <div className="col-content">
              <div className="content-item">Опытная команда профессионалов, нацеленная на результат. К каждому проекту относимся как к родному, работаем на качество, а не на количество.</div>
              <div className="content-item">Высокий. За нас говорит наше портфолио и клиенты.</div>
              <div className="content-item">Адекватная рынку и вашей задаче. Каждый кейс для нас — уникальный вызов, мы погружаемся в бриф и выходим с ценовым предложением.</div>
              <div className="content-item">Нас можно назвать настоящими друзьями. Не бросаем в беде и сделаем всё, чтобы решить проблему. На связи 24/7, поддерживаем и консультируем.</div>
              <div className="content-item">Мы адекватно подходим к срокам в нашем агентстве, не обещаем того, чего не можем выполнить. Чётко менеджирим своё время.</div>
            </div>
          </div>

          {/* Колонка: Большое агентство */}
          <div className="comparison__col">
            <h3 className="col-title">Большое агентство <br/> с именем</h3>
            <div className="col-content">
              <div className="content-item">Огромная сверхопытная команда экстра профессионалов. Замотивированы делать "большие" и дорогие проекты.</div>
              <div className="content-item">Высокий. За коллег говорит их портфолио и уровень клиентов.</div>
              <div className="content-item">Высокая, иногда откровенно завышенная, малобюджетные клиенты неинтересны.</div>
              <div className="content-item">Коммуникация ведется в рамках выделенных часов и сметы. Иногда можно ждать ответ на свой имейл больше дня — это норма.</div>
              <div className="content-item">Долго, несколько уровней менеджмента, бюрократия, очередь из больших клиентов.</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}