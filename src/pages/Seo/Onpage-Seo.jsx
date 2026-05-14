import React from 'react';
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import SearchSelect from '../../components/select';
import { useSelector } from 'react-redux';

export default function OnpageConnection({ SeoAvailableStatus, statusLoading, limitValue, setLimitValue }) {
  const project_Url = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const seo_available = localStorage.getItem('seo_available');
  const { role } = useSelector((state) => state?.user);

  const LimitData = [
    { value: '100', label: "100" },
    { value: '200', label: "200" },
    { value: '500', label: "500" },
    { value: '1000', label: "1000" }
  ]

  return (
    <>
      <div className='domain-searchbox'>
        <h2> No Data</h2>
        {/* <h2 className="mt-0 card-title">On Page</h2>
        <p className="sort-info">Get an exhaustive list of ideas based on competitive analysis that can improve the organic performance of your website.</p>
        <div className="form-group domain-search">
          <input className="form-control" type="text" placeholder="Enter domain" value={project_Url} disabled />
          <SearchSelect
            options={LimitData || ""}
            getOptionLabel={(opt) => opt.label}
            getOptionValue={(opt) => opt.label}
            onChange={(obj) => {
              setLimitValue(obj);
            }}
            value={limitValue ?? ''}
            placeholder="Select Limits"
            className="limitdata-dropdown"
            isDisabled={seo_available == 1}
          />
          {role !== 'super_admin' && <>
            {seo_available == 0 || seo_available == 3 ?
              <button className='btn btn-primary' disabled={statusLoading} onClick={SeoAvailableStatus}>
                Crawl {statusLoading && <Spinner className="ms-2" size='sm' />}
              </button>
              : ''}
            {seo_available == 1 &&
              <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">Fetching your data... Please Wait</Tooltip>} >
                <button className='btn btn-primary'>
                  Crawl <Spinner className="ms-2" size='sm' />
                </button>
              </OverlayTrigger>
            }</>}
        </div>
        {role === 'super_admin' && <div className='alert alert-warning justify-content-center mb-0 mt-4' role="alert">The On Page Audit accounts are still awaiting integration, Lets Connect </div>} */}
      </div>
    </>
  );
}
