import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { errorToast, isArrayValid, isValidHttpUrl } from '../../../helper';
import { Spinner } from 'react-bootstrap';
import CountryCard from './country-card';
import { LimitCard } from '../../../components/icons/icons';

const AddCompetitorsModal = ({ setStep, countryList, setProjectPageShow, ranking_page, setCountriesList }) => {
  const [competitorurl, setCompetitorurl] = useState(null);
  const [urlError, setUrlError] = useState(null);
  const [competitorCount, setCompetitorCount] = useState(null);
  const [loading, setLoading] = useState(false);
  const sub_user_list = localStorage.getItem("sub_user_list");
  const [showCompetitor, setShowCompetitor] = useState(false);
  const [competitorTotalCount, setCompetitorTotalCount] = useState(null);
  const [tagsUrl, setTagsUrl] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editedValue, setEditedValue] = useState('');
  const [exitLimit, setExitLimit] = useState(false);

  const handleSubmit = async () => {
    try {
      if (tagsUrl?.length > 0) {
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
          if (ranking_page) {
            setCountriesList(true);
          }
          setCompetitorurl('');
          setUrlError(null);
          setTagsUrl('');
          setStep('team_modal');
          setShowCompetitor(false);
        }
      } else {
        setProjectPageShow(false);
        if (ranking_page) {
          setCountriesList(true);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      if (error?.response?.data?.hasLimitOver === true) {
        setExitLimit(true);
        setTimeout(() => {
          setExitLimit(false);
        }, 3000);
      } else {
        errorToast(error);
      }
    }
  };

  const keywordTotal = competitorTotalCount?.compCreatedCount ?? 0;
  const keywordTotalCount = (keywordTotal * 100) / competitorCount;

  const handleInputChange = (e) => {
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
  return (
    <>
      <CountryCard
        countryList={countryList}
      />
      <div className='add-card-block'>
        <div className="row g-3 mb-3">
          <div className="col-md-7">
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
                placeholder="Enter URL"
                rows="9"
                className="form-control"
              />
            </div>
            {urlError && <small className="text-danger">{urlError}</small>}
          </div>
            <div className="col-md-5">
              <div className="total-keyword">
                <div className="progress-bar-text">
                  <p className="mb-0">Added Competitor:</p>
                  <span className="progress-bar-progress">
                    0 / 2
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
        <div className="add-card-btn competitor-action-btn">
          <button className='btn btn-secondary min-100' type="submit" onClick={() => setStep('keyword_modal')}> Go Back </button>
          {sub_user_list > 0 ? <button className='btn btn-secondary btn-sm min-100 ms-auto' onClick={() => setStep('team_modal')}>Skip</button> : ''}
          <button type="submit" disabled={loading} onClick={handleSubmit} className="btn btn-primary">
            {sub_user_list > 0 ? 'Next : Add Team' : 'Submit'}  {loading && <Spinner className="ms-2" size='sm' />}
          </button>
          {exitLimit ? <LimitCard onClose={setExitLimit} /> : ''}
        </div>
      </div>
    </>
  )
}

export default AddCompetitorsModal