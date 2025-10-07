import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";
import "../assets/css/Footer.css";

const Footer = () => {
  return (
    <footer className="futuristic-footer">
      <div className="footer-container">
        <h2 className="footer-title">Asif.dev</h2>
        <p className="footer-subtext">
          Crafted for the future. Powered by passion.
        </p>

        <div className="footer-icons">
          <a
            href="https://github.com/AsifAbbasi11996/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/asif-abbasi-42962a245"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://wa.me/918788238470"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <FaWhatsapp />
          </a>
          <a href="mailto:asifabbasi7666@gmail.com" aria-label="Email">
            <FaEnvelope />
          </a>
        </div>

        <div className="footer-copy">
          &copy; {new Date().getFullYear()} Asif.dev • All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
