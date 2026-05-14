import React, { useState } from 'react'
import SearchSelect from '../../../components/select';
import { LimitCard, SearchIcons } from '../../../components/icons/icons';
import { toast } from 'react-toastify';
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { BacklinkCount, BacklinkCrawlingPages } from '../../../services/google-api';

const BacklinkCrawlingPopup = ({ setShow, GetBacklinkFlag, backlink_page, projectItem, setIsUpdated, connectionPage }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectDomain, setSelectDomain] = useState({ value: 'domain', label: "*.domain.com/*", sub_title: 'With Subdomains' });
  const [loading, setLoading] = useState(false);
  const project_name = atob(localStorage.getItem("project_name"));
  const [urlSlug, setUrlSlug] = useState("");
  const [countLoading, setCountLoading] = useState(false);
  const [countData, setCountData] = useState("");
  const [exitLimit, setExitLimit] = useState(false);

  const DomainData = [
    { value: 'domain', label: "*.domain.com/*", sub_title: 'With Subdomains' },
    { value: 'url', label: "URL", sub_title: 'Exact URL' },
    { value: 'main_domain', label: "domain.com/*", sub_title: 'Without Subdomains' },
  ]

  const BacklinkCrawling = async () => {
    try {
      localStorage.setItem('backlink_tab', 'dashboard');
    } catch (error) {
    }
  };
  const handleBlur = (e) => {
    const value = e.target.value;
    const trimmedValue = value?.replace(/^\/+|\/+$/g, '');
    setUrlSlug(trimmedValue);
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
            <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{project_name}</Tooltip>}>
              <input type="text" disabled className="form-control" id="url" placeholder="https://www.demo.com" name="url" value={project_name ?? ''} />
            </OverlayTrigger>
            {selectDomain?.value === 'url' ? <>/
              <div className='subdomain-name-block'>
                <input type="text"
                  className="form-control"
                  value={urlSlug ?? ''}
                  onChange={(e) => setUrlSlug(e.target.value)}
                  onBlur={handleBlur}
                />
              </div>
            </> : <>
              <button className='btn btn-primary btn-sm' disabled={countLoading || selectDomain?.value === 'url' || countData} >Analyse <SearchIcons /> {countLoading && <Spinner className="ms-2" size='sm' />}</button>
            </>}
          </div>
        </div>
      </div>
      {selectDomain?.value !== 'url' && countData && <ul className='backlink-count-block'>
        <li>Backlinks: <strong>{countData?.backlink_count}</strong></li>
        <li>Domains: <strong>{countData?.domain_count}</strong></li>
      </ul>}

      <div className='bottom-dec mb-2'>Access your website's backlink data and optimize your link-building efforts.</div>
      <div className='text-center backlink-popup'>
        <button className='btn btn-primary btn-sm min-100' disabled={loading || selectDomain?.value !== 'url' && !countData} onClick={BacklinkCrawling}>Submit {loading && <Spinner className="ms-2" size='sm' />}</button>
        {exitLimit ? <LimitCard onClose={setExitLimit} /> : ''}
      </div>
    </div>
  )
}

export default BacklinkCrawlingPopup