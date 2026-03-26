import React from 'react';

const DestinationCard = ({ dest }) => {
  return (
    <div
      className="dest"
      style={{ borderTop: `3px solid ${dest.borderColor}` }}
    >
      <span className="dest-arr">→</span>
      
      <div className="dest-name-row">
        {dest.flag.startsWith('http') ? (
          <img src={dest.flag} alt={dest.name || "Flag"} className="dest-flag-img" />
        ) : (
          <span className="dest-flag-img">{dest.flag}</span>
        )}
        <span className="dest-name">{dest.name}</span>
      </div>

      <div className="dest-line">{dest.highlight}</div>

      <div className="tags">
        <span className="tag tag-intake">{dest.mainIntake}</span>
        <span className="tag tag-test">IELTS</span>
        <span className="tag tag-visa">Visa Support</span>
      </div>
    </div>
  );
};

export default DestinationCard;
