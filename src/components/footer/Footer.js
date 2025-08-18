import "./style.css";
import stepik from "./img/icons/stepik.svg";
import gitHub from "./img/icons/gitHub.svg";
import linkedin from "./img/icons/linkedin.svg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer_wrapper">
          <ul className="social">
            <li className="social__item">
              <a
                href="https://stepik.org/users/601588036/profile"
                target="_blank"
                rel="noreferrer"
              >
                <img src={stepik} alt="stepik" />
              </a>
            </li>
            <li className="social__item">
              <a
                href="https://github.com/TimurYuTA"
                target="_blank"
                rel="noreferrer"
              >
                <img src={gitHub} alt="github" />
              </a>
            </li>
            <li className="social__item">
              <a
                href="https://www.linkedin.com/in/timuryuta"
                target="_blank"
                rel="noreferrer"
              >
                <img src={linkedin} alt="linkedin" />
              </a>
            </li>
          </ul>

          <div className="copyright">
            <p>© TimurYuTA</p>
            <p>Made by me with love for you</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
