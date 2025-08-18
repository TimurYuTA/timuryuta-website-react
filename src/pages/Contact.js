import telegram from "./img/icons/telegram.svg";
import whatsapp from "./img/icons/whatsapp.svg";
import email from "./img/icons/email.svg";

const Contact = () => {
    return (
      <main className="section">
        <div className="container">
          <h1 className="title-1">Contact</h1>

          <address>
            <ul className="content-list">
              <li className="content-list__item">
                <h2 className="title-2">Location</h2>
                <p>Moscow, Russia</p>
              </li>
              <li className="content-list__item">
                <h2 className="title-2">Telegram / WhatsApp</h2>
                <p>
                  <a href="tel:+79998363416">+7 (999) 836-34-16</a>
                </p>
              </li>
              <li className="content-list__item">
                <h2 className="title-2">Email</h2>
                <p>
                  <a href="mailto:timuryuta@gmail.com">timuryuta@gmail.com</a>
                </p>
              </li>
            </ul>
          </address>

          <div className="mesengers">
            <a
              href="https://t.me/TimurYuTA"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <img src={telegram} alt="Telegram" />
              Telegram
            </a>
            <a
              href="https://wa.me/79998363416"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <img src={whatsapp} alt="WhatsApp" />
              WhatsApp
            </a>
            <a
              href="mailto:timuryuta@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <img src={email} alt="Email" />
              Email
            </a>
          </div>
        </div>
      </main>
    );
}
 
export default Contact;
