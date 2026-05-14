import { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../assets/images/warnings.png";
import CustomTooltip from '../../audit-tooltip';
import NofollowTableList from './components/NofollowLink';
import BrokenLinkTableList from './components/BrokenLinks';
import MissingLinkTableList from './components/MissingLink';
import ExportAllExternalTableData from '../../../../../components/export-audit-table/audit-all-external';
import { AuditExtLinksList } from '../../../../../services/website-audit';
import { useParams } from 'react-router-dom';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import SuggestionIcon from "../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { IconsProvider } from '../../../../../components/icons/icons';

const ExternalTableList = ({ extLinksData, setExtLinksData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);
  const GetExtLinks = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditExtLinksList(atob(id));
      if (status === 200) {
        setExtLinksData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetExtLinks();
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

  const errorData = [extLinksData?.broken_ext_link_error_count];
  const warData = [extLinksData?.ext_link_miss_text_war_count];
  const sugData = [extLinksData?.ext_link_nofollow_sug_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);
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
                <th width="32%">External Links</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#AD0E0E" bgColor="#f15249a6" icon={ErrorsIcon} count={error_count_sum || 0} />
                    </>}
                    {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#F29C1F" bgColor="#f0c419a6" icon={WarningsIcon} count={war_count_sum || 0} />
                    </>}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && <>
                      <CountBox color="#7536aa" bgColor="#7536aaa6" icon={SuggestionIcon} count={sug_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && war_count_sum == 0 && sug_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllExternalTableData
                          csvdata={extLinksData}
                          date={extLinksData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {extLinksData && (<>
                  {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                    <StatusRow
                      numKey={1}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="broken_ext"
                      statusData={extLinksData}
                      label="Broken external links"
                      bgColor="#EA3A3D"
                      countKey="broken_ext_link_error_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<BrokenLinkTableList data={extLinksData ? extLinksData : []} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="Broken external links refer to links on a website that lead to pages on other websites that no longer exist or are unavailable. These links create a poor user experience and can negatively affect SEO, as search engines may view them as a sign of poor site maintenance. External links are also important for passing authority and connecting a site with high-quality and relevant resources."
                          resolution="Regular website audits can help identify broken external links using website crawling tools. Once these links are found, they should be replaced or removed to ensure they direct users to active, high-quality pages. If the original resource is no longer available, finding an alternative source to link to is recommended. This approach helps maintain a positive user experience and ensures the site remains authoritative and well regarded by search engines."
                        />
                      }
                    />
                  )}

                  {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                    <StatusRow
                      numKey={2}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="ext_link"
                      statusData={extLinksData}
                      label="External links missing anchor"
                      bgColor="#F1B306"
                      countKey="ext_link_miss_text_war_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<MissingLinkTableList data={extLinksData ? extLinksData : []} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription={`External links without anchor text, or those using generic phrases like "click here," lack context and make it harder for search engines and users to understand the content of the linked page. Descriptive anchor text is crucial for SEO and user experience, as it helps search engines assess the relevance of the linked page and gives users a clear idea of what to expect when clicking the link.`}
                          resolution={`All external links should have descriptive and relevant anchor text that clearly reflects the content of the linked page. Avoid generic terms like "click here" and instead use keywords that are informative and contextually appropriate. This approach enhances SEO, improves user experience, and ensures clarity for both search engines and users.`}
                        />
                      }
                    />
                  )}

                  {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && (
                    <StatusRow
                      numKey={3}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="ext_link_nofollow"
                      statusData={extLinksData}
                      label="Nofollow external link"
                      bgColor="#7536aa"
                      countKey="ext_link_nofollow_sug_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<NofollowTableList data={extLinksData ? extLinksData : []} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription={`The "nofollow" attribute on external links stops search engines from passing link equity (or authority) to the linked pages. This is helpful for managing spammy or untrusted links. However, using "nofollow" on important external links can limit a site’s ability to build connections with high-quality, authoritative sources, which may negatively impact SEO and the site’s credibility.`}
                          resolution={`It is important to review external links and remove the "nofollow" attribute from those meant to pass link authority to reputable and relevant websites. The "nofollow" attribute should only be applied to links that lead to low-quality or untrusted sites or in cases where passing SEO value is not desired (e.g., paid ads or user-generated content). Linking to authoritative external sources with dofollow links can help improve SEO and strengthen the site’s credibility.`}
                        />
                      }
                    />
                  )}
                </>)}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  const filterList = filterAuditData(extLinksData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, war_count_sum, sug_count_sum, 0, extLinksData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default ExternalTableList
