import facebook from "../assets/facebook.png";
import x from "../assets/x.png";
import instagram from "../assets/instagram.png";
import github from "../assets/github.png";

export default function Footer() {
  return (
    <footer className="footer">
      <ul className="social">
        <li className="x">
          <a href="https://www.x.com/">
            <img src={x} alt="" className="social-icon" />
          </a> 
        </li>
        <li className="facebook">
          <a href="https://www.facebook.com/">
            <img src={facebook} alt="" className="social-icon" />
          </a>
        </li>
        <li className="instagram">
          <a href="https://www.instagram.com/">
            <img src={instagram} alt="" className="social-icon" />
          </a>
        </li>
        <li className="github">
          <a href="https://www.github.com/">
            <img src={github} alt="" className="social-icon" />
          </a>
        </li>
      </ul>
    </footer>
  );
}
