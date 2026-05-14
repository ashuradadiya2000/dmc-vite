import React from "react";
import allInquiry from '../../../../assets/images/inquiry/all-inquiry.png';
import qualified from '../../../../assets/images/inquiry/qualified.png';
import prospect from '../../../../assets/images/inquiry/prospect.png';
import deal from '../../../../assets/images/inquiry/deal.png';
import unqualified from '../../../../assets/images/inquiry/unqualified.png';
import lostDeal from '../../../../assets/images/inquiry/lost-deal.png';
import junk from '../../../../assets/images/inquiry/junk.png';

const StatusCard = ({ image, label, count, color, selectedStatus, handleClick }) => {
  const isSelected = selectedStatus.includes(label.toLowerCase().replace(' ', '_'));
  const imageMap = {
    'all-inquiry.png': allInquiry,
    'qualified.png': qualified,
    'prospect.png': prospect,
    'deal.png': deal,
    'unqualified.png': unqualified,
    'lost-deal.png': lostDeal,
    'junk.png': junk,
  };

  return (
    <div className="status-card" onClick={() => handleClick(label)} style={{ backgroundColor: color + '33', color: color, border: isSelected ? `2px solid ${color}` : `2px solid transparent`, }}>
      <div className="icon-circle" style={{ backgroundColor: color }}>
        {/* {icon} */}
        <img src={imageMap[image]} alt="" />
      </div>
      <div className="status-label" style={{ color: color }}>{label}</div>
      <div className="status-badge" style={{ backgroundColor: color }}>{count}</div>
    </div>
  );
};

export default StatusCard;
