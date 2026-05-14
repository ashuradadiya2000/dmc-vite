import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import CountBox from '../../common-count-box';
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import ForFiveTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/redirect/components/ForFivexx';
import LoopTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/redirect/components/Loop';
import MetaRefreshTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/redirect/components/MetaRefresh';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import ExportAllRedirectTableData from '../../../../../../components/export-audit-table/audit-all-redirect';
import ChainTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/redirect/components/Chain';
import { redirectDataList } from '../data';

const RedirectTableList = ({ setRedirectData, redirectData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setRedirectData(redirectDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [redirectDataList]);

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

  const errorData = [redirectData?.redirect_chain_error_count, redirectData?.redirect_loop_error_count, redirectData?.redirect_for_five_xx_error_count, redirectData?.meta_refresh_redirect_error_count];

  const error_count_sum = sumValues(errorData);
  const handledownload = (key) => {
    localStorage.setItem('table_key_name', key);
  }

  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className='gtable'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Redirect</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#AD0E0E" bgColor="#f15249a6" icon={ErrorsIcon} count={error_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <div className='download-icons'>
                      {error_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <div onClick={() => handledownload('redirect')}>
                          <ExportAllRedirectTableData
                            csvdata={redirectData}
                            date={redirectData?.updated_at}
                            page_name='redirect'
                          />
                        </div>
                      }
                    </div>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {redirectData &&
                  (<>
                    {statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                      <StatusRow
                        numKey={1}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="redirect_chain"
                        statusData={redirectData}
                        label="Redirect Chain"
                        bgColor="#EA3A3D"
                        countKey="redirect_chain_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<ChainTableList data={redirectData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="Multiple redirects occur before reaching the final destination, which can slow down page load times and affect SEO."
                            resolution="Simplify the redirect path by updating links to point directly to the final destination, reducing the number of redirects."
                          />
                        }
                      />
                      <StatusRow
                        numKey={2}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="redirect_loop"
                        statusData={redirectData}
                        label="Redirect Loop"
                        bgColor="#EA3A3D"
                        countKey="redirect_loop_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<LoopTableList data={redirectData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The redirects form a loop, preventing the page from being accessed, which can create a poor user experience and affect SEO."
                            resolution="Fix the redirect configuration to remove the loop and ensure that all redirects lead to valid, accessible pages."
                          />
                        }
                      />
                      <StatusRow
                        numKey={3}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="redirect_for"
                        statusData={redirectData}
                        label="Redirect to 4xx and 5xx"
                        bgColor="#EA3A3D"
                        countKey="redirect_for_five_xx_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<ForFiveTableList data={redirectData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="Redirects that lead to pages returning 4xx (client errors) or 5xx (server errors), which can negatively impact user experience and SEO."
                            resolution="Update redirects to point to valid, working pages that return a 2xx status code."
                          />
                        }
                      />
                      <StatusRow
                        numKey={4}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="meta_refresh"
                        statusData={redirectData}
                        label="Meta refresh redirect"
                        bgColor="#EA3A3D"
                        countKey="meta_refresh_redirect_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<MetaRefreshTableList data={redirectData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="Use of meta refresh tags to redirect, which can be less user-friendly and slower compared to server-side redirects."
                            resolution="Replace meta refresh redirects with server-side 301 redirects for a more efficient and user-friendly redirection method."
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
  const filterList = filterAuditData(redirectData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, 0, 0, 0, redirectData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default RedirectTableList
