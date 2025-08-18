import "./style.css";

const BtnWebsite = ({link}) => {
    return (
      <a href={link} target="_blank" rel="noreferrer" className="btn-outline">
        Website
      </a>
    );
}
 
export default BtnWebsite;
