import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { CompetitorCount, GetCompetitors, addSubmitCompetitor } from '../../services/keyword-ranking';
import { errorToast, isArrayValid, isValidHttpUrl, navigateApiCall } from '../../helper';
import { Spinner } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import CompetitorListTable from '../KeywordRanking/Competitor/tables/competitor-url-table';
import CountryCard from './country-card';
import { ProjectSubUser } from '../../services/common';
import { LimitCard } from '../../components/icons/icons';
import ConnectAdminModal from '../SubscriptionPlanList/ConnectAdmin-modal';
import { useNavigate } from 'react-router-dom';

const AddCompetitorsModal = ({ setStep, countryList, setProjectPageShow, ranking_page, setCountriesList }) => {
  const navigate = useNavigate()
  const [competitorurl, setCompetitorurl] = useState(null);
  const [competitorList, setCompetitorList] = useState([]);
  const [competitorLoading, setCompetitorLoading] = useState([]);
  const [urlError, setUrlError] = useState(null);
  const { role } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [competitorCount, setCompetitorCount] = useState(null);
  const [loading, setLoading] = useState(false);
  const sub_user_list = localStorage.getItem("sub_user_list");
  const [showCompetitor, setShowCompetitor] = useState(false);
  const [competitorTotalCount, setCompetitorTotalCount] = useState(null);
  const table_name = localStorage.getItem('table_name');
  const [tagsUrl, setTagsUrl] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editedValue, setEditedValue] = useState('');
  const { userPermissions } = useSelector((state) => state?.user);
  const [exitLimit, setExitLimit] = useState(false);
  const connect_setup_project = localStorage.getItem('connect_setup_project');
  useEffect(() => {
    if (table_name) {
      handleCompetitorCount();
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [table_name, showCompetitor]);

  const handleCompetitorCount = async () => {
    try {
      const { status, data } = await CompetitorCount(atob(table_name));
      if (status === 200) {
        setCompetitorTotalCount(data?.data)
      }
    } catch (error) {
      
    }
    setShowCompetitor(true);
  };

  useEffect(() => {
    if (userPermissions?.includes('team_and_users') && userInfo) {
      getSubUser(userInfo?.id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const getSubUser = async (userId) => {
    try {
      if (userId) {
        const { data, status } = await ProjectSubUser(userId, table_name ? atob(table_name) : '');
        if (status === 200) {
          localStorage.setItem("sub_user_list", data?.data?.length);
        }
      }
    } catch (error) {       
      errorToast(error);
    }
  };
  const project_key = localStorage.getItem('project_key');
  const handleSubmit = async () => {
    try {
      if (tagsUrl?.length > 0) {
        // const urlList = competitorurl && competitorurl?.split('\n').filter((ele) => ele !== "https://");
        const removeSlash = tagsUrl && tagsUrl?.map((ele) => {
          return ele?.replace(/\/+$/, '');
        });
        const removeFilteredArr = [...new Set(removeSlash)];
        const invalidUrls = removeFilteredArr.filter((url) => !isValidHttpUrl(url));
        if (invalidUrls?.length > 0) {
          setUrlError('Please enter valid URLs.');
          return;
        }
        if (removeFilteredArr && Array.isArray(removeFilteredArr) && removeFilteredArr?.length > 0) {
          setLoading(true);
          setUrlError(null);
          let payload = {
            competitors_url: removeFilteredArr,
          };
          const { status, data } = await addSubmitCompetitor(atob(table_name), payload);
          if (status === 200) {
            if (ranking_page) {
              setCountriesList(true);
            }
            toast.success(data?.message);
            setCompetitorurl('');
            setUrlError(null);
            await handleCompetitorCount();
            await fetchCompetitorsList();
            setTagsUrl('');
            if (sub_user_list > 0) {
              setStep('team_modal');
            } else {
              if (project_key === 'project_setting_key' || project_key === 'set_up') {
                localStorage.removeItem('project_url');
                setCountriesList(true);
                navigate(window.location.pathname + `?checkproject=1`)
                setTimeout(() => {
                  navigateApiCall(navigate);
                }, 200);
              } else if (connect_setup_project === 'true') {
                navigate(`/project/${table_name}/detail?checkproject=1`)
                setTimeout(() => {
                  navigateApiCall(navigate);
                  localStorage.removeItem('connect_setup_project')
                }, 200);
              } else {
                navigate(`/project/${table_name}/connections?checkproject=1`)
                setTimeout(() => {
                  navigateApiCall(navigate);
                }, 200);
              }
              setProjectPageShow(false);
            }
            setShowCompetitor(false);
          }
        }
      } else {
        if (sub_user_list > 0) {
          setStep('team_modal');
        } else {
          if (project_key === 'project_setting_key' || project_key === 'set_up') {
            setCountriesList(true);
            localStorage.removeItem('project_url');
            navigate(window.location.pathname + `?checkproject=1`)
            setTimeout(() => {
              navigateApiCall(navigate);
            }, 200);
          } if (connect_setup_project === 'true') {
            navigate(`/project/${table_name}/detail?checkproject=1`)
            setTimeout(() => {
              navigateApiCall(navigate);
              localStorage.removeItem('connect_setup_project')
            }, 200);
          } else {
            navigate(`/project/${table_name}/connections?checkproject=1`)
            setTimeout(() => {
              navigateApiCall(navigate);
            }, 200);
          }
          setProjectPageShow(false);
        }
        if (ranking_page) {
          setCountriesList(true);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      if (error?.response?.data?.hasLimitOver === true) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(error);
      }
    }
  };
  const handleConnectClose = () => setExitLimit(false);
  useEffect(() => {
    if (role !== "super_admin") {
      const userSubDetails = userInfo && userInfo?.user_sub_details;
      if (Array.isArray(userSubDetails)) {
        userSubDetails && userSubDetails?.some((item) => {
          if (item?.subscription_json) {
            const subscription = JSON.parse(item?.subscription_json);
            const userlist = subscription?.subscription_feature;
            if (userlist && userlist?.length > 0 && Array.isArray(userlist)) {
              for (const item of userlist) {
                if (Array.isArray(item?.feature_items)) {
                  for (const feature of item?.feature_items) {
                    if (feature?.default_label === "competitor_tracking") {
                      return setCompetitorCount(feature?.value);
                    }
                  }
                }
              }
            }
          }
          return false;
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const keywordTotal = competitorTotalCount?.compCreatedCount ?? 0;
  const keywordTotalCount = (keywordTotal * 100) / competitorCount;

  const fetchCompetitorsList = async () => {
    try {
      setCompetitorLoading(true);
      const { data, status } = await GetCompetitors(atob(table_name));
      if (status === 200) {
        setCompetitorList(data?.data);
      }
      setCompetitorLoading(false);
    } catch (error) {
      setCompetitorLoading(false);       
      errorToast(error);
    }
  };

  useEffect(() => {
    if (showCompetitor) {
      fetchCompetitorsList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCompetitor]);

  const handleInputChange = (e) => {
    let value = e.target.value.trim();
    value = value.replace(/\s+/g, '');
    value = value.replace(/^:\/\//, '');
    value = value.replace(/^(https?:\/\/)(https?:\/\/)*/i, '$1');
    if (!/^https?:\/\//i.test(value)) {
      value = 'https://' + value;
    }
    if (!value || value === 'https://' || value === 'http://') {
      value = 'https://';
    }

    setCompetitorurl(value);
  };

  const addTag = (value) => {
    if (value.trim() && !tagsUrl.includes(value)) {
      setTagsUrl((prevTags) => [...prevTags, value.trim()]);
      setCompetitorurl('');
    }
  };

  const handleFocusOut = (e) => addTag(e.target.value);

  const handleKeyDown = (e) => {
    const selectionStart = e.target.selectionStart;
    const selectionEnd = e.target.selectionEnd;
    const currentValue = competitorurl;

    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();

      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setCompetitorurl('');
      } else if (selectionStart !== selectionEnd) {
        const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
        setCompetitorurl(updatedValue);
      } else if (selectionStart > 0) {
        const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
        setCompetitorurl(updatedValue);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      addTag(competitorurl);
    }
  };


  const handleEditClick = (index) => {
    setEditingIndex(index);
    setEditedValue(tagsUrl[index]);
  };

  const handleInputEditChange = (e) => setEditedValue(e.target.value);

  const handleInputBlur = () => {
    if (editedValue.trim()) {
      setTagsUrl((prevTags) => prevTags.map((tag, idx) => (idx === editingIndex ? editedValue.trim() : tag)));
    } else {
      removeTag(editingIndex);
    }
    setEditingIndex(null);
    setEditedValue('');
  };

  const handleKeyEditDown = (e) => {
    if (e.key === 'Enter') {
      handleInputBlur();
    }
  };

  const removeTag = (index) => {
    setTagsUrl((prevTags) => prevTags.filter((_, idx) => idx !== index));
  };
  return (
    <>
      <CountryCard
        countryList={countryList}
      />
      <div className='add-card-block'>
        <div className="row g-3 mb-3">
          <div className={role === 'super_admin' ? "col-md-12" : "col-md-7"}>
            <div className="competitor-url">
              <ul className="tag-lists">
                {isArrayValid(tagsUrl)?.map((el, index) => (
                  <li key={index}>
                    {editingIndex === index ? (
                      <input
                        type="text"
                        value={editedValue}
                        onChange={handleInputEditChange}
                        onBlur={handleInputBlur}
                        onKeyDown={handleKeyEditDown}
                        autoFocus
                        className="edit-input"
                      />
                    ) : (
                      <>
                        <span className="tag-url">
                          {el}
                          <span className="close" onClick={() => removeTag(index)}>&times;</span>
                        </span>
                        <span className="edit" onClick={() => handleEditClick(index)}>
                          <i className="ri-pencil-fill"></i>
                        </span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <textarea
                value={competitorurl}
                onBlur={handleFocusOut}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="https://www.demo.com"
                rows="9"
                className="form-control"
              />
            </div>
            {urlError && <small className="text-danger">{urlError}</small>}
          </div>
          {role !== 'super_admin' &&
            <div className="col-md-5">
              <div className="total-keyword">
                <div className="progress-bar-text">
                  <p className="mb-0">Added Competitor:</p>
                  <span className="progress-bar-progress">
                    {keywordTotal} / {competitorCount ? competitorCount : 0}
                  </span>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar positive"
                    role="progressbar"
                    style={{ width: `${keywordTotalCount}%` }}
                    aria-valuenow={keywordTotalCount}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            </div>
          }
        </div>
        <CompetitorListTable
          data={competitorList}
          fetchCompetitorsList={fetchCompetitorsList}
          competitorLoading={competitorLoading}
          setShowCompetitor={setShowCompetitor}
          countryList={countryList}
          ranking_step={true}
        />
        <div className="add-card-btn competitor-action-btn">
          <button className='btn btn-secondary min-100' type="submit" onClick={() => setStep('keyword_modal')}> Go Back </button>
          {sub_user_list > 0 ? <button className='btn btn-secondary btn-sm min-100 ms-auto' onClick={() => setStep('team_modal')}>Skip</button> : <button className='btn btn-secondary btn-sm min-100 ms-auto' onClick={handleSubmit}>Cancel</button>}
          <button type="submit" disabled={loading} onClick={handleSubmit} className="btn btn-primary">
            {sub_user_list > 0 ? 'Next : Add Team' : 'Submit'}  {loading && <Spinner className="ms-2" size='sm' />}
          </button>
          {userInfo?.parent_id ?
            <ConnectAdminModal
              show={exitLimit}
              onHide={handleConnectClose}
            /> :
            exitLimit ? <LimitCard onClose={setExitLimit} /> : ''
          }
        </div>
      </div>
    </>
  )
}

export default AddCompetitorsModal