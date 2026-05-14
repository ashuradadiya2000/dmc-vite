import React, { useEffect, useState } from 'react'
import useMediaQuery from '../../../../helper/useMediaQuery';
import { isArrayValid } from '../../../../helper';

const StepList = ({ isActive, isMobileActive, setIsMobileActive, setIsActive, step }) => {
  const isMobile = useMediaQuery(768);
  const [stepDetails, setStepDetails] = useState([]);
  const stepList = [
    {
      title: 'Select Location',
      label: "select_location"
    },
    {
      title: 'Select URLs To Check',
      label: "select_urls"
    },
    {
      title: 'Final Selected',
      label: "final_selected"
    },
  ]
  useEffect(() => {
    if (step) {
      if (isMobile) {
        setIsMobileActive(step);
      } else {
        const updatedSteps = Array.from(new Set([...isActive, step]));
        setIsActive(updatedSteps);
      }
    }
    setStepDetails(stepList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <>
      <ul className={`project-step-list`}>
        {isArrayValid(stepDetails)?.map((item, index) => {
          const is_Active = isActive && isActive?.includes(item?.label);
          const itemClass = isMobile ? (isMobileActive === item?.label ? 'active' : '') : (is_Active ? 'active' : '');
          return (
            <li key={index} className={itemClass}>
              <span>{index + 1}.</span>
              <div className='step-title'>{item?.title}</div>
            </li>
          );
        })}
      </ul>
    </>
  )
}

export default StepList
