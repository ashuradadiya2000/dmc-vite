import React, { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import { lordTimeDataList } from '../data';
import ExportAllPageSpeedTableData from '../../../../../../components/export-audit-table/audit-all-pagespeed';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import PageSlowTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/pagespeed/components/page-slow-speed';

const PageSpeedTableList = ({ setLordTimeData, lordTimeData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setLordTimeData(lordTimeDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lordTimeDataList]);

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

  const errorData = [lordTimeData?.load_time_error_count];

  const error_count_sum = sumValues(errorData);

  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Page speed</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#AD0E0E" bgColor="#f15249a6" icon={ErrorsIcon} count={error_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllPageSpeedTableData
                          csvdata={lordTimeData}
                          date={lordTimeData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {lordTimeData && (<>
                  {statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                    <StatusRow
                      numKey={1}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="load_time"
                      statusData={lordTimeData}
                      label="Slow load speed"
                      bgColor="#EA3A3D"
                      countKey="load_time_error_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<PageSlowTableList data={lordTimeData} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="The page takes too long to load, affecting user experience and SEO."
                          resolution="Optimize images, minimize CSS and JavaScript, leverage browser caching, and use a content delivery network (CDN)."
                        />
                      }
                    />
                  </>}
                </>)}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  const filterList = filterAuditData(lordTimeData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, 0, 0, 0, lordTimeData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default PageSpeedTableList
