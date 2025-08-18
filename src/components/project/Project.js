import { NavLink } from "react-router-dom";
import "./style.css";

const Project = ({title, img, index}) => {
    return (
      <li className="project">
        <NavLink to={`/project/${index}`}>
          <img src={img} alt={title} className="project__img" />
          <h2 className="project__title">{title}</h2>
        </NavLink>
      </li>
    );
}
 
export default Project;
