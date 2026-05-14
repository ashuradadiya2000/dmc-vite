import React, { useEffect, useState } from 'react'
import { FreeSubscription, SubCategoryList } from '../../services/subscription';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { errorToast, isValidHttpUrl, navigateApiCall, safeBtoa } from '../../helper';
import { SAVE_DATE_INFO, USER_TYPE } from '../../redux/constants/actionTypes';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { addProject } from '../../services/projects';
import { PlanIcons } from '../../components/icons/icons';

const QuestionsPage = ({ setShowPlanModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const planInfo = search.get('path_name');
  const [selectPlanItem, setSelectPlanItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const { userInfo } = useSelector((state) => state);
  const [url, setUrl] = useState(null);
  const [projectTitle, setProjectTitle] = useState(null);
  const [titleError, setTitleError] = useState(null);
  const [urlErrors, setUrlErrors] = useState(null);
  const plan_type = localStorage.getItem('plan_type');
  const user_type = localStorage.getItem('user_type');
  const payment_info = localStorage.getItem('payment_info');

  useEffect(() => {
    getCategoryList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const getCategoryList = async () => {
    try {
      var { data, status } = await SubCategoryList();
      if (status == 200) {
        if (data?.data?.length > 0) {
          if (plan_type) {
            const filterData = data?.data?.find(el => el?.id === parseInt(plan_type));
            setSelectPlanItem(filterData);
          }
        }
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const handleAddProject = async () => {
    try {
      if (projectTitle === '' || projectTitle === null || projectTitle === undefined) {
        setTitleError('Please fill this required field!');
        return;
      }
      if (url && !isValidHttpUrl(url)) {
        setUrlErrors('Please enter a valid domain (e.g., https://example.com)');
        return;
      } else {
        setUrlErrors('');
      }
      if (projectTitle) {
        dispatch({ type: SAVE_DATE_INFO, payload: { custom: false, customlist: [], start: null, end: null, selected: false } });
        let payload = {
          title: projectTitle?.trim()?.replace(/\s+/g, ' '),
          url: url ? url?.replace(/\/+$/, '')?.toLowerCase() : null,
        };
        const { data, status } = await addProject(payload);
        if (status === 200) {
          localStorage.setItem('table_name', btoa(data?.data?.id));
          localStorage.setItem('project_title', safeBtoa(data?.data?.title));
          localStorage.setItem('new_project_setup', true);
          if (data?.data?.url) {
            localStorage.setItem('project_name', btoa(data?.data?.url));
            localStorage.removeItem('project_url');
          } else {
            localStorage.setItem('project_url', false);
          }
          if (payment_info) {
            localStorage.setItem('project_modal_off', true)
            setShowPlanModal(false);
            ['isNewUser', 'signup_new', 'signup_email']?.forEach(key => localStorage.removeItem(key));

          } else {
            localStorage.removeItem('payment_info');
          }
          navigate(`/project/${btoa(data?.data?.id)}/connections`);
          navigateApiCall(navigate);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const AddFreeSubscription = async () => {
    try {
      if (projectTitle === '' || projectTitle === null || projectTitle === undefined) {
        setTitleError('Please fill this required field!');
        return;
      }
      if (url && !isValidHttpUrl(url)) {
        setUrlErrors('Please enter a valid domain (e.g., https://example.com)');
        return;
      } else {
        setUrlErrors('');
      }
      setLoading(true);
      if (projectTitle && user_type && (plan_type || selectPlanItem?.id)) {
        const payload = {
          email: userInfo?.userInfo?.email,
          subCatId: selectPlanItem?.id ?? plan_type,
          subType: user_type,
          pagePath: planInfo ?? ''
        };
        const { data, status } = await FreeSubscription(payload);
        if (status === 200) {
          await handleAddProject();
          dispatch({ type: USER_TYPE, payload: user_type });
          toast.success(data?.message);
          localStorage.setItem('new_project_setup', true);
          const setFeatures = (features) => {
            features.forEach(feature => localStorage.setItem(feature, true));
          };
          if (selectPlanItem?.default_name === 'seo') {
            setFeatures(['teams', 'rank_tracker', 'backlink_expiry', 'ga_or_gsc', 'website_audit']);
          } else if (selectPlanItem?.default_name === 'social_and_ads') {
            setFeatures(['teams', 'ga_or_gsc', 'paid_ads', 'social_media_profiles']);
          } else if (selectPlanItem?.default_name === 'digital') {
            setFeatures(['teams', 'rank_tracker', 'backlink_expiry', 'ga_or_gsc', 'website_audit', 'paid_ads', 'social_media_profiles']);
          }
          localStorage.setItem('project_modal_off', true)
          setShowPlanModal(false);
          ['isNewUser', 'signup_new', 'signup_email']?.forEach(key => localStorage.removeItem(key));
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const handleKeyDown = (e) => {
    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();
      const selectionStart = e.target.selectionStart;
      const selectionEnd = e.target.selectionEnd;
      const currentValue = url;
      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setUrl('');
      } else if (selectionStart !== selectionEnd) {
        const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
        setUrl(updatedValue);
      } else if (selectionStart > 0) {
        const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
        setUrl(updatedValue);
      }
    }
  };

  const handleInputChange = (e) => {
    let value = e.target.value?.trimStart();
    if (!value) {
      setUrl('');
      return;
    }
    if (!value.startsWith('https://') && !value.startsWith('http://')) {
      value = 'https://' + value;
    }
    setUrl(value);
  };

  return (
    <>
      <div className='questions-screen-block'>
        <div className='title-dec-block'>
          <h1><strong>Welcome to DM Cockpit</strong> <br />Let's Build Your First Project!</h1>
          <p>Let’s gather some basic info to personalize your experience.</p>
        </div>
        <div className='questions-input-block'>
          <div className='form-group'>
            <label className="form-label">Project Name <span className="text-danger">*</span> </label>
            <input
              name="title"
              className='form-control'
              type='text'
              placeholder='What’s your project called?'
              value={projectTitle?.trimStart() ?? ''}
              onChange={(e) => setProjectTitle(e.target.value)}
            />
            {titleError && (<small className="text-danger">{titleError}</small>)}
          </div>
          <div className='form-group'>
            <label className="form-label" htmlFor="url">Website URL</label>
            <input
              type="text"
              className="form-control"
              id="url"
              placeholder="Have a website? Drop the link here!"
              name="url"
              value={url ?? ''}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
            />
            {urlErrors && (<small className="text-danger">{urlErrors}</small>)}
          </div>
          {payment_info ?
            <button className='btn btn-green' disabled={loading} onClick={handleAddProject}>Create My Project {loading ? <Spinner className="ms-2" size='sm' /> : <PlanIcons />}</button> : <button className='btn btn-green' disabled={loading} onClick={AddFreeSubscription}>Create My Project {loading ? <Spinner className="ms-2" size='sm' /> : <PlanIcons />}</button>
          }
        </div>
      </div>
    </>
  )
}

export default QuestionsPage
