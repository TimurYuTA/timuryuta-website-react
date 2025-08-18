import { useParams } from "react-router-dom";
import BtnGitHubRepo from "../components/btnGitHubRepo/BtnGitHubRepo";
import BtnWebsite from "../components/btnWebsite/BtnWebsite";
import { projects } from "../helpers/projectsList";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects[id];

  return (
    <main className="section">
      <div className="container">
        <div className="project-details">
          <h1 className="title-1">{project.title}</h1>

          <img
            src={project.imgBig}
            alt={project.title}
            className="project-details__img"
          />

          <div className="content__text">
            <p>{project.description}</p>
          </div>

          <div className="project-details__text">
            <p>Technologies used: {project.skills}</p>
          </div>

          {project.websiteLink && <BtnWebsite link={project.websiteLink} />}

          {project.gitHubLink && <BtnGitHubRepo link={project.gitHubLink} />}
        </div>
      </div>
    </main>
  );
};

export default ProjectDetails;
