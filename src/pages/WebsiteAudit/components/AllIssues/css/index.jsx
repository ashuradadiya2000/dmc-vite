import { useEffect, useState } from 'react'
import WarningsIcon from "../../../../../assets/images/warnings.png";
import CustomTooltip from '../../audit-tooltip';
import BigCssTableList from './components/BigCss';
import CachedCssTableList from './components/CachedCss';
import MinifiedCssTableList from './components/MinifiedCss';
import ExportAllCSSTableData from '../../../../../components/export-audit-table/audit-all-css';
import { AuditCSSList } from '../../../../../services/website-audit';
import { useParams } from 'react-router-dom';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import CountBox from '../../common-count-box';
import { IconsProvider } from '../../../../../components/icons/icons';

const CssTableList = ({ setCSSData, cssData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetWordCount = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditCSSList(atob(id));
      if (status === 200) {
        setCSSData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetWordCount();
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
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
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
                            issueDescription="A large CSS file can slow down a website’s loading time, which negatively affects user experience and SEO. When CSS files are too big, they take longer to download, increasing page load times. This can result in higher bounce rates and lower search engine rankings since speed is an important factor for both user experience and SEO."
                            resolution="CSS files can be optimized by removing unused styles, reducing their file size, and combining multiple CSS files into one. Tools like CSS minifiers can be used to compress the code and make it smaller. Implementing critical CSS helps load only the essential styles first, while non-essential styles can be deferred for later. These steps improve page load speed and enhance SEO performance."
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
                            issueDescription={`When CSS files are not cached, they need to be reloaded every time someone visits the website. This leads to slower loading times and unnecessary server requests. The lack of caching negatively affects user experience, as visitors may encounter delays, and it also impacts SEO since search engines prioritize websites that load quickly. Returning visitors experience slower page loads, which can result in higher bounce rates.`}
                            resolution={`Proper caching strategies for CSS files should be implemented by setting cache headers on the server. The "Cache-Control" header can define how long the CSS files remain cached in the user's browser. Additionally, versioning CSS files by adding a query string (e.g., style.css?v=1.0) allows changes to the files to be detected without causing unnecessary reloads. This improves website performance, enhances user experience, and positively impacts SEO.`}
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
                            issueDescription="Non-minified CSS files include extra spaces, line breaks, and comments that increase their file size. Larger CSS files lead to slower website loading times, which can negatively impact user experience and SEO. Search engines favor fast-loading pages, and unoptimized CSS can cause slower load times, higher bounce rates, and lower search rankings."
                            resolution="Minifying CSS files involves removing unnecessary spaces, comments, and line breaks. This can be done using online tools or build processes like Gulp or Webpack, which automate the minification during development. Minified CSS reduces file size, speeds up page load times, and improves both user experience and SEO."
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
