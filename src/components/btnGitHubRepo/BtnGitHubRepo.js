import "./style.css";
import gitHubIcon from "./img/icons/gitHub-black.svg";

const BtnGitHubRepo = ({link}) => {
    return (
      <a href={link} target="_blank" rel="noreferrer" className="btn-outline">
        <img src={gitHubIcon} alt="github" />
        GitHub repo
      </a>
    );
}
 
export default BtnGitHubRepo;
