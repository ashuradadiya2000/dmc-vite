import React, { useState, useEffect } from 'react';

const CustomProgressBar = ({ progress, hoverTooltip, label, brokenTooltip, style }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const animateProgressBar = () => {
      let start = 0;
      const step = () => {
        setWidth(start);
        start += Math.ceil(progress / 100);
        if (start <= progress) {
          requestAnimationFrame(step);
        }
      };
      step();
    };

    animateProgressBar();

    return () => {
      // Cleanup if needed
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  return (
    <div className="progress-bar custom-tooltip" role="progressbar"
      style={{ width: `${width}%`, ...style }}
      aria-valuenow={progress}
      aria-valuemin="0"
      aria-valuemax="100">
      {label}
      {hoverTooltip && <span className="hover-tooltip">{brokenTooltip ? brokenTooltip : <>{Math.round(progress)}%</>}</span>}
    </div>
  );
};
export default CustomProgressBar