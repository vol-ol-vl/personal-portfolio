import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact">
      <div className="container">
        <div className="contact__intro">
          <span className="contact__eyebrow">CONTACT</span>
          <h1 className="contact__title">Давайте обсудим сотрудничество</h1>
          <p className="contact__description">
            Открыта к предложениям и интересным задачам в области
            Frontend-разработки. Буду рада обсудить возможное сотрудничество.
          </p>
        </div>

        <div className="contact__content">
          <a className="contact__card" href="mailto:vol.ol.vl@yandex.ru">
            <span className="contact__card-label">Электронная почта</span>
            <span className="contact__card-value">vol.ol.vl@yandex.ru</span>
            <span className="contact__card-action">Написать письмо →</span>
          </a>

          <a
            className="contact__card"
            href="https://github.com/vol-ol-vl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact__card-label">GitHub</span>
            <span className="contact__card-value">github.com/vol-ol-vl</span>
            <span className="contact__card-action">Посмотреть проекты →</span>
          </a>
        </div>

        <div className="contact__note">
          <span className="contact__note-label">Формат работы</span>
          <p>Удалённый, гибридный или офисный формат. Москва.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
