import "./About.css";

const highlights = [
  {
    number: "01",
    title: "Пользовательские интерфейсы",
    description: "Создание адаптивных и удобных веб-интерфейсов.",
  },
  {
    number: "02",
    title: "Клиентская логика и API",
    description: "Работа с состоянием приложения и интеграция с backend.",
  },
  {
    number: "03",
    title: "Развитие приложений",
    description: "Поддержка, доработка и улучшение существующих проектов.",
  },
];

const About = () => {
  return (
    <section className="about">
      <div className="container about__inner">
        <div className="about__heading">
          <span className="about__eyebrow">ABOUT ME</span>
          <h2 className="about__title">
            Обо мне
            <span>и моём подходе к разработке</span>
          </h2>
          <p className="about__intro">
            Мне интересно создавать интерфейсы, в которых продуманы не только
            внешний вид, но и логика работы.
          </p>
        </div>

        <div className="about__content">
          <p>
            Я Frontend-разработчик. Занимаюсь созданием и развитием
            пользовательских интерфейсов, реализацией клиентской логики и
            интеграцией с backend-сервисами.
          </p>

          <p>
            Работала над коммерческими веб-проектами РБК, ЛитРес и других
            компаний. Использую JavaScript, TypeScript, React и Vue.js.
            Занимаюсь адаптивной и кроссбраузерной вёрсткой, поддержкой и
            развитием существующих приложений.
          </p>

          <p>
            В работе ценю понятную архитектуру, качество кода и внимание к
            деталям интерфейса. Есть опыт взаимодействия с
            backend-разработчиками, тестировщиками, аналитиками и дизайнерами.
          </p>
        </div>
      </div>

      <div className="container about__highlights">
        {highlights.map((item) => (
          <article className="about__highlight" key={item.number}>
            <span className="about__highlight-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default About;
