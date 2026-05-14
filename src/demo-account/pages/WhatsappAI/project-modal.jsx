import React, { useEffect, useState } from 'react'
import { isArrayValid, LoadingMessage } from '../../../helper';
import { Form, OverlayTrigger, Tooltip } from 'react-bootstrap';
import PageTopheader from '../../../components/connection-card/top-header';
import { AnalyticsIcons, DMCLogo, FacebookWhiteIcons, FBMetaAdsIcons, GoogleAdsBigIcons, GoogleAdsIcons, GoogleAnalyticsIcons, GoogleConsoleIcons, InstagramWhiteIcons, LinkedinWhiteIcons, MetaAdsBigIcons, ScannerIcons } from '../../../components/icons/icons';
import { useNavigate } from 'react-router-dom';
import { wpProjectList } from './data';
import PhoneInputBox from '../../../components/phone-number';

const ProjectModal = () => {
  const navigate = useNavigate();
  const [project, setProject] = useState([]);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [defultProjects, setDefultProjects] = useState([]);
  const chatbot_project_limit = localStorage.getItem("chatbot_project_limit");
  const [selectedProjectError, setSelectedProjectError] = useState("");
  const [userLimit, setUserLimit] = useState(5);
  const [validationError, setValidationError] = useState('');
  const [numberError, setNumberError] = useState(false);
  const [dublicateNumber, setDublicateNumber] = useState('');
  const [dublicateNumberError, setDublicateNumberError] = useState([]);
  const [wpMessageLimit, setWpMessageLimit] = useState('');

  useEffect(() => {
    const arrList = isArrayValid(wpProjectList)?.map(item => ({
      project_id: item?.id,
      ...item
    }));
    setProject(arrList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCheckboxChange = (projectId) => {
    setSelectedProjects(prevSelectedProjects => {
      const isSelected = prevSelectedProjects.some(
        proj => proj?.project_id === projectId
      );

      if (isSelected) {
        return prevSelectedProjects.filter(
          proj => proj?.project_id !== projectId
        );
      } else {
        const projectToAdd = filteredProjects.find(
          proj => proj?.project_id === projectId
        );
        const updatedProject = {
          ...projectToAdd,
          numbers: projectToAdd?.numbers?.length
            ? projectToAdd?.numbers
            : [{ phone_code: '', phone: '' }]
        };
        return [...prevSelectedProjects, updatedProject];
      }
    });
  };

  const isProjectSelected = (projectId) => selectedProjects?.some(
    proj => proj?.project_id === projectId
  );

  const filteredProjects = project?.filter(item =>
    item?.title?.match(new RegExp(searchValue, 'i'))
  );

  const normalizePhoneNumber = (phone) => {
    return phone.replace(/\D/g, '');
  };
  const validateUniqueNumbers = (projects) => {
    const phoneSet = new Set();
    const errors = {};
    projects?.forEach((project, projectIndex) => {
      project?.numbers?.forEach((number, numberIndex) => {
        const normalizedPhone = normalizePhoneNumber(number.phone);
        const phoneKey = `${number.phone_code}-${normalizedPhone}`;

        if (phoneSet.has(phoneKey)) {
          if (!errors[projectIndex]) {
            errors[projectIndex] = { numbers: [] };
          }
          errors[projectIndex].numbers[numberIndex] = 'Duplicate phone number';
        } else {
          phoneSet.add(phoneKey);
        }
      });
    });

    return errors;
  };
  const handleChangeFields = (e, item) => {
    const { name, value } = e.target;
    setSelectedProjects(prevValues =>
      prevValues?.map(project =>
        project?.id === item?.id ? { ...project, [name]: value.replace(/[^0-9]/g, '') } : project
      )
    );
  };

  const domainName = window.location.hostname;

  const appendNumberOption = (projectIndex) => {
    setSelectedProjects(prevSelectedProjects => {
      const updatedProjects = [...prevSelectedProjects];
      const project = updatedProjects[projectIndex];
      if (project) {
        const updatedNumbers = [...project.numbers, { phone_code: '', phone: '' }];
        updatedProjects[projectIndex] = { ...project, numbers: updatedNumbers };
        return updatedProjects;
      }
      return prevSelectedProjects;
    });
  };

  const handleDeleteButton = (numberIndex, projectIndex) => {
    setSelectedProjects(prevSelectedProjects => {
      const updatedProjects = [...prevSelectedProjects];
      const project = updatedProjects[projectIndex];
      if (project) {
        const updatedNumbers = project.numbers.filter((_, i) => i !== numberIndex);
        updatedProjects[projectIndex] = { ...project, numbers: updatedNumbers };
        return updatedProjects;
      }
      return prevSelectedProjects;
    });
  };

  const handlePhoneChange = (value, data, event, formattedValue, numberIndex, projectIndex) => {
    setSelectedProjects(prevSelectedProjects => {
      const updatedProjects = [...prevSelectedProjects];
      const project = updatedProjects[projectIndex];
      const updatedNumbers = [...project?.numbers];
      const isDuplicate = updatedNumbers.some((number, idx) =>
        idx !== numberIndex && number.phone === formattedValue && number.phone_code === data.dialCode
      );
      if (isDuplicate) {
        setValidationError(prevErrors => ({
          ...prevErrors,
          [projectIndex]: "This phone number already exists."
        }));
        setNumberError(true);
      } else {
        setValidationError(prevErrors => ({
          ...prevErrors,
          [projectIndex]: ""
        }));
        setNumberError(false);
        updatedNumbers[numberIndex] = {
          phone_code: data.dialCode,
          phone: formattedValue
        };
        updatedProjects[projectIndex] = { ...project, numbers: updatedNumbers };
      }
      return updatedProjects;
    });
  };
  useEffect(() => {
    setWpMessageLimit({
      "name": "Free Trial",
      "totalMsg": 10,
      "totalReachedMsg": 0
  });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ProjectStore = async () => {
    try {
      let error = {};
      selectedProjects?.forEach((project) => {
        const projectErrors = {
          assign_message: null,
          numbers: []
        };
        if (!project?.assign_message && !project?.user_id) {
          projectErrors.assign_message = 'Please enter the message limit.';
        }
        if (Array.isArray(project?.numbers)) {
          project?.numbers.forEach((number, index) => {
            const numberErrors = {};
            if (!number?.phone && !number?.phone_code) {
              numberErrors.phone = 'Phone number is required.';
            }
            if (Object.keys(numberErrors).length > 0) {
              projectErrors.numbers[index] = numberErrors;
            }
          });
          projectErrors.numbers = projectErrors.numbers.filter(errors => Object.keys(errors).length > 0);
        }
        if (projectErrors.assign_message || projectErrors.numbers.length > 0) {
          error[project?.id] = projectErrors;
        }
      });
      setSelectedProjectError(error);
      const duplicateNumber = validateUniqueNumbers(selectedProjects);
      setDublicateNumber(duplicateNumber);
      if (Object.keys(error).length === 0 && Object.keys(duplicateNumber).length === 0) {
        const phoneByProject = selectedProjects?.reduce((acc, item) => {
          if (Array.isArray(item?.numbers) && item?.numbers.length > 0) {
            const phoneArr = item.numbers.map(number => {
              const countryCode = number?.phone_code?.replace(/[^\d]/g, '');
              const phoneWithCode = number?.phone?.replace(/[^0-9]/g, '');
              const phoneWithoutCode = phoneWithCode.replace(new RegExp(`^${countryCode}`), '');
              return `${countryCode}-${phoneWithoutCode}`;
            }).join(',');
            acc[item.project_id] = phoneArr;
          }
          return acc;
        }, {});
        const projectPayload = selectedProjects?.map(project => ({
          projectId: project?.project_id,
          assignMessage: parseInt(project?.assign_message),
          numbers: phoneByProject[project?.project_id] ? `,${phoneByProject[project?.project_id]},` : ''
        }));
        setSelectedProjects([]);
        setValidationError('');
        setDublicateNumber('');
        setSelectedProjectError('');
        navigate(`/demo/chatbot-project`);
      }
    } catch (error) {
    }
  };
  return (
    <>
      <div className='chatbot-wrapper'>
        <PageTopheader
          pageUrlName="chatbot"
          bgColor="53.9deg, #FFC9F4 3.53%, #BAE5FF 85.29%"
          pageName={<><h5><DMCLogo /><strong>DM</strong>Captain</h5>
            <div className='wp-barcode-scaner dropdown'>
              <button className="scaner-btn" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">
                {domainName === 'online.dmcockpit.com' ? <img src={require("../../../assets/images/online-wp-barcode.jpeg")} alt="" /> : <img src={require("../../../assets/images/dev-wp-barcode.jpeg")} alt="" />}
              </button>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                <div className='bar-code-block'>
                  <span>No message? Scan me now</span>
                  {domainName === 'online.dmcockpit.com' ? <a href='https://wa.me/919321707454?text=Hi' target='_blank' rel="noreferrer"><img src={require("../../../assets/images/online-wp-barcode.jpeg")} alt="" /></a> : <a href='https://wa.me/917021128864?text=Hi' target='_blank' rel="noreferrer"><img src={require("../../../assets/images/dev-wp-barcode.jpeg")} alt="" /></a>}
                </div>
              </ul>
            </div>
          </>
          }
        />
      </div>
      <div className='row g-3 g-xl-4'>
        <div className='col-lg-6'>
          <div className='project-list-block'>
            <div className='card-header'>PROJECT LIST</div>
            <div className='project-searchbar'>
              <input
                className="form-control search-input"
                type="search"
                placeholder="Search Project..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>
            <div className='card-body'>
              {loading ? <LoadingMessage /> :
                <ul>
                  {filteredProjects?.length > 0 ? <>
                    {isArrayValid(filteredProjects)?.map((item, i) => {
                      const statusDeactive = item?.is_active === 1 && item?.fbInsight == 0 && item?.googleAds == 0 && item?.googleAnalytics == 0 && item?.gsc == 0 && item?.instagram == 0 && item?.linkedIn == 0 && item?.metaAds == 0
                      const statusActive = item?.is_active === 1 && item?.fbInsight == 1 || item?.googleAds == 1 || item?.googleAnalytics == 1 || item?.gsc == 1 || item?.instagram == 1 || item?.linkedIn == 1 || item?.metaAds == 1
                      const isDisabled = defultProjects?.some(el => el?.project_id === item?.id) || item?.is_active === 0 || (item?.is_active === 1 && statusDeactive);
                      return (
                        <li key={i}>
                          {statusDeactive ? <OverlayTrigger
                            key="tooltip"
                            overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">You a select any one connection.</Tooltip>}
                          >
                            <span>
                              <Form.Check
                                label={item?.title}
                                name={item?.id.toString()}
                                type="checkbox"
                                id={item?.id}
                                checked={isProjectSelected(item?.id)}
                                onChange={() => handleCheckboxChange(item?.id)}
                                disabled={isDisabled}
                              />
                            </span>
                          </OverlayTrigger> :
                            <Form.Check
                              label={item?.title}
                              name={item?.id.toString()}
                              type="checkbox"
                              id={item?.id}
                              checked={isProjectSelected(item?.id)}
                              onChange={() => handleCheckboxChange(item?.id)}
                              disabled={isDisabled}
                            />}
                          {item?.is_active === 0 ? 'Deactive' :
                            <div className='icons-list'>
                              {statusActive ?
                                <>
                                  {item?.googleAds ? <GoogleAdsBigIcons /> : <GoogleAdsIcons />}
                                  {item?.googleAnalytics ? <GoogleAnalyticsIcons /> : <AnalyticsIcons />}
                                  {item?.gsc ? <img src={require('../../../assets/images/social-media-icons/gsc.png')} alt="GSC" title="GSC" /> : <GoogleConsoleIcons />}
                                  {item?.metaAds ? <MetaAdsBigIcons /> : <FBMetaAdsIcons />}
                                  {item?.fbInsight ? <img src={require('../../../assets/images/facebook.png')} alt="Facebook" title="Facebook" /> : <FacebookWhiteIcons />}
                                  {item?.instagram ? <img src={require('../../../assets/images/social-media-icons/instagram.png')} alt="Instagram" title="Instagram" /> : <InstagramWhiteIcons />}
                                  {item?.linkedIn ? <img src={require('../../../assets/images/social-media-icons/linkedine.png')} alt="LinkedIn" title="LinkedIn" /> : <LinkedinWhiteIcons />}
                                </>
                                : statusDeactive &&
                                <>
                                  <GoogleAdsIcons />
                                  <AnalyticsIcons />
                                  <GoogleConsoleIcons />
                                  <FBMetaAdsIcons />
                                  <FacebookWhiteIcons />
                                  <InstagramWhiteIcons />
                                  <LinkedinWhiteIcons />
                                </>
                              }
                            </div>
                          }
                        </li>
                      );
                    })}
                  </> : <div className='nodata-title'>No results found</div>}
                </ul>}
            </div>
          </div>
        </div>
        <div className='col-lg-6'>
          <div className='selected-project-block'>
            <div className='selected-project-list'>
              <div className='card-header'>SELECTED PROJECTS <span>Assign Message Limit: <strong>{wpMessageLimit ? wpMessageLimit?.totalReachedMsg + '/' + wpMessageLimit?.totalMsg : 0}</strong></span></div>
              <div className='card-body'>
                <ul>
                  {isArrayValid(selectedProjects)?.map((item, i) => {
                    const oldProjects = defultProjects?.some(el => el?.project_id === item?.project_id);
                    return (
                      <li key={i}>
                        <span className='count-block'>{i + 1}</span>{item?.title}
                        <div className={`phone-number-block ${oldProjects ? 'defult-project' : ''}`}>
                          {isArrayValid(item?.numbers)?.map((el, index) => (
                            <div className='form-group' key={index}>
                              <div className='inner-input-block'>
                                <PhoneInputBox
                                  placeholder="Enter Phone number"
                                  value={el?.phone ?? ''}
                                  onChange={(value, data, event, formattedValue) =>
                                    handlePhoneChange(value, data, event, formattedValue, index, i)
                                  }
                                  disabled={oldProjects}
                                />
                                {!oldProjects && <>
                                  {item?.numbers?.length - 1 === index && item?.numbers?.length < userLimit && (
                                    <span className="add-btn" onClick={() => appendNumberOption(i)}>
                                      <i className="ri-add-circle-line"></i>
                                    </span>
                                  )}
                                  {item?.numbers?.length > 1 && (
                                    <span className="delete-btn" onClick={() => handleDeleteButton(index, i)}>
                                      <i className="ri-delete-bin-5-line"></i>
                                    </span>
                                  )}
                                </>}
                              </div>
                              {validationError[i] ? (
                                <small className="text-danger">{validationError[i]}</small>
                              ) : selectedProjectError[item?.id]?.numbers ? (
                                <small className="text-danger">{selectedProjectError[item?.id]?.numbers[index]?.phone}</small>
                              ) : dublicateNumber[i]?.numbers && <small className="text-danger">{dublicateNumber[i]?.numbers[index]}</small>}
                            </div>
                          ))}
                        </div>
                        <div className='form-group'>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Message Limit"
                            value={item?.assign_message ?? ""}
                            name="assign_message"
                            onChange={(e) => handleChangeFields(e, item)}
                            disabled={oldProjects}
                          />
                          {selectedProjectError[item?.id]?.assign_message && (
                            <small className="text-danger">{selectedProjectError[item?.id]?.assign_message}</small>
                          )}
                        </div>
                      </li>
                    );
                  })}
                  {dublicateNumberError?.length > 0 && <li style={{display:'block',textAlign:'center'}}><small className="text-danger">{isArrayValid(dublicateNumberError)?.map(item => item)}</small></li>}
                </ul>
              </div>
            </div>
            <div className='action-block'>
              <button className='btn btn-secondary btn-sm' disabled={chatbot_project_limit} onClick={() => navigate(`/demo/chatbot-project`)}>Cancel</button>
              <button className='btn btn-green' onClick={ProjectStore}> Proceed </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProjectModal
