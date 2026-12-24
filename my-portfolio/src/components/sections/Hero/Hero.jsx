
import './Hero.css';
import profileImage from '../../../assets/profile.jpg';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        <div className="hero-content">
          <p className="hero-intro">
          HELLO, I'M <strong>SUZANA</strong>
          </p>

          <h1>
            Designing
            <span> ideas,</span>
            <br />
            building
            <span> experiences.</span>
          </h1>

          <h2>UI/UX Designer & Software Engineering Student</h2>

          <p className="hero-description">
            I'm passionate about creating intuitive digital
            experiences and exploring the world of front-end
            development, one step at a time.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="hero-button">
              Contact Me 
            </a>

        
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img
              src={profileImage}
              alt="Suzana"
              className="hero-image"
            />
          </div>

          

         
        </div>

      </div>
    </section>
  );
}

export default Hero;
