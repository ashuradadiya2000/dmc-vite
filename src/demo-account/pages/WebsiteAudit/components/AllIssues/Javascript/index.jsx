import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import WarningsIcon from "../../../../../../assets/images/warnings.png";
import ExportAllJavascriptTableData from '../../../../../../components/export-audit-table/audit-all-javascript';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import JavascriptMinifiedTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/Javascript/components/JavascriptMinified';
import BrokenScriptTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/Javascript/components/BrokenScript';
import JavascriptCachedTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/Javascript/components/JavascriptCached';
import { scriptDataList } from '../data';

const JavaScriptTableList = ({ setScriptData, scriptData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setScriptData(scriptDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scriptDataList]);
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

  const warData = [scriptData?.script_is_broken_war_count, scriptData?.script_not_cachable_war_count, scriptData?.script_not_minified_war_count];

  const war_count_sum = sumValues(warData);

  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Javascript</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#F29C1F" bgColor="#f0c419a6" icon={WarningsIcon} count={war_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      {war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllJavascriptTableData
                          csvdata={scriptData}
                          date={scriptData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {scriptData && (<>
                  {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                    <>
                      <StatusRow
                        numKey={1}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="javascript_minified"
                        statusData={scriptData}
                        label="Javascript not minified"
                        bgColor="#F1B306"
                        countKey="script_not_minified_war_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<JavascriptMinifiedTableList data={scriptData ? scriptData : []} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="JavaScript files are not minified, leading to larger file sizes."
                            resolution="Minify JavaScript files to reduce size."
                          />
                        }
                      />
                      <StatusRow
                        numKey={2}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="javascript_broken"
                        statusData={scriptData}
                        label="broken internal javascript files"
                        bgColor="#F1B306"
                        countKey="script_is_broken_war_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<BrokenScriptTableList data={scriptData ? scriptData : []} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="Internal JavaScript files are not loading correctly."
                            resolution="Fix or replace broken JavaScript files."
                          />
                        }
                      />
                      <StatusRow
                        numKey={3}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="javascript_cached"
                        statusData={scriptData}
                        label="Javascript not cached"
                        bgColor="#F1B306"
                        countKey="script_not_cachable_war_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<JavascriptCachedTableList data={scriptData ? scriptData : []} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="JavaScript files are not cached, which can slow down page load times."
                            resolution="Enable caching for JavaScript files."
                          />
                        }
                      />
                    </>
                  )}
                </>)}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  const filterList = filterAuditData(scriptData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, 0, war_count_sum, 0, 0, scriptData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default JavaScriptTableList
