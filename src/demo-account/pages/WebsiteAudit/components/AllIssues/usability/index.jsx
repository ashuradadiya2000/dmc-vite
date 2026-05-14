import React, { useEffect, useState } from 'react'
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import SuggestionIcon from "../../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import ExportAllDirectiveTableData from '../../../../../../components/export-audit-table/audit-all-directive';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import FaviconTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/usability/components/Favicon';
import TwitterTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/usability/components/Twitter';
import OgTagsTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/usability/components/OgTags';
import { usabilityDataList } from '../data';

const UsabilityTableList = ({ setUsabilityData, usabilityData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setUsabilityData(usabilityDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usabilityDataList]);

  const handleCollapse = (key) => {
    if (collapseList === key || coreWebCollapse === key) {
      setCollapseList(null);
      setCoreWebCollapse(null);
      localStorage.removeItem('table_key');
    } else {
      setCollapseList(key);
      setCoreWebCollapse(key);
      localStorage.setItem('table_key', key);
    }
  }

  const sugData = [usabilityData?.usability_favicon_miss_sug_count, usabilityData?.usability_og_tags_miss_sug_count, usabilityData?.usability_og_tags_miss_sug_count];

  const sug_count_sum = sumValues(sugData);
  const handledownload = (key) => {
    localStorage.setItem('table_key_name', key);
  }

  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Usability</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && <>
                      <CountBox color="#7536aa" bgColor="#7536aaa6" icon={SuggestionIcon} count={sug_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      {sug_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <div onClick={() => handledownload('usability')}>
                          <ExportAllDirectiveTableData
                            csvdata={usabilityData}
                            date={usabilityData?.updated_at}
                            page_name='usability'
                          />
                        </div>
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {usabilityData &&
                  (<>
                    {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && <>
                      <StatusRow
                        numKey={1}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="usability_favicon"
                        statusData={usabilityData}
                        label="Favicon Missing"
                        bgColor="#7536aa"
                        countKey="usability_favicon_miss_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<FaviconTableList data={usabilityData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The site does not have a favicon."
                            resolution="Add a favicon to the site."
                          />
                        }
                      />
                      <StatusRow
                        numKey={2}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="usability_twitter"
                        statusData={usabilityData}
                        label="Twitter Card Missing"
                        bgColor="#7536aa"
                        countKey="usability_twitter_card_miss_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<TwitterTableList data={usabilityData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The site is missing Twitter Card tags."
                            resolution="Add Twitter Card tags to the site."
                          />
                        }
                      />
                      <StatusRow
                        numKey={3}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="usability_og"
                        statusData={usabilityData}
                        label="OG Tags Missing"
                        bgColor="#7536aa"
                        countKey="usability_og_tags_miss_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<OgTagsTableList data={usabilityData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The site is missing Open Graph tags."
                            resolution="Add Open Graph tags to the site."
                          />
                        }
                      />
                    </>}
                  </>)
                }
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  const filterList = filterAuditData(usabilityData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, 0, 0, sug_count_sum, 0, usabilityData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default UsabilityTableList
