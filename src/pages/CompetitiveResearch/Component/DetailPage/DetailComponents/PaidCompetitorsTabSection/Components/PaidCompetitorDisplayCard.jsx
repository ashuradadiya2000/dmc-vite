
const PaidCompetitorDisplayCard = ({ title, value, percentage, icon, borderColor }) => {
  return (
    <div className="display-card">
      <div className="display-card-content">
        <p className="display-card-title">{title}</p>
        <div className="card-data">
          <span className="card-value">{value}</span>
        </div>
      </div>
      <div className="card-icon-container">
        <img src={icon} alt="icon" className="w-full h-full" />
      </div>
    </div>
  );
};

export default PaidCompetitorDisplayCard;
