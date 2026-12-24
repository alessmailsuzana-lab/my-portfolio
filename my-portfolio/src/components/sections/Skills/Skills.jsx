import InfoCard from '../../InfoCard/InfoCard.jsx';
import './Skills.css';

const skills = [
  'Time Management',
  'Problem Solving',
  'Creative Thinking',
  'Self-Learning',
];

function Skills() {
  return (
    <section className="skills section-padding" id="skills">
      <div className="container">
        <div className="skills-heading">
          <h2 className="section-title">
            My Skills<span>.</span>
          </h2>
        </div>

        <div className="info-card-grid">
          {skills.map((skill, index) => (
            <InfoCard
              key={skill}
              title={skill}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;