import { useEffect } from "react";
import { useLocalStorage } from "../../utils/useLocalStorage";
import detectDarkMode from "../../utils/detectDarkMode";
import "./styles.css";
import sun from "./img/icons/sun.svg";
import moon from "./img/icons/moon.svg";

const BtnDarkMode = () => {
  const [mode, setMode] = useLocalStorage("mode", detectDarkMode());

  useEffect(() => {
    if (mode === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [mode]);

  useEffect(() => {
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (event) => {
        const newColorScheme = event.matches ? "dark" : "light";
        setMode(newColorScheme);
      });
  }, [setMode]);

  const toggleDarkMode = () => {
    setMode((currentValue) => {
      return currentValue !== "dark" ? "dark" : "light";
    });
  };

  const btnActive = "dark-mode-btn dark-mode-btn--active";
  const btnNormal = "dark-mode-btn";

  return (
    <button
      className={mode === "dark" ? btnActive : btnNormal}
      onClick={toggleDarkMode}
    >
      <img src={sun} alt="Light mode" className="dark-mode-btn__icon" />
      <img src={moon} alt="Dark mode" className="dark-mode-btn__icon" />
    </button>
  );
};

export default BtnDarkMode;
