import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { GetCompetitors, addSubmitCompetitor } from '../../../services/keyword-ranking';
import { errorToast, isArrayValid, isValidHttpUrl } from '../../../helper';
import { useParams } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import CompetitorListTable from './tables/competitor-url-table';
import UserAssignProject from './user-assign-project';
import LogoSvg from '../../../components/logo';
import { LimitCard } from '../../../components/icons/icons';
import CountryCard from '../../AddProjectForm/country-card';
import ConnectAdminModal from '../../SubscriptionPlanList/ConnectAdmin-modal';

const AddCompetitorModal = ({ setShowCompetitor, showCompetitor, getCompetitorList, competitorTotalCount, handleCompetitorCount, countryList, setSearchValue, competitor_page, details_page }) => {
  const [competitorurl, setCompetitorurl] = useState(null);
  const [competitorList, setCompetitorList] = useState([]);
  const [competitorLoading, setCompetitorLoading] = useState([]);
  const [alreadyAddUrl, setAlreadyAddUrl] = useState([]);
  const [urlError, setUrlError] = useState(null);
  const [newUrl, setNewUrl] = useState([]);
  const [showDuplicatesUrl, setDuplicatesUrl] = useState(false);
  const { id } = useParams();
  const { role } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [competitorCount, setCompetitorCount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const sub_user_list = localStorage.getItem("sub_user_list");
  const ranking_dashboard = localStorage.getItem("ranking_dashboard");
  const [tagsUrl, setTagsUrl] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editedValue, setEditedValue] = useState('');
  const [exitLimit, setExitLimit] = useState(false);
  const handleConnectClose = () => {
    setExitLimit(false);
    setShowCompetitor(false);
  }
  const [competitorError, setCompetitorError] = useState(null);
  const [updateCompetitorCount, setUpdateCompetitorCount] = useState(false);
  useEffect(() => {
    if (updateCompetitorCount) {
      handleCompetitorCount();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updateCompetitorCount]);

  const handleCloseCompetitor = () => {
    setShowCompetitor(false);
    setCompetitorurl('');
    setUrlError(null);
    setTagsUrl([]);
    localStorage.removeItem('project_key');
  };

  const handleCloseDuplicates = () => {
    setDuplicatesUrl(false);
  };

  const handleSubmit = async () => {
    if (competitor_page) {
      setSearchValue([]);
    }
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
          setCompetitorError(null);
          let payload = {
            // keyword_table_name: atob(id),
            competitors_url: removeFilteredArr,
          };
          const { status, data } = await addSubmitCompetitor(atob(id), payload);
          if (status === 200) {
            if (data?.status === false) {
              toast.error(data?.message);
              setAlreadyAddUrl(data?.data);
              let arr1 = tagsUrl;
              let arr2 = data?.data?.map((item) => item);
              for (var i = arr1.length - 1; i >= 0; i--) {
                for (var j = 0; j < arr2.length; j++) {
                  if (arr1[i] && arr1[i] === arr2[j]) {
                    arr1.splice(i, 1);
                  }
                }
              }
              setNewUrl(arr1);
              setDuplicatesUrl(true);
            } else {
              setCompetitorurl('');
              setUrlError(null);
              setTagsUrl('');
              toast.success(data?.message ?? 'Competitor url created successfully!');
              await handleCompetitorCount();
              if (competitor_page) {
                await getCompetitorList(countryList);
              }
              if (sub_user_list > 0 && details_page && !ranking_dashboard === 'true') {
                setUserModalShow(true);
              }
              await fetchCompetitorsList();
              setShowCompetitor(false);
              localStorage.removeItem("setup_project");
            }
          }
        } else if (details_page) {
          setShowCompetitor(false);
          if (sub_user_list > 0 && details_page) {
            setUserModalShow(true);
          }
        }
      } else {
        setCompetitorError('Please Enter you Competitor');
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

  const handleRemoveDuplicate = async () => {
    try {
      if (newUrl?.length > 0) {
        const removeSlash = newUrl?.map((ele) => {
          return ele?.replace(/\/+$/, '');
        });
        setDeleteLoading(true);
        let payload = {
          // keyword_table_name: atob(id),
          competitors_url: removeSlash,
        };
        const { status, data } = await addSubmitCompetitor(atob(id), payload);
        if (status === 200) {
          toast.success(data?.message);
          handleCloseDuplicates();
          handleCloseCompetitor();
          setCompetitorurl('');
        }
        setDeleteLoading(false);
      } else {
        handleCloseDuplicates();
        handleCloseCompetitor();
        setCompetitorurl('');
      }
    } catch (error) {
      setDeleteLoading(false);
      
    }
  };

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

  const keywordTotal = competitorTotalCount?.compCreatedCount;
  const keywordTotalCount = (keywordTotal * 100) / competitorCount;

  const fetchCompetitorsList = async () => {
    try {
      setCompetitorLoading(true);
      const { data, status } = await GetCompetitors(atob(id));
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

  const handleInputChangeUrl = (e) => {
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

  const handleInputEditChange = (e) => setEditedValue(e.target.value);

  const handleEditClick = (index) => {
    setEditingIndex(index);
    setEditedValue(tagsUrl[index]);
  };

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

  const [step, setStep] = useState('competitors_modal');
  return (
    <>
      <Modal backdropClassName="backdrop-overly" className="project-flow-modal" backdrop="static" keyboard={false} size="xl" show={showCompetitor} onHide={handleCloseCompetitor} centered fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <div className='logo-breadcrumb-block'>
              <LogoSvg />
              <div className="breadcrumb">
                <li style={{ cursor: 'pointer' }} onClick={handleCloseCompetitor}><i className="ri-arrow-left-s-line"></i>Back to Dashboard</li>
              </div>
            </div>
            <div className='row project-card-item'>
              <div className='col-md-12 col-xl-10 col-xxl-7 mx-auto'>
                <div className='project-flow-title'>
                  <h4>Add Competitors</h4>
                </div>
                <div className='modal-inner-body'>
                  {step === 'competitors_modal' && <>
                    <CountryCard
                      countryList={countryList}
                    />
                    <div className='add-card-block'>
                      <div className="row g-3 mb-3">
                        <div className={role === 'super_admin' ? "col-md-12" : "col-md-7"}>
                          <div className="form-group">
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
                                onChange={handleInputChangeUrl}
                                onKeyDown={handleKeyDown}
                                placeholder="https://www.demo.com"
                                rows="9"
                                className="form-control"
                                required
                              />
                            </div>
                            {urlError && <small className="text-danger">{urlError}</small>}
                          </div>
                          {competitorError && <small className="text-danger">{competitorError}</small>}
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
                        getCompetitorList={getCompetitorList}
                        countryList={countryList}
                        setUpdateCompetitorCount={setUpdateCompetitorCount}
                        competitor_page={competitor_page}
                      />
                      <div className="add-card-btn">
                        <button type="submit" disabled={loading} onClick={handleSubmit} className="btn btn-primary">
                          Submit  {loading && <Spinner className="ms-2" size='sm' />}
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
                  }
                </div>
                {/* <div className='row g-3 mb-3'>
                  <div className='col-md-3'>
                    <StepList
                      isActive={isActive}
                      isMobileActive={isMobileActive}
                      setIsMobileActive={setIsMobileActive}
                      setIsActive={setIsActive}
                      step={step}
                      defult_step='competitors_modal'
                    />
                  </div>
                  <div className='col-md-9'>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </>
      </Modal>
      <Modal
        backdropClassName="backdrop-overly"
        className="duplicates-keyword-modal"
        show={showDuplicatesUrl && showCompetitor}
        onHide={handleCloseDuplicates}
        size={'lg'}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Url list contains duplicates </h5>
            <button type="button" className="btn-close" onClick={handleCloseDuplicates}></button>
          </div>
          <div className="modal-body">
            <div className="content-block">
              <p className='mb-2'> Duplicates found: <strong>{alreadyAddUrl?.length}</strong>{' '} </p>
              <ul>
                {isArrayValid(alreadyAddUrl).map((el, i) => {
                  return <li key={i}>{el}</li>;
                })}
              </ul>
              <p>Remove duplicates from the Url list?</p>
            </div>
            <div className="action-btn text-end">
              <button type="submit" onClick={handleRemoveDuplicate} disabled={deleteLoading} className="btn btn-danger btn-sm" > Yes, Remove Duplicates {deleteLoading && <Spinner className="ms-2" size='sm' />}
              </button>

            </div>
          </div>
        </>
      </Modal>
      <UserAssignProject
        setUserModalShow={setUserModalShow}
        userModalShow={userModalShow}
        setShowCompetitor={setShowCompetitor}
        competitor_page={true}
      />
    </>
  )
}

export default AddCompetitorModal