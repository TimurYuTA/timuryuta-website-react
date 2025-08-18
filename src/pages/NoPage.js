import { NavLink } from "react-router-dom";

const NoPage = () => {
  return (
    <main className="section">
      <div className="container">
        <h1 className="title-1">404</h1>

        <ul className="content-list">
          <li className="content-list__item">
            <h2 className="title-2">⚠️ Page not found ⚠️</h2>
            <p>Sorry, but it seems we are lost... 👀</p>
            <NavLink to="/">
              <p>let's go home</p>
            </NavLink>
          </li>
        </ul>
      </div>
    </main>
  );
};

export default NoPage;
