import React, { useState } from 'react'
import StepList from './step-list'
import LogoSvg from '../../../../components/logo';
import SelectLocation from './select-location';
import SelectUrl from './select-url';
import FinalKeywordTable from './final-keyword-table';

const SeoConnectionPage = ({ setConnectionModalShow }) => {
  const [isActive, setIsActive] = useState([]);
  const [isMobileActive, setIsMobileActive] = useState('select_location');
  const [step, setStep] = useState('select_location');

  const handleCloseProjectPage = () => {
    setConnectionModalShow(false);
  }
  return (
    <>
      <div className='logo-breadcrumb-block'>
        <LogoSvg />
        <div className="breadcrumb">
          <li style={{ cursor: 'pointer' }} onClick={handleCloseProjectPage}><i className="ri-arrow-left-s-line"></i>Back to Dashboard</li>
        </div>
      </div>
      <div className='row project-card-item'>
        <div className={`col-md-12 col-xl-10 mx-auto col-xxl-8`}>
          <div className='row'>
            <div className='col-md-3'>
              <StepList
                isActive={isActive}
                isMobileActive={isMobileActive}
                setIsMobileActive={setIsMobileActive}
                setIsActive={setIsActive}
                step={step}
              />
            </div>
            <div className='col-md-9'>
              <div className='modal-inner-body'>
                {step === 'select_location' && <SelectLocation setStep={setStep} />}
                {step === 'select_urls' && <SelectUrl setStep={setStep} />}
                {step === 'final_selected' && <FinalKeywordTable setStep={setStep} setConnectionModalShow={setConnectionModalShow} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default SeoConnectionPage