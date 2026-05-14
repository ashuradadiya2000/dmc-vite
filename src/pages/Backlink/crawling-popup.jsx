import React, { useState } from 'react'
import SearchSelect from '../../components/select';
import { LimitCard, SearchIcons } from '../../components/icons/icons';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { BacklinkCount, BacklinkCrawlingPages } from '../../services/google-api';
import { useSelector } from 'react-redux';
import ConnectAdminModal from '../SubscriptionPlanList/ConnectAdmin-modal';
import { errorToast, formatMoney, isValidHttpUrl, socialMediaNotExcluded } from '../../helper';

const BacklinkCrawlingPopup = ({ setShow, GetBacklinkFlag, backlink_page, projectItem, setIsUpdated = () => { }, connectionPage, audit_page, setShowAdd = () => { }, recrawlStatus }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectDomain, setSelectDomain] = useState({ value: 'domain', label: "*.domain.com/*", sub_title: 'With Subdomains' });
  const [loading, setLoading] = useState(false);
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const [countLoading, setCountLoading] = useState(false);
  const [countData, setCountData] = useState("");
  const [exitLimit, setExitLimit] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const handleConnectClose = () => {
    setExitLimit(false);
    setShow(false);
  }
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");

  const DomainData = [
    { value: 'domain', label: "*.domain.com/*", sub_title: 'With Subdomains' },
    { value: 'url', label: "URL", sub_title: 'Exact URL' },
    { value: 'main_domain', label: "domain.com/*", sub_title: 'Without Subdomains' },
  ]

  const BacklinkCrawling = async () => {
    try {
      const projectId = connectionPage || backlink_page ? atob(id) : projectItem?.id
      const formData = new FormData();
      formData.append("includes_subdomain", selectDomain?.value === 'domain' ? 1 : 0);
      const urlToAppend = project_name || projectItem?.url || url;
      if (selectDomain?.value === 'domain') {
        formData.append("domain", urlToAppend);
      } else if (selectDomain?.value === 'main_domain') {
        formData.append("domain", urlToAppend);
      } else if (selectDomain?.value === 'url') {
        formData.append("url", urlToAppend);
      }
      if (urlToAppend) {
        if (isValidHttpUrl(urlToAppend)) {
          if (socialMediaNotExcluded(urlToAppend)) {
            setUrlError(`This Crawling Restrictions Are For Social Media Links To Be Crawled In Backlink ${urlToAppend}.`);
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
      const { data, status } = await BacklinkCrawlingPages(projectId, formData);
      if (status === 200) {
        setShow(false);
        localStorage.setItem('backlink_tab', 'dashboard');
        if (backlink_page === true) {
          await GetBacklinkFlag();
        } else {
          setIsUpdated(true);
        }
        if (connectionPage || backlink_page || audit_page) {
          navigate(`/project/${btoa(projectId)}/backlink?checkplanservices=1`)
        } else if (audit_page) {
          setShowAdd(false);
        } else {
          navigate(`/project/${btoa(projectId)}/connections?checkplanservices=1`);
        }
        setTimeout(() => {
          navigate(window.location.pathname)
        }, 200);
        toast.success(data?.message);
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

  const GetBacklinkCount = async () => {
    try {
      const urlToAppend = project_name || projectItem?.url || url;
      if (urlToAppend) {
        if (isValidHttpUrl(urlToAppend)) {
          if (socialMediaNotExcluded(urlToAppend)) {
            setUrlError(`This Crawling Restrictions Are For Social Media Links To Be Crawled In Backlink ${urlToAppend}.`);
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
      const projectId = connectionPage || backlink_page ? atob(id) : projectItem?.id
      setCountLoading(true);
      const formData = new FormData();
      formData.append('domain', urlToAppend);
      formData.append('includes_subdomain', selectDomain?.value === 'domain' ? 1 : 0,);
      const { data, status } = await BacklinkCount(projectId, formData);
      if (status === 200) {
        setCountData(data?.data);
        // toast.success(data?.message);
      }
      setCountLoading(false);
    } catch (error) {
      setCountLoading(false);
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
    <div className='backlink-popup-block'>
      <div className='row g-3'>
        <div className='col-md-4 mx-auto'>
          <div className='form-group'>
            <SearchSelect
              options={DomainData || ""}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.label}
              onChange={(obj) => {
                setSelectDomain(obj);
                setCountData('');
              }}
              value={selectDomain ?? ''}
              placeholder="Domain"
              className="domain-dropdown"
              formatOptionLabel={DomainData => (
                <div className="backlink-domain-item">
                  <span>{DomainData?.label}</span>
                  <p>{DomainData?.sub_title}</p>
                </div>
              )}
              isSearchable={false}
            />
          </div>
        </div>
        <div className='col-md-8'>
          <div className='form-group backlink-input-search mb-3'>
            <div className='w-100'>
              {audit_page ? (
                <>
                  {projectItem?.url ? <input className="form-control" type="text" placeholder="Enter domain" value={projectItem?.url?.replace(/^(?:https?:\/\/)?/i, '') ?? ''} disabled /> : project_name ? <input className="form-control" type="text" placeholder="Enter domain" value={project_name?.replace(/^(?:https?:\/\/)?/i, '') ?? ''} disabled /> : <input className="form-control" type="text" placeholder="Enter domain" value={url ?? ''} onChange={handleInputChange} onKeyDown={handleKeyDown} />}
                </>
              ) : (
                project_name ? <input className="form-control" type="text" placeholder="Enter domain" value={project_name?.replace(/^(?:https?:\/\/)?/i, '')} disabled /> : <input className="form-control" type="text" placeholder="Enter domain" value={url ?? ''} onChange={handleInputChange} onKeyDown={handleKeyDown} />
              )}

            </div>
            {selectDomain?.value !== 'url' ? <button className='btn btn-primary btn-sm' disabled={countLoading || selectDomain?.value === 'url' || countData} onClick={GetBacklinkCount}>Analyse <SearchIcons /> {countLoading && <Spinner className="ms-2" size='sm' />}</button> : ''}
          </div>
        </div>
      </div>
      {urlError && <small className="text-danger">{urlError}</small>}
      {selectDomain?.value !== 'url' && countData && <ul className='backlink-count-block'>
        <li>Backlinks: <strong>{formatMoney(countData?.backlink_count ?? 0)}</strong></li>
        <li>Domains: <strong>{formatMoney(countData?.domain_count ?? 0)}</strong></li>
      </ul>}

      <div className='bottom-dec mb-2'>Access your website's backlink data and optimize your link-building efforts.</div>
      {countData?.backlink_count === 0 && countData?.domain_count === 0 && (
        <small className="text-danger d-block text-center mb-4">
          Sorry, we don’t have any backlinks for your domain in our database at the moment.<br />
          Please check the domain spelling or try again later. Our data is updated regularly.
        </small>
      )}
      <div className='text-center backlink-popup'>
        <button className='btn btn-primary btn-sm min-100' disabled={loading || (selectDomain?.value !== 'url' && !countData) || (countData?.backlink_count === 0 && countData?.domain_count === 0)} onClick={BacklinkCrawling}>Submit {loading && <Spinner className="ms-2" size='sm' />}</button>
        {userInfo?.parent_id ?
          <ConnectAdminModal
            show={exitLimit}
            onHide={handleConnectClose}
          /> :
          exitLimit ? <LimitCard onClose={setExitLimit} /> : ''
        }
      </div>
    </div>
  )
}

export default BacklinkCrawlingPopup