import "./Contact.css";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {

  const form = useRef();

  const sendEmail = (e) => {

    e.preventDefault();

    emailjs
      .sendForm(
        "service_3wd8xzk",
        "template_frdyfzb",
        form.current,
        "z3AOXzHDhwcbXfeWX"
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.log(error);
          alert("❌ Failed to send message.");
        }
      );
  };

  return (
    <section className="contact" id="contact" data-aos="fade-up">

      <h4>Get In Touch</h4>

      <h2>Contact Me</h2>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's Work Together</h3>

          <p>
            I am always interested in learning new technologies
            and working on exciting projects.
            Feel free to contact me.
          </p>

          <div className="info">
            <h4>📧 Email</h4>
            <p>sadhanadhondge2005@gmail.com</p>
          </div>

          <div className="info">
            <h4>📞 Phone</h4>
            <p>+91 8799981353</p>
          </div>

          <div className="info">
            <h4>📍 Location</h4>
            <p>Nashik, Maharashtra</p>
          </div>

        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="contact-form"
        >

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;