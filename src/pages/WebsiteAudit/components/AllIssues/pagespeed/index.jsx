import { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import PageSlowTableList from './components/page-slow-speed';
import ExportAllPageSpeedTableData from '../../../../../components/export-audit-table/audit-all-pagespeed';
import { AuditLordTimeList } from '../../../../../services/website-audit';
import { useParams } from 'react-router-dom';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import CountBox from '../../common-count-box';
import { IconsProvider } from '../../../../../components/icons/icons';
import CustomTooltip from '../../audit-tooltip';

const PageSpeedTableList = ({ setLordTimeData, lordTimeData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetLordTime = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditLordTimeList(atob(id));
      if (status === 200) {
        setLordTimeData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetLordTime();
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
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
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
                          issueDescription="Slow load speeds can negatively affect both user experience and SEO. When a website takes too long to load, visitors are more likely to leave the site, resulting in higher bounce rates. Search engines like Google also use load speed as a ranking factor, meaning slower websites are less likely to perform well in search results. Common causes of slow load speeds include large file sizes, inefficient coding, and unoptimized resources."
                          resolution="Improving load speed involves several steps. Images should be optimized by compressing them to reduce their size. CSS, JavaScript, and HTML can be minified to remove unnecessary data, and caching strategies should be implemented to store data for faster access. A Content Delivery Network (CDN) can distribute content across multiple locations, helping to serve it faster. Reducing server response time and prioritizing critical resources, such as above-the-fold content, can also significantly improve load speed. These changes enhance the overall user experience, lower bounce rates, and improve search engine rankings."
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
