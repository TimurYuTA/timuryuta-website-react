import "./style.css";

const Header = () => {
    return (
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <h1 className="header__title">
              <strong>
                Hi, my name is <em>Timur</em>
              </strong>
              <br />
              Frontend Developer
            </h1>
            <div className="header__text">
              <p>With passion for learning and creating</p>
            </div>
            <a
              href="https://github.com/TimurYuTA"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>
    );
}
 
export default Header;
