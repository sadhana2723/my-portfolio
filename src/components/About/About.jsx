import "./About.css";

function About() {
  return (
    <section className="about" id="about" data-aos="fade-right">

      <div className="about-left">

        <h4>About Me</h4>

        <h2>Who Am I?</h2>

        <p>
          I'm Sadhana Dhondage, an aspiring Frontend Developer and
          Electronics & Telecommunication Engineering student from
          K. K. Wagh Institute of Engineering Education and Research,
          Nashik.
        </p>

        <p>
          I enjoy creating responsive and user-friendly web applications
          using React.js, JavaScript, HTML and CSS. I continuously learn
          new technologies and love solving real-world problems through
          software development.
        </p>

      </div>

      <div className="about-right">

        <div className="about-card">

          <h3>🎓 Education</h3>

          <p>B.Tech Electronics & Telecommunication</p>

        </div>

        <div className="about-card">

          <h3>💻 Experience</h3>

          <p>Frontend Development & React Projects</p>

        </div>

        <div className="about-card">

          <h3>🚀 Internship</h3>

          <p>Project Trainee at Bosch Ltd.</p>

        </div>

        <div className="about-card">

          <h3>📍 Location</h3>

          <p>Nashik, Maharashtra</p>

        </div>

      </div>

    </section>
  );
}

export default About;