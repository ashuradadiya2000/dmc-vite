import React, { useEffect, useState } from 'react'
import { Collapse} from 'react-bootstrap';
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import SuggestionIcon from "../../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import LargestErrorTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/LargestError';
import LargestSugTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/LargestSug';
import CumulativeDoneTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/CumulativeDone';
import CumulativeSugTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/CumulativeSug';
import CumulativeErrorTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/CumulativeError';
import FidDoneTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/FidDone';
import FidErrorTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/FidError';
import FidSugTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/FidSug';
import TimeSugTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/TimeSug';
import TimeErrorTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/TimeError';
import TimeDoneTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/TimeDone';
import moment from 'moment';
import { coreWebDataList } from '../data';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import ExportAllCoreWebTableData from '../../../../../../components/export-audit-table/audit-all-coreweb';
import LargestDoneTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/core-web-vital/components/LargestDone';

const CoreWebTableList = ({ setCoreWebData, coreWebData, statusItem, coreWebCollapse, setCoreWebCollapse }) => {
  const [loading, setLoading] = useState(false);
  const [openCollapse, setOpenCollapse] = useState(null);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setCoreWebData(coreWebDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coreWebDataList]);

  const handleCollapse = (key) => {
    if (openCollapse === key) {
      setOpenCollapse(null);
      localStorage.removeItem('table_key');
    } else {
      setOpenCollapse(key);
      localStorage.setItem('table_key', key);
    }
  }
  const handleCoreWebCollapse = (key) => {
    if (coreWebCollapse === key) {
      setCoreWebCollapse(null);
      localStorage.removeItem('core_table_key');
    } else {
      setCoreWebCollapse(key);
      localStorage.setItem('core_table_key', key);
    }
  }

  const errorData = [coreWebData?.cls_error_count, coreWebData?.fid_error_count, coreWebData?.lcp_error_count, coreWebData?.ttfb_error_count];
  const sugData = [coreWebData?.ttfb_sug_count, coreWebData?.lcp_sug_count, coreWebData?.fid_sug_count, coreWebData?.cls_sug_count];

  const error_count_sum = sumValues(errorData);
  const sug_count_sum = sumValues(sugData);

  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Core Web Vital</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#AD0E0E" bgColor="#f15249a6" icon={ErrorsIcon} label="Poor" count={error_count_sum || 0} />
                    </>}
                    {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && <>
                      <CountBox color="#7536aa" bgColor="#7536aaa6" icon={SuggestionIcon} label="Need Improvement" count={sug_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <div className='download-icons'>
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      <ExportAllCoreWebTableData
                        csvdata={coreWebData}
                        date={coreWebData?.updated_at}
                        page_name='coreweb'
                      />
                    </div>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {coreWebData &&
                  (<>
                    {statusItem !== 'notices' && statusItem !== 'warnings' && (<>
                      <tr className={coreWebCollapse === "lcp_block" ? "is_active" : ""}>
                        <td className='number-text'>1</td>
                        <td>
                          <span className='titles-tooltip'>
                            Largest Contentful Paint (LCP)
                            <CustomTooltip
                              issueDescription="Measures loading performance of the largest content element visible in the viewport."
                              resolution="Optimize server response times, resource load times, and rendering times."
                            />
                          </span>
                        </td>
                        <td className='table-arrow-bottom'>
                          <span className={coreWebCollapse === "lcp_block" ? 'active' : ''} onClick={() => handleCoreWebCollapse("lcp_block")}> <i className={coreWebCollapse === "lcp_block" ? 'ri-arrow-up-s-fill' : 'ri-arrow-down-s-fill'}></i></span>
                        </td>
                        <td className='white-space'>{coreWebData?.updated_at ? <>{moment(coreWebData?.updated_at).format("DD MMM YYYY (hh:mm)")}</> : '-'}</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td colSpan={7} className='collapse-td'>
                          <Collapse in={coreWebCollapse == "lcp_block"} timeout={300}>
                            <div className='collapse-table'>
                              <table className='table collapse-table-block collapse-inner-table'>
                                <tbody>
                                  {statusItem != 'warnings' && statusItem != 'notices' && statusItem != 'error' && statusItem !== 'suggestion' && <>
                                    <StatusRow
                                      numKey={1}
                                      openCollapse={openCollapse}
                                      statusKey="largest_done_count"
                                      statusData={coreWebData}
                                      label="Good"
                                      bgColor="#4caf50"
                                      countKey="lcp_done_count"
                                      onToggle={handleCollapse}
                                      statusCount={statusItem}
                                      toggleComponent={<LargestDoneTableList data={coreWebData} loading={loading} />}
                                    />
                                  </>}
                                  {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && <>
                                    <StatusRow
                                      numKey={2}
                                      openCollapse={openCollapse}
                                      statusKey="largest_sug_count"
                                      statusData={coreWebData}
                                      label="Need Improvement"
                                      bgColor="#7536aa"
                                      countKey="lcp_sug_count"
                                      onToggle={handleCollapse}
                                      statusCount={statusItem}
                                      toggleComponent={<LargestSugTableList data={coreWebData} loading={loading} />}
                                    />
                                  </>}
                                  {statusItem !== 'suggestion' && statusItem != 'warnings' && statusItem != 'notices' && <>
                                    <StatusRow
                                      numKey={3}
                                      openCollapse={openCollapse}
                                      statusKey="largest_error_count"
                                      statusData={coreWebData}
                                      label="Poor"
                                      bgColor="#EA3A3D"
                                      countKey="lcp_error_count"
                                      onToggle={handleCollapse}
                                      statusCount={statusItem}
                                      toggleComponent={<LargestErrorTableList data={coreWebData} loading={loading} />}
                                    />
                                  </>}
                                </tbody>
                              </table>
                            </div>
                          </Collapse>
                        </td>
                      </tr>
                      {/* Cumulative Layout Shift (CLS) */}
                      <tr className={coreWebCollapse === "cls_block" ? "is_active" : ""}>
                        <td className='number-text'>2</td>
                        <td>
                          <span className='titles-tooltip'>
                            Cumulative Layout Shift (CLS)
                            <CustomTooltip
                              issueDescription="Measures visual stability by calculating unexpected layout shifts."
                              resolution="Ensure elements have reserved space and avoid inserting content above existing content."
                            />
                          </span>
                        </td>
                        <td className='table-arrow-bottom'>
                          <span className={coreWebCollapse === "cls_block" ? 'active' : ''} onClick={() => handleCoreWebCollapse("cls_block")}> <i className={coreWebCollapse === "cls_block" ? 'ri-arrow-up-s-fill' : 'ri-arrow-down-s-fill'}></i></span>
                        </td>
                        <td className='white-space'>{coreWebData?.updated_at ? <>{moment(coreWebData?.updated_at).format("DD MMM YYYY (hh:mm)")}</> : '-'}</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td colSpan={7} className='collapse-td'>
                          <Collapse in={coreWebCollapse == "cls_block"} timeout={300}>
                            <div className='collapse-table'>
                              <table className='table collapse-table-block collapse-inner-table'>
                                <tbody>
                                  {statusItem != 'warnings' && statusItem != 'notices' && statusItem != 'error' && statusItem !== 'suggestion' && <>
                                    <StatusRow
                                      numKey={1}
                                      openCollapse={openCollapse}
                                      statusKey="cls_done"
                                      statusData={coreWebData}
                                      label="Good"
                                      bgColor="#4caf50"
                                      countKey="cls_done_count"
                                      onToggle={handleCollapse}
                                      statusCount={statusItem}
                                      toggleComponent={<CumulativeDoneTableList data={coreWebData} loading={loading} />}
                                    />
                                  </>}
                                  {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && <>
                                    <StatusRow
                                      numKey={2}
                                      openCollapse={openCollapse}
                                      statusKey="cls_sug"
                                      statusData={coreWebData}
                                      label="Need Improvement"
                                      bgColor="#7536aa"
                                      countKey="cls_sug_count"
                                      onToggle={handleCollapse}
                                      statusCount={statusItem}
                                      toggleComponent={<CumulativeSugTableList data={coreWebData} loading={loading} />}
                                    />
                                  </>}
                                  {statusItem !== 'suggestion' && statusItem != 'warnings' && statusItem != 'notices' && <>
                                    <StatusRow
                                      numKey={3}
                                      openCollapse={openCollapse}
                                      statusKey="cls_error"
                                      statusData={coreWebData}
                                      label="Poor"
                                      bgColor="#EA3A3D"
                                      countKey="cls_error_count"
                                      onToggle={handleCollapse}
                                      statusCount={statusItem}
                                      toggleComponent={<CumulativeErrorTableList data={coreWebData} loading={loading} />}
                                    />
                                  </>}
                                </tbody>
                              </table>
                            </div>
                          </Collapse>
                        </td>
                      </tr>

                      {/* First Input Delay (FID) */}
                      <tr className={coreWebCollapse === "fid_block" ? "is_active" : ""}>
                        <td className='number-text'>3</td>
                        <td>
                          <span className='titles-tooltip'>
                            First Input Delay (FID)
                            <CustomTooltip
                              issueDescription="Measures interactivity and responsiveness by calculating the time from when a user first interacts with the page to when the browser responds."
                              resolution="Minimize main thread work, reduce JavaScript execution time, and break up long tasks."
                            />
                          </span>
                        </td>
                        <td className='table-arrow-bottom'>
                          <span className={coreWebCollapse === "fid_block" ? 'active' : ''} onClick={() => handleCoreWebCollapse("fid_block")}> <i className={coreWebCollapse === "fid_block" ? 'ri-arrow-up-s-fill' : 'ri-arrow-down-s-fill'}></i></span>
                        </td>
                        <td className='white-space'>{coreWebData?.updated_at ? <>{moment(coreWebData?.updated_at).format("DD MMM YYYY (hh:mm)")}</> : '-'}</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td colSpan={7} className='collapse-td'>
                          <Collapse in={coreWebCollapse == "fid_block"} timeout={300}>
                            <div className='collapse-table'>
                              <table className='table collapse-table-block collapse-inner-table'>
                                <tbody></tbody>
                                {statusItem != 'warnings' && statusItem != 'notices' && statusItem != 'error' && statusItem !== 'suggestion' && <>
                                  <StatusRow
                                    numKey={1}
                                    openCollapse={openCollapse}
                                    statusKey="fid_done"
                                    statusData={coreWebData}
                                    label="Good"
                                    bgColor="#4caf50"
                                    countKey="fid_done_count"
                                    onToggle={handleCollapse}
                                    statusCount={statusItem}
                                    toggleComponent={<FidDoneTableList data={coreWebData} loading={loading} />}
                                  />
                                </>}
                                {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && <>
                                  <StatusRow
                                    numKey={2}
                                    openCollapse={openCollapse}
                                    statusKey="fid_sug"
                                    statusData={coreWebData}
                                    label="Need Improvement"
                                    bgColor="#7536aa"
                                    countKey="fid_sug_count"
                                    onToggle={handleCollapse}
                                    statusCount={statusItem}
                                    toggleComponent={<FidSugTableList data={coreWebData} loading={loading} />}
                                  />
                                </>}
                                {statusItem !== 'suggestion' && statusItem != 'warnings' && statusItem != 'notices' && <>
                                  <StatusRow
                                    numKey={3}
                                    openCollapse={openCollapse}
                                    statusKey="fid_error"
                                    statusData={coreWebData}
                                    label="Poor"
                                    bgColor="#EA3A3D"
                                    countKey="fid_error_count"
                                    onToggle={handleCollapse}
                                    statusCount={statusItem}
                                    toggleComponent={<FidErrorTableList data={coreWebData} loading={loading} />}
                                  />
                                </>}
                              </table>
                            </div>
                          </Collapse>
                        </td>
                      </tr>
                      {/* Time to First Byte (TTFB) */}
                      <tr className={coreWebCollapse === "ttf_block" ? "is_active" : ""}>
                        <td className='number-text'>4</td>
                        <td>
                          <span className='titles-tooltip'>
                            Time to First Byte (TTFB)
                            <CustomTooltip
                              issueDescription="Measures the time taken for the server to respond to the request."
                              resolution="Improve server response times and optimize network performance."
                            />
                          </span>
                        </td>
                        <td className='table-arrow-bottom'>
                          <span className={coreWebCollapse === "ttf_block" ? 'active' : ''} onClick={() => handleCoreWebCollapse("ttf_block")}> <i className={coreWebCollapse === "ttf_block" ? 'ri-arrow-up-s-fill' : 'ri-arrow-down-s-fill'}></i></span>
                        </td>
                        <td className='white-space'>{coreWebData?.updated_at ? <>{moment(coreWebData?.updated_at).format("DD MMM YYYY (hh:mm)")}</> : '-'}</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td colSpan={7} className='collapse-td'>
                          <Collapse in={coreWebCollapse == "ttf_block"} timeout={300}>
                            <div className='collapse-table'>
                              <table className='table collapse-table-block collapse-inner-table'>
                                <tbody>
                                  {statusItem != 'warnings' && statusItem != 'notices' && statusItem != 'error' && statusItem !== 'suggestion' && <>
                                    <StatusRow
                                      numKey={1}
                                      openCollapse={openCollapse}
                                      statusKey="ttfb_done"
                                      statusData={coreWebData}
                                      label="Good"
                                      bgColor="#4caf50"
                                      countKey="ttfb_done_count"
                                      onToggle={handleCollapse}
                                      statusCount={statusItem}
                                      toggleComponent={<TimeDoneTableList data={coreWebData} loading={loading} />}
                                    />
                                  </>}
                                  {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && <>
                                    <StatusRow
                                      numKey={2}
                                      openCollapse={openCollapse}
                                      statusKey="ttfb_sug"
                                      statusData={coreWebData}
                                      label="Need Improvement"
                                      bgColor="#7536aa"
                                      countKey="ttfb_sug_count"
                                      onToggle={handleCollapse}
                                      statusCount={statusItem}
                                      toggleComponent={<TimeSugTableList data={coreWebData} loading={loading} />}
                                    />
                                  </>}
                                  {statusItem !== 'suggestion' && statusItem != 'warnings' && statusItem != 'notices' && <>
                                    <StatusRow
                                      numKey={3}
                                      openCollapse={openCollapse}
                                      statusKey="ttfb_error"
                                      statusData={coreWebData}
                                      label="Poor"
                                      bgColor="#EA3A3D"
                                      countKey="ttfb_error_count"
                                      onToggle={handleCollapse}
                                      statusCount={statusItem}
                                      toggleComponent={<TimeErrorTableList data={coreWebData} loading={loading} />}
                                    />
                                  </>}
                                </tbody>
                              </table>
                            </div>
                          </Collapse>
                        </td>
                      </tr>
                    </>)}
                  </>)
                }
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  const filterList = filterAuditData(coreWebData, statusItem, seo_filter);
  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, 0, sug_count_sum, 0, coreWebData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default CoreWebTableList
