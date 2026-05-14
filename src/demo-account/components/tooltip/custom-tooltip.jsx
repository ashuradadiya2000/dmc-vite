import React, { useRef, useState } from 'react';

const CustomTooltip = ({ children,text }) => {
  const [tooltipStyle, setTooltipStyle] = useState({});
  const tooltipRef = useRef(null);

  const handleMouseEnter = () => {
    const { width, height } = tooltipRef.current.getBoundingClientRect();
    const parentWidth = tooltipRef.current.parentElement.offsetWidth;
    const parentHeight = tooltipRef.current.parentElement.offsetHeight;
    const parentTop = tooltipRef.current.parentElement.getBoundingClientRect().top;

    const top = parentTop - height - 10;
    const left = (parentWidth - width) / 2;

    setTooltipStyle({
      top: `${top}px`,
      left: `${left}px`,
    });
  };

  const handleMouseLeave = () => {
    setTooltipStyle({});
  };

  return (
    <div
      className="tooltip-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      <div className="tooltip" ref={tooltipRef} style={tooltipStyle}>{text}</div>
    </div>
  );
};

export default CustomTooltip;
