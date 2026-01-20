import email from "../assets/email.png";
import linkedin from "../assets/linkedin.png";

export default function Contact() {
  return (
    <section className="contact">
      <button className="btn btn-email">
        <img
          src={email}
          alt="Email icon"
          aria-hidden="true"
          className="btn-icon"
        />
        <span>Email</span>
      </button>
      <button className="btn btn-linkedin">
        <img
          src={linkedin}
          alt="Linkedin icon"
          aria-hidden="true"
          className="btn-icon"
        />
        <span>Linkedin</span>
      </button>
    </section>
  );
}
