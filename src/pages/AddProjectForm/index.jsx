import React, { useEffect, useState } from 'react'
import AddProjectModal from './add-project'
import AddKeywordsModal from './add-keywords'
import AddCompetitorsModal from './add-competitors'
import AddTeamModal from './add-team'
import LogoSvg from '../../components/logo'
import { getCountriesList } from '../../services/keyword-ranking'
import { useNavigate } from 'react-router-dom'
import StepList from './step-list'

const AddProjectPage = ({ setProjectPageShow, setIsUpdated = () => { }, connection_page, ranking_page, setCountriesList = () => { }, defult_step, ranking_pageData }) => {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState([]);
  const [isMobileActive, setIsMobileActive] = useState('project_modal');
  const [step, setStep] = useState('project_modal');
  const rank_tracker = localStorage.getItem("rank_tracker");
  const table_name = localStorage.getItem('table_name');
  const [countryList, setCountryList] = useState([]);

  useEffect(() => {
    if (table_name && rank_tracker === 'true' && step === 'keyword_modal' || step === 'competitors_modal' || step === 'team_modal') {
      getAllCountries();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table_name, step]);

  const getAllCountries = async () => {
    try {
      const { data, status } = await getCountriesList(atob(table_name));
      if (status === 200) {
        setCountryList(data?.data);
      }
    } catch (error) {

    }
  };

  const handleCloseProjectPage = () => {
    const add_project_status = localStorage.getItem('add_project_status');
    setProjectPageShow(false);
    localStorage.removeItem('ranking_project');
    localStorage.removeItem('project_key');
    if (ranking_pageData) {
      setProjectPageShow(false);
    } else if (add_project_status) {
      setIsUpdated(true);
      navigate(window.location.pathname + `?checkproject=1`)
      setTimeout(() => {
        navigate(window.location.pathname);
      }, 200);
    }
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
        <div className={`col-md-12 col-xl-10 mx-auto ${ranking_pageData ? 'col-xxl-7' : 'col-xxl-8'}`}>
          {ranking_pageData ? <div className='project-flow-title'>
            <h4>Add Location</h4>
          </div> : ''}
          <div className='row'>
            {!ranking_pageData ? <div className='col-md-3'>
              <StepList
                isActive={isActive}
                isMobileActive={isMobileActive}
                setIsMobileActive={setIsMobileActive}
                setIsActive={setIsActive}
                step={step}
                defult_step={defult_step}
              />
            </div> : ''}
            <div className={ranking_pageData ? 'col-md-12' : 'col-md-9'}>
              <div className='modal-inner-body'>
                {step === 'project_modal' && <AddProjectModal setStep={setStep} connection_page={connection_page} ranking_page={ranking_page} setProjectPageShow={setProjectPageShow} setCountriesList={setCountriesList} ranking_pageData={ranking_pageData} />}
                {step === 'keyword_modal' && <AddKeywordsModal setStep={setStep} countryList={countryList} setCountriesList={setCountriesList} setProjectPageShow={setProjectPageShow} />}
                {/* {step === 'competitors_modal' && <AddCompetitorsModal setStep={setStep} countryList={countryList} setProjectPageShow={setProjectPageShow} setCountriesList={setCountriesList} ranking_page={ranking_page} />}
                {step === 'team_modal' && <AddTeamModal setStep={setStep} setCountriesList={setCountriesList} countryList={countryList} setProjectPageShow={setProjectPageShow} />} */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddProjectPage