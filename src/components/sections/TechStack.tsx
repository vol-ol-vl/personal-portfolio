import "./TechStack.css";

const skillGroups = [
  {
    title: "Языки и основы",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Redux",
      "RTK Query",
      "React Router",
      "Vue.js",
      "Bootstrap",
    ],
  },
  {
    title: "Инструменты разработки",
    skills: ["Git", "GitLab", "Vite", "Webpack", "Docker"],
  },
  {
    title: "Дизайн и командная работа",
    skills: ["Figma", "Atlassian Jira", "Atlassian Confluence", "Code Review"],
  },
  {
    title: "Дополнительно",
    skills: ["REST API", "WordPress"],
  },
];

const TechStack = () => {
  return (
    <section className="tech-stack">
      <div className="container">
        <div className="tech-stack__heading">
          <span className="tech-stack__eyebrow">MY TOOLKIT</span>
          <h2 className="tech-stack__title">
            Технологии
            <span>и инструменты</span>
          </h2>
          <p className="tech-stack__description">
            Технологии и инструменты, которые использую в работе над
            веб-приложениями и пользовательскими интерфейсами.
          </p>
        </div>

        <div className="tech-stack__groups">
          {skillGroups.map((group, index) => (
            <article className="tech-stack__group" key={group.title}>
              <div className="tech-stack__group-heading">
                <span className="tech-stack__group-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{group.title}</h3>
              </div>

              <div className="tech-stack__list">
                {group.skills.map((skill) => (
                  <span className="tech-stack__item" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
