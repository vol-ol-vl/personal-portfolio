import "./Projects.css";

const projects = [
  {
    number: "01",
    type: "PERSONAL PROJECT",
    title: "Auto Parts Search",
    description:
      "Веб-приложение для поиска автозапчастей по артикулу и производителю. Интеграция с внешним API, получение предложений и работа с асинхронными запросами.",
    technologies: [
      "React",
      "Redux Toolkit",
      "RTK Query",
      "Bootstrap",
      "REST API",
    ],
    link: "https://github.com/vol-ol-vl/auto-parts-search",
    linkText: "GitHub",
  },
  {
    number: "02",
    type: "PERSONAL PROJECT",
    title: "Personal Portfolio",
    description:
      "Портфолио с примерами работы с React, TypeScript, Redux Toolkit, RTK Query, Context API и формами с валидацией.",
    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "React Hook Form",
      "Zod",
    ],
    link: "https://github.com/vol-ol-vl/personal-portfolio",
    linkText: "GitHub",
  },
  {
    number: "03",
    type: "COMMERCIAL EXPERIENCE",
    title: "Коммерческие проекты",
    description:
      "Разработка и развитие пользовательских интерфейсов в проектах РБК, ЛитРес и Berg Holding. Работа с существующими приложениями, реализация функциональности и адаптация интерфейсов.",
    technologies: [
      "JavaScript",
      "TypeScript",
      "React",
      "Vue.js",
      "HTML5",
      "CSS3",
    ],
  },
];

const Projects = () => {
  return (
    <section className="projects">
      <div className="container">
        <div className="projects__heading">
          <span className="projects__eyebrow">MY WORK</span>
          <h2 className="projects__title">Избранные проекты</h2>
          <p className="projects__description">
            Примеры моих проектов и опыт работы над коммерческими
            веб-приложениями.
          </p>
        </div>

        <div className="projects__list">
          {projects.map((project) => (
            <article className="projects__card" key={project.number}>
              <div className="projects__number">{project.number}</div>

              <div className="projects__content">
                <span className="projects__type">{project.type}</span>
                <h3 className="projects__name">{project.title}</h3>
                <p className="projects__description">{project.description}</p>

                <div className="projects__technologies">
                  {project.technologies.map((technology) => (
                    <span className="projects__technology" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    className="projects__link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.linkText}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
