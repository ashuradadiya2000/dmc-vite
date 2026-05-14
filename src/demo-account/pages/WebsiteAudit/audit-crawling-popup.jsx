import React, { useState } from 'react'
import SearchSelect from '../../../components/select';
import { Spinner } from 'react-bootstrap';

const AuditCrawlingPopup = ({ projectItem, setShow, audit_page, AuditProjectDetails, websitepage_audit, recrawlStatus, connectionPage, setIsUpdated }) => {
  const selected_limit = localStorage.getItem("selected_limit");
  const [limitValue, setLimitValue] = useState(JSON.parse(selected_limit) ?? { value: '100', label: "100" });
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState("");
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const [exitLimit, setExitLimit] = useState(false);

  const LimitData = [
    { value: '100', label: "100" },
    { value: '200', label: "200" },
    { value: '500', label: "500" },
    { value: '1000', label: "1000" }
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
          <img src={require('../../../assets/images/audit-pop-up.webp')} alt="Site Audit Settings" />
        </div>
        <div className='title-text'>
          <h3>Site Audit Settings</h3>
          <p>Configure basic settings</p>
        </div>
        <div className='audit-select-block'>
          <div className='form-group url-input'>
            <label className='mb-sm-0'>Crawl Scope</label>
            {audit_page ? (
              <>
                {projectItem?.url ? <input className="form-control" type="text" placeholder="Enter domain" value={projectItem?.url?.replace(/^(?:https?:\/\/)?/i, '') ?? ''} disabled /> : project_name ? <input className="form-control" type="text" placeholder="Enter domain" value={project_name?.replace(/^(?:https?:\/\/)?/i, '') ?? ''} disabled /> : <input className="form-control" type="text" placeholder="Enter domain" value={url ?? ''} onChange={handleInputChange} onKeyDown={handleKeyDown} />}
              </>
            ) : (
              project_name ? <input className="form-control" type="text" placeholder="Enter domain" value={project_name?.replace(/^(?:https?:\/\/)?/i, '')} disabled /> : <input className="form-control" type="text" placeholder="Enter domain" value={url ?? ''} onChange={handleInputChange} onKeyDown={handleKeyDown} />
            )}
          </div>
          <div className='form-group'>
            <label>Limit of checked pages</label>
            <SearchSelect
              options={LimitData || ""}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.label}
              onChange={(obj) => {
                setLimitValue(obj);
              }}
              value={limitValue ?? ''}
              placeholder="Select Limits"
            />
          </div>
          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="notifications"
              name='mail_notification'
            />
            <label className="form-check-label" htmlFor="notifications">Send an email every time an audit is complete</label>
          </div>
          <div className='audit-page-popup'>
            <button className='btn btn-primary w-100' disabled={loading}>
              {websitepage_audit && recrawlStatus ? 'Recrawl Site Audit' : 'Start Site Audit'} {loading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default AuditCrawlingPopup