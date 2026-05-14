import { useEffect, useState } from 'react'
import WarningsIcon from "../../../../../assets/images/warnings.png";
import CustomTooltip from '../../audit-tooltip';
import JavascriptMinifiedTableList from './components/JavascriptMinified';
import BrokenScriptTableList from './components/BrokenScript';
import JavascriptCachedTableList from './components/JavascriptCached';
import ExportAllJavascriptTableData from '../../../../../components/export-audit-table/audit-all-javascript';
import { useParams } from 'react-router-dom';
import { AuditScriptList } from '../../../../../services/website-audit';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import CountBox from '../../common-count-box';
import { IconsProvider } from '../../../../../components/icons/icons';

const JavaScriptTableList = ({ setScriptData, scriptData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetScript = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditScriptList(atob(id));
      if (status === 200) {
        setScriptData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetScript();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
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
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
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
                            issueDescription="Non-minified JavaScript files have extra characters, like spaces, comments, and line breaks, that make the file bigger and slower to load. Larger files can increase page load times, which affects how users experience the website and can negatively impact SEO. Search engines prefer faster-loading pages, so unoptimized JavaScript can hurt rankings."
                            resolution="Minifying JavaScript files involves removing unnecessary spaces, comments, and line breaks. Tools like UglifyJS or online minifiers can help compress these files. Build tools like Webpack or Gulp can be set up to automatically minify JavaScript during development. Minifying reduces file size, speeds up loading, and improves both user experience and SEO."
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
                            issueDescription="Broken internal JavaScript files happen when a JavaScript file linked in the HTML is either missing, incorrectly referenced, or returns an error. This can cause problems on the website, like features not working, certain elements not displaying correctly, or a bad user experience. It can also impact SEO, as search engines might see the broken script as a sign that the website is not well maintained."
                            resolution="Check for errors in the file path, restore any missing files, and make sure the files are correctly linked in the HTML. Developer tools can be used to debug and test the scripts to ensure they are working properly."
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
                            issueDescription="When JavaScript files aren’t cached, the browser has to download the same files every time a user visits the site, which can slow down the page load time and increase the load on the server. This can negatively impact user experience and SEO performance, as search engines prefer fast-loading sites."
                            resolution={<>To resolve this, proper cache headers should be set for the JavaScript files. This can be done by adding cache-control settings in the server or <strong>.htaccess file</strong>, which will allow the browser to store these files for future visits.</>}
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
