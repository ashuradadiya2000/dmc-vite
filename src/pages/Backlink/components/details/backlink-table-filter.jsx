import React, { useEffect } from 'react';
import Selectbox from './selectbox';
import { selectOptionsConvert } from '../../../../helper';
import SearchSelect from '../../../../components/select';
import DatePicker from 'react-multi-date-picker';
import { useSelector } from 'react-redux';

const BacklinkTableFilter = ({ handleFilter, filterData, setFilterList, filterList }) => {
  const { userPermissions } = useSelector((state) => state?.user);
  const backlink_tab = localStorage.getItem('backlink_tab');
  const anchor_text = localStorage.getItem('anchor_text');
  const domaintrust = localStorage.getItem('domain_trust');
  const domainZone = localStorage.getItem('domain_zone');
  const dofollowNofollow = localStorage.getItem('dofollow_nofollow');
  const authority_score = selectOptionsConvert(filterData?.authority_score);
  const broken_backlink_pages = selectOptionsConvert(filterData?.broken_backlink_pages);
  const dofollow_nofollow = selectOptionsConvert(filterData?.dofollow_nofollow);
  const domain = selectOptionsConvert(filterData?.domain);
  const domain_trust = selectOptionsConvert(filterData?.domain_trust);
  const domain_zone = selectOptionsConvert(filterData?.domain_zone);
  const link_attribute = selectOptionsConvert(filterData?.link_attribute);
  const link_type = selectOptionsConvert(filterData?.link_type);
  const page_trust = selectOptionsConvert(filterData?.page_trust);
  const platform_type = selectOptionsConvert(filterData?.platform_type);
  const status_code = selectOptionsConvert(filterData?.status_code);
  const toxicity_score = selectOptionsConvert(filterData?.toxicity_score);

  const handleChangeFields = (name, value) => {
    setFilterList((prevFilterList) => {
      const newFilterList = { ...prevFilterList, [name]: value };
      if (Array.isArray(value) && value?.length === 0) {
        delete newFilterList[name];
      }
      return newFilterList;
    });
  };

  useEffect(() => {
    if (anchor_text) {
      setFilterList({ anchor: anchor_text });
    } else if (domaintrust) {
      const domainTrustList = domain_trust?.find(obj => obj?.value === String(domaintrust));
      setFilterList({ domain_trust: [domainTrustList] });
    } else if (domainZone) {
      const domainZoneList = domain_zone?.find(obj => obj?.value === domainZone);
      setFilterList({ domain_zone: [domainZoneList] });
    } else if (dofollowNofollow) {
      const nofollowList = dofollow_nofollow?.find(obj => obj?.value === dofollowNofollow);
      setFilterList({ dofollow_nofollow: nofollowList });
    }
  }, [anchor_text, domaintrust, domainZone, dofollowNofollow]);

  const clearAllFilter = () => {
    setFilterList({});
    ["anchor_text", "domain_trust", "domain_zone", "dofollow_nofollow"]?.forEach(key => localStorage.removeItem(key));
  }

  return (
    <>
      <div className='backlink-filter-block'>
        <div className='grid-block'>

          {backlink_tab !== 'toxic' &&
            <div className='column-grid'>
              <div className='filter-dropdown sm-dropdown'>
                <SearchSelect
                  options={dofollow_nofollow || []}
                  getOptionLabel={(opt) => opt?.label}
                  getOptionValue={(opt) => opt.value}
                  value={filterList?.dofollow_nofollow ?? ''}
                  onChange={(value) => handleChangeFields('dofollow_nofollow', value)}
                  placeholder="dofollow nofollow"
                  maxMenuHeight={100}
                  isSearchable={false}
                />
              </div>
            </div>
          }
          <div className='column-grid'>
            <Selectbox
              options={link_type || []}
              placeholder="link type"
              value={filterList?.link_type ?? ''}
              onChange={(value) => handleChangeFields('link_type', value)}
            />
          </div>
          {backlink_tab !== 'toxic' && <>
            <div className='column-grid'>
              <div className='form-group'>
                <div className='daterangepicker-block filter-datepicker'>
                  <DatePicker
                    maxDate={new Date()}
                    placeholder='Select firstseen'
                    value={filterList?.first_seen ?? ''}
                    onChange={(value) => handleChangeFields('first_seen', value.format("YYYY-MM-DD"))}
                    format="YYYY-MM-DD"
                  />
                </div>
              </div>
            </div>
            <div className='column-grid'>
              <div className='form-group'>
                <div className='daterangepicker-block filter-datepicker'>
                  <DatePicker
                    maxDate={new Date()}
                    placeholder='Select lastseen'
                    value={filterList?.last_seen ?? ''}
                    onChange={(value) => handleChangeFields('last_seen', value.format("YYYY-MM-DD"))}
                    format="YYYY-MM-DD"
                  />
                </div>
              </div>
            </div>
          </>}
          <div className='column-grid'>
            <div className='form-group'>
              <input
                className="form-control"
                type="text"
                placeholder="Enter anchor"
                value={filterList?.anchor ?? ''}
                onChange={(e) => handleChangeFields('anchor', e.target.value)}
              />
            </div>
          </div>
          {backlink_tab !== 'toxic' && <>
            <div className='column-grid'>
              <Selectbox
                options={domain || []}
                placeholder="domain"
                value={filterList?.domain ?? ''}
                onChange={(value) => handleChangeFields('domain', value)}
              />
            </div>
            <div className='column-grid'>
              <div className='form-group'>
                <input
                  className="form-control"
                  type="text"
                  placeholder="https://demo.com"
                  value={filterList?.target_URL ?? ''}
                  onChange={(e) => handleChangeFields('target_URL', e.target.value)}
                />
              </div>
            </div>
            <div className='column-grid'>
              <Selectbox
                options={domain_trust || []}
                placeholder="domain trust"
                value={filterList?.domain_trust ?? ''}
                onChange={(value) => handleChangeFields('domain_trust', value)}
              />
            </div>
            <div className='column-grid'>
              <Selectbox
                options={page_trust || []}
                placeholder="page trust"
                value={filterList?.page_trust ?? ''}
                onChange={(value) => handleChangeFields('page_trust', value)}
              />
            </div>
            <div className='column-grid'>
              <Selectbox
                options={domain_zone || []}
                placeholder="domain zone"
                value={filterList?.domain_zone ?? ''}
                onChange={(value) => handleChangeFields('domain_zone', value)}
              />
            </div>
          </>}
          <div className='column-grid'>
            <Selectbox
              options={toxicity_score || []}
              placeholder="toxicity score"
              value={filterList?.toxicity_score ?? ''}
              onChange={(value) => handleChangeFields('toxicity_score', value)}
            />
          </div>
          {backlink_tab !== 'toxic' && <>
            <div className='column-grid'>
              <div className='filter-dropdown sm-dropdown'>
                <SearchSelect
                  options={broken_backlink_pages || []}
                  getOptionLabel={(opt) => opt?.label}
                  getOptionValue={(opt) => opt.value}
                  value={filterList?.broken_backlink_pages ?? ''}
                  onChange={(value) => handleChangeFields('broken_backlink_pages', value)}
                  placeholder="broken backlink pages"
                  maxMenuHeight={100}
                  isSearchable={false}
                />
              </div>
            </div>
            <div className='column-grid'>
              <Selectbox
                options={status_code || []}
                placeholder="status code"
                value={filterList?.status_code ?? ''}
                onChange={(value) => handleChangeFields('status_code', value)}
              />
            </div>
          </>}
          {backlink_tab === 'toxic' && <>
            <div className='column-grid'>
              <Selectbox
                options={authority_score || []}
                placeholder="authority score"
                value={filterList?.authority_score ?? ''}
                onChange={(value) => handleChangeFields('authority_score', value)}
              />
            </div>
            <div className='column-grid'>
              <Selectbox
                options={link_attribute || []}
                placeholder="link attribute"
                value={filterList?.link_attribute ?? ''}
                onChange={(value) => handleChangeFields('link_attribute', value)}
              />
            </div>
            <div className='column-grid'>
              <Selectbox
                options={platform_type || []}
                placeholder="platform type"
                value={filterList?.platform_type ?? ''}
                onChange={(value) => handleChangeFields('platform_type', value)}
              />
            </div>
            <div className='column-grid'>
              <div className="form-switch custom-switch">
                <label className="form-check-label" htmlFor="is_toxic">Toxic Markers</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="is_toxic"
                  checked={filterList?.is_toxic ? 1 : 0}
                  onChange={(e) => handleChangeFields('is_toxic', e.target.checked)}
                />
              </div>
            </div>
          </>}
        </div>
        <div className='filter-action-btn'>
          <button className='btn btn-secondary btn-sm left-right-hover min-100' disabled={!userPermissions.includes('backlinks')} onClick={clearAllFilter}><span>Clear All</span></button>
          <button className='btn btn-primary btn-sm left-right-hover min-100' disabled={!userPermissions.includes('backlinks')} onClick={handleFilter}><span>Apply</span></button>
        </div>
      </div>
    </>
  )
}

export default BacklinkTableFilter
