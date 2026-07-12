import "./Education.css";

function Education() {
  return (
    <section className="education" id="education" data-aos="fade-left">

      <h4>Education & Experience</h4>

      <h2>My Journey</h2>

      <div className="timeline">

        <div className="timeline-item">

          <h3>B.Tech Electronics & Telecommunication</h3>

          <span>2022 - 2026</span>

          <p>
            K.K. Wagh Institute of Engineering Education and Research,
            Nashik
          </p>

          <p>Percentage: 76.28%</p>

        </div>

        <div className="timeline-item">

          <h3>Bosch Ltd.</h3>

          <span>Jan 2026 - Present</span>

          <p>
            Project Trainee
          </p>

          <p>
            Worked on Power BI dashboards, production monitoring
            and industrial reporting.
          </p>

        </div>

        <div className="timeline-item">

          <h3>Full Stack Development</h3>

          <span>Ongoing</span>

          <p>
            Seema Technology
          </p>

        </div>

        <div className="timeline-item">

          <h3>Certifications</h3>

          <p>
            ✔ Deloitte Data Analytics
          </p>

          <p>
            ✔ Infosys Springboard MySQL
          </p>

          <p>
            ✔ C & C++
          </p>

        </div>

      </div>

    </section>
  );
}

export default Education;