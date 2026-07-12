import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" data-aos="fade-in">

      <h2>Sadhana Dhondage</h2>

      <p>
        Frontend Developer | React Developer | Electronics &
        Telecommunication Engineer
      </p>

      <div className="footer-icons">

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/sadhana-dhondge-26618925a/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a href="mailto:sadhanadhondge2005@gmail.com">
          <FaEnvelope />
        </a>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Sadhana Dhondage. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;