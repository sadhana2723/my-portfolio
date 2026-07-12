import "./Hero.css";
import Profile from "../../assets/Image/Profile.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section className="hero" id="home" data-aos="fade-up">

      <div className="hero-left">

        <span className="badge">
          💼 Open to Software Engineer & Frontend Developer Roles
        </span>

        <h3>Hello, I'm</h3>

        <h1>
          Sadhana
          <span> Dhondage</span>
        </h1>

        <TypeAnimation
  sequence={[
    "Frontend Developer",
    2000,
    "React Developer",
    2000,
    "Full Stack Devloper",
    2000,
    "Backend Devloper",
    2000,
    // "Electronics Engineer",
    // 2000,
  ]}
  wrapper="h2"
  speed={50}
  repeat={Infinity}
  className="typing"
/>

        <p>
          Passionate Frontend Developer skilled in React.js,
          JavaScript, HTML and CSS.
          I enjoy building responsive web applications
          and continuously learning new technologies.
        </p>

        <div className="hero-buttons">

          <a href="/resume.pdf" download>
    <button className="download-btn">
        Download Resume
    </button>
</a>

          <a href="#contact">

            <button className="contact-btn">
              Contact Me
            </button>

          </a>

        </div>

        <div className="social">

          <a href="https://github.com/">
            <FaGithub />
          </a>

          <a href="https://www.linkedin.com/in/sadhana-dhondge-26618925a/">
            <FaLinkedin />
          </a>

        </div>

      </div>

      <div className="hero-right">

        <div className="image-card">

          <img
            src={Profile}
            alt="Sadhana"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;