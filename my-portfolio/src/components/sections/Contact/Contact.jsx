import './Contact.css';

function Contact() {
  return (
    <section className="contact section-padding" id="contact">
      <div className="container">
       

        <h2 className="section-title">Let's Contact<span>.</span></h2>

        <p className="contact-description">
          Have an idea or just want to say hello?
          I'd love to hear from you.
        </p>

        <a
          href="mailto:alessmailsuzana@gmail.com"
          className="contact-button"
        >
          Contact Me 
        </a>
      </div>
    </section>
  );
}

export default Contact;