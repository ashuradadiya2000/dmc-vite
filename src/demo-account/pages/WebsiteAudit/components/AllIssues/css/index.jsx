import React, { useEffect, useState } from 'react'
import WarningsIcon from "../../../../../../assets/images/warnings.png";
import CachedCssTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/css/components/CachedCss';
import MinifiedCssTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/css/components/MinifiedCss';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import { styleSheetDataList } from '../data';
import BigCssTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/css/components/BigCss';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import ExportAllCSSTableData from '../../../../../../components/export-audit-table/audit-all-css';

const CssTableList = ({ setCSSData, cssData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setCSSData(styleSheetDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [styleSheetDataList]);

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

  const warData = [cssData?.css_to_big_war_count, cssData?.css_not_minified_war_count, cssData?.css_not_cachable_war_count];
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
                <th width="32%">CSS</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem != 'error' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#F29C1F" bgColor="#f0c419a6" icon={WarningsIcon} count={war_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      {war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllCSSTableData
                          csvdata={cssData}
                          date={cssData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {statusItem != 'error' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                  {cssData && (
                    <>
                      <StatusRow
                        numKey={1}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="css_big"
                        statusData={cssData}
                        label="CSS Too Big"
                        bgColor="#F1B306"
                        countKey="css_to_big_war_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<BigCssTableList data={cssData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="CSS files are too large and may slow down the page load speed."
                            resolution="Minimize and compress CSS files to reduce their size."
                          />
                        }
                      />
                      <StatusRow
                        numKey={2}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="css_cached"
                        statusData={cssData}
                        label="CSS not cached"
                        bgColor="#F1B306"
                        countKey="css_not_cachable_war_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<CachedCssTableList data={cssData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="CSS files are not cached, which can slow down page load times."
                            resolution="Enable caching for CSS files."
                          />
                        }
                      />
                      <StatusRow
                        numKey={3}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="css_minified"
                        statusData={cssData}
                        label="CSS not minified"
                        bgColor="#F1B306"
                        countKey="css_not_minified_war_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<MinifiedCssTableList data={cssData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="CSS files are not minified, leading to larger file sizes."
                            resolution="Minify CSS files to reduce size."
                          />
                        }
                      />
                    </>
                  )}
                </>}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  const filterList = filterAuditData(cssData, statusItem, seo_filter);
  return (
    <>
      {auditRenderRow(statusItem, seo_filter, 0, war_count_sum, 0, 0, cssData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default CssTableList
