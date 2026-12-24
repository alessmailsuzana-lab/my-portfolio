import './About.css';

function About() {
  return (
    <section className="about" id="about">
      <div className="container about-container">
        <div className="about-heading">
          <h2>About Me<span>.</span></h2>
        </div>

        <div className="about-content">
          <p className="about-intro">
            I'm a Software Engineering student with an interest in
            UI/UX Design and Front-End Development.
          </p>

          <p className="about-description">
            I enjoy creating simple and user-friendly designs,
            exploring new technologies, and learning new skills.
            I'm always looking for opportunities to improve and grow.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;