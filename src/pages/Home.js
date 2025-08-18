import Header from "./../components/header/Header";
import horsesIceland from "./img/horsesIceland-bg.jpg";
import horsesIceland2x from "./img/horsesIceland-bg@2x.jpg";

const Home = () => {
  return (
    <>
      <Header />

      <main className="section">
        <div className="container">
          <img
            src={horsesIceland}
            srcSet={horsesIceland2x}
            alt="Me with horses"
            className="content__img"
          />

          <div className="content__text">
            <p>
              In everything I do I strive for order and high-quality results. It
              helps me to be useful for a company I work at, people, our planet,
              evryone and evrything in the world.
            </p>
            <p>
              I am fond of programming in JavaScript, Python, C, C# and also web
              developing and I'm actively developing in this direction. I'll be
              glad to help you in creating useful and high-quality products.
            </p>
            <p>
              I like to spend my free time traveling the world, doing sports and
              listening to music. I care about nature and ecology, try to help
              people and make our world better and kinder.
            </p>
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
