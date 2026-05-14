import React, { useEffect, useState } from 'react'
import { isArrayValid } from '../../helper';
import useMediaQuery from '../../helper/useMediaQuery';

const StepList = ({ isActive, isMobileActive, setIsMobileActive, setIsActive, step, defult_step }) => {
  const isMobile = useMediaQuery(768);
  const [stepDetails, setStepDetails] = useState([]);
  const project_url = localStorage.getItem('project_url');
  const stepList = [
    {
      title: 'Add Project details',
      label: "project_modal"
    },
    {
      title: 'Add Keywords',
      label: "keyword_modal"
    },
    // {
    //   title: 'Add Competitors',
    //   label: "competitors_modal"
    // },
    // {
    //   title: 'Add Team',
    //   label: "team_modal"
    // },
    // {
    //   title: 'Complete',
    //   label: "complete_modal"
    // }
  ]
  useEffect(() => {
    if (step) {
      if (isMobile) {
        setIsMobileActive(step);
      } else {
        // const updatedSteps = [...isActive, step];
        const updatedSteps = Array.from(new Set([...isActive, step]));
        setIsActive(updatedSteps);
      }
    } if (project_url === 'false') {
      setStepDetails(stepList);
    } else if (defult_step) {
      setStepDetails(stepList?.filter(step => step?.label === defult_step));
    } else {
      setStepDetails(stepList);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <>
      <ul className={`project-step-list ${stepDetails?.length == 1 ? 'single-step' : ''}`}>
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
