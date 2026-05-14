import React, { useState } from 'react'
import SearchSelect from '../../components/select';
import { AuditProjectCrawling } from '../../services/website-audit';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { LimitCard } from '../../components/icons/icons';
import { useSelector } from 'react-redux';
import ConnectAdminModal from '../SubscriptionPlanList/ConnectAdmin-modal';
import { errorToast, isValidHttpUrl, socialMediaNotExcluded } from '../../helper';

const AuditCrawlingPopup = ({ projectItem, setShow, audit_page, audit_user_page, AuditProjectDetails, recrawlStatus, connectionPage, setIsUpdated = () => { } }) => {
  let { id } = useParams();
  const navigate = useNavigate();
  const selected_limit = localStorage.getItem("selected_limit");
  const project_crawl_count = localStorage.getItem('project_crawl_count') ?? 0;
  const [limitValue, setLimitValue] = useState(JSON.parse(selected_limit) ?? { value: '100', label: '100' });
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState("");
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const project_id = localStorage.getItem('table_name') && atob(localStorage.getItem('table_name'));
  const [exitLimit, setExitLimit] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const handleConnectClose = () => {
    setExitLimit(false);
    setShow(false);
  }

  const [urlError, setUrlError] = useState("");

  const AuditCrawling = async () => {
    let projectIdToUse;
    if (project_id) {
      projectIdToUse = project_id;
    } else if (projectItem) {
      projectIdToUse = projectItem?.id;
    } else {
      projectIdToUse = atob(id);
    }
    try {
      const urlToAppend = project_name || projectItem?.url || url;
      if (!limitValue?.value?.length) {
        toast.error('Please Select page limit');
        return;
      }
      if (urlToAppend) {
        if (isValidHttpUrl(urlToAppend)) {
          if (socialMediaNotExcluded(urlToAppend)) {
            setUrlError(`This Crawling Restrictions Are For Social Media Links To Be Crawled In Website Audit ${urlToAppend}.`);
            return;
          } else {
            setUrlError('');
          }
        } else {
          setUrlError('Oops! The URL you entered is invalid.');
          return;
        }
      } else {
        setUrlError('Please enter a URL');
        return;
      }
      setLoading(true);
      const formData = new FormData();
      formData.append('url', urlToAppend);
      const isReCrawl = projectItem?.seo_status == 4 ? 0 : recrawlStatus ? 1 : audit_page ? 0 : 0;
      formData.append('is_re_crawl', isReCrawl);
      formData.append('max_crawl_pages', limitValue.value);
      const { data, status } = await AuditProjectCrawling(projectIdToUse, formData);
      if (status === 200) {
        localStorage.setItem("seo_audit_available", data?.data?.seo_status);
        localStorage.setItem("pages_crawled", limitValue.value);
        if (audit_page && (project_id || projectItem)) {
          await AuditProjectDetails();
        } else if (connectionPage) {
          setIsUpdated(true);
        }
        setShow(false);
        navigate(`/project/${btoa(projectIdToUse)}/seo-audit?checkplanservices=1`)
        setTimeout(() => {
          navigate(window.location.pathname)
        }, 200);
        toast.success(data?.message);
      }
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

  const LimitData = [
    { value: '50', label: "50" },
    { value: '100', label: "100" },
    { value: '200', label: "200" },
    { value: '500', label: "500" },
    // { value: '1000', label: "1000" },
    // { value: '5000', label: "5000" }
  ]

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
      <div className='audit-setting-modal'>
        <div className='image-block'>
          <img src={require('../../assets/images/audit-pop-up.webp')} alt="Site Audit Settings" />
        </div>
        <div className='title-text'>
          <h3>Site Audit Settings</h3>
          <p>Configure basic settings</p>
        </div>
        <div className='audit-select-block'>
          <div className='form-group url-input'>
            <label className='mb-sm-0'>Crawl Scope</label>
            <div className='w-100'>
              {(audit_page || audit_user_page) ? (
                <>
                  {projectItem?.url ? <input className="form-control" type="text" placeholder="Enter domain" value={projectItem?.url?.replace(/^(?:https?:\/\/)?/i, '') ?? ''} disabled /> : project_name ? <input className="form-control" type="text" placeholder="Enter domain" value={project_name?.replace(/^(?:https?:\/\/)?/i, '') ?? ''} disabled /> : <input className="form-control" type="text" placeholder="Enter domain" value={url ?? ''} onChange={handleInputChange} onKeyDown={handleKeyDown} />}
                </>
              ) : (
                project_name ? <input className="form-control" type="text" placeholder="Enter domain" value={project_name?.replace(/^(?:https?:\/\/)?/i, '')} disabled /> : <input className="form-control" type="text" placeholder="Enter domain" value={url ?? ''} onChange={handleInputChange} onKeyDown={handleKeyDown} />
              )}
              {urlError && <small className="text-danger">{urlError}</small>}
            </div>
          </div>
          <div className='form-group'>
            <label>Limit of checked pages</label>
            <SearchSelect
              options={LimitData?.map(opt => ({
                ...opt,
                isDisabled: Number(opt.value) > project_crawl_count
              }))}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.label}
              onChange={(obj) => {
                setLimitValue(obj);
              }}
              value={limitValue ?? ''}
              placeholder="Select Limits"
              maxMenuHeight={100}
              styles={{
                option: (provided, state) => ({
                  ...provided,
                  color: state.isDisabled ? "#999999" : state.isSelected ? "#ffffff" : state.isFocused ? "#222222" : "#333333",
                  backgroundColor: state.isDisabled ? "#f3f3f3" : state.isSelected ? "#45025e" : state.isFocused ? "#45025e2e" : "#ffffff",
                  cursor: state.isDisabled ? "not-allowed" : "pointer", // ✅ Standard cursor
                }),
              }}
            />
          </div>
          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="notifications"
              name='mail_notification'
            // checked={checkNotification ?? addUser?.mail_notification == true ? 1 : 0}
            // onChange={(e) => setCheckNotification(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="notifications">Send an email every time an audit is complete</label>
          </div>
          <div className='audit-page-popup'>
            <button className='btn btn-primary w-100' disabled={loading} onClick={AuditCrawling}>
              {recrawlStatus ? 'Recrawl' : 'Start'} Site Audit {loading && <Spinner className="ms-2" size='sm' />}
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
      </div>
    </>
  )
}

export default AuditCrawlingPopup