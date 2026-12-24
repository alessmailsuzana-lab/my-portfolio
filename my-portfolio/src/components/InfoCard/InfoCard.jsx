
import './InfoCard.css';

function InfoCard({ title, index }) {
  return (
    <article className="info-card">
      <span className="info-card-number">
        {String(index + 1).padStart(2, '0')}
      </span>

      <h3>{title}</h3>

     
    </article>
  );
}

export default InfoCard;
