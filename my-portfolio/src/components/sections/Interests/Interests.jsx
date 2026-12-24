import InfoCard from '../../InfoCard/InfoCard.jsx';
import './Interests.css';

const interests = [
  'Web Design',
  'Technology & Innovation',
  'User Experience',
  'Exploring New Technologies',
  'Research & Learning',
  'Creative Design',
];

function Interests() {
  return (
    <section className="interests section-padding" id="interests">
      <div className="container">
        <div className="interests-heading">
          <h2 className="section-title">
            Interests<span>.</span>
          </h2>
        </div>

        <div className="info-card-grid">
          {interests.map((interest, index) => (
            <InfoCard
              key={interest}
              title={interest}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Interests;