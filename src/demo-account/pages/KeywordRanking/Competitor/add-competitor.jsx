import React, { useEffect, useState } from 'react'
import { isArrayValid } from '../../../../helper';
import { Modal } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import CompetitorListTable from './tables/competitor-url-table';
import LogoSvg from '../../../../components/logo';
import CountryCard from '../../AddProjectForm/country-card';
import { countryData } from '../data';
import { userProfileData } from '../../ProfileManagements/data';

const AddCompetitorModal = ({ setShowCompetitor, showCompetitor, getCompetitorList, competitorTotalCount, handleCompetitorCount, competitor_page }) => {
  const [competitorurl, setCompetitorurl] = useState(null);
  const [competitorList, setCompetitorList] = useState([]);
  const [competitorLoading, setCompetitorLoading] = useState([]);
  const [urlError, setUrlError] = useState(null);
  const [competitorCount, setCompetitorCount] = useState(null);
  const [tagsUrl, setTagsUrl] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editedValue, setEditedValue] = useState('');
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


  useEffect(() => {
    const userSubDetails = userProfileData?.user_sub_details;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const keywordTotal = competitorTotalCount?.compCreatedCount;
  const keywordTotalCount = (keywordTotal * 100) / competitorCount;

  const handleInputChangeUrl = (e) => {
    const value = e.target.value.trim();
    if (value) {
      setCompetitorurl(value.startsWith('http://') || value.startsWith('https://') ? value : `https://${value}`);
    } else {
      setCompetitorurl('');
    }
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
                    <CountryCard countryList={countryData} />
                    <div className='add-card-block'>
                      <div className="row g-3 mb-3">
                        <div className='col-md-7'>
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
                        </div>
                          <div className="col-md-5">
                            <div className="total-keyword">
                              <div className="progress-bar-text">
                                <p className="mb-0">Added Competitor:</p>
                                <span className="progress-bar-progress">
                                  0/2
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
                      </div>
                      <CompetitorListTable
                        data={competitorList}
                        competitorLoading={competitorLoading}
                        setShowCompetitor={setShowCompetitor}
                        getCompetitorList={getCompetitorList}
                        countryList={countryData}
                        setUpdateCompetitorCount={setUpdateCompetitorCount}
                        competitor_page={competitor_page}
                      />
                      <div className="add-card-btn">
                        <button type="submit" className="btn btn-primary">
                          Submit
                        </button>
                      </div>
                    </div>
                  </>
                  }
                </div>
              </div>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default AddCompetitorModal