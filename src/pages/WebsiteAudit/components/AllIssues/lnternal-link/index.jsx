import { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import NoticesIcon from "../../../../../assets/images/notices.png";
import NofollowTableList from './components/NofollowLink';
import BrokenLinkTableList from './components/BrokenLinks';
import OnlyOneTableList from './components/OnlyOneLink';
import NonDescriptiveTableList from './components/NonDescriptive';
import NoTextTableList from './components/NoText';
import { AuditIntLinksList } from '../../../../../services/website-audit';
import { useParams } from 'react-router-dom';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import SuggestionIcon from "../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import ExportAllInternalTableData from '../../../../../components/export-audit-table/audit-all-internal';
import { IconsProvider } from '../../../../../components/icons/icons';
import CustomTooltip from '../../audit-tooltip';
import InboundTableList from './components/InboundTable';

const InternalTableList = ({ intLinksData, setIntLinksData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetIntLinks = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditIntLinksList(atob(id));
      if (status === 200) {
        setIntLinksData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetIntLinks();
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

  const errorData = [intLinksData?.broken_int_link_error_count];
  const sugData = [intLinksData?.int_link_no_text_sug_count, intLinksData?.int_link_no_text_sug_count, intLinksData?.int_link_non_desc_text_sug_count, intLinksData?.int_link_only_one_sug_count, intLinksData?.int_link_outgoing_sug_count];
  const noticeData = [intLinksData?.int_link_no_inbound_notice_count];

  const error_count_sum = sumValues(errorData);
  const sug_count_sum = sumValues(sugData);
  const notice_count_sum = sumValues(noticeData);

  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Internal Links</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#AD0E0E" bgColor="#f15249a6" icon={ErrorsIcon} count={error_count_sum || 0} />
                    </>}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && <>
                      <CountBox color="#7536aa" bgColor="#7536aaa6" icon={SuggestionIcon} count={sug_count_sum || 0} />
                    </>}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && <>
                      <CountBox color="#6b7982" bgColor="#6b7982a6" icon={NoticesIcon} count={notice_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && sug_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllInternalTableData
                          csvdata={intLinksData}
                          date={intLinksData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {intLinksData && (
                  <>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <StatusRow
                        numKey={1}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="broken_int"
                        statusCount={statusItem}
                        statusData={intLinksData}
                        label="Broken internal links"
                        bgColor="#EA3A3D"
                        countKey="broken_int_link_error_count"
                        onToggle={handleCollapse}
                        toggleComponent={<BrokenLinkTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="Broken internal links lead both users and search engines to pages that no longer exist on the website, creating a bad experience for visitors and losing page authority. These broken links can harm SEO because search engines may see them as a sign that the website is not well-maintained, which can affect its rankings."
                            resolution="It’s important to regularly check the website for broken internal links using tools like website crawlers. Once broken links are found, they should be updated or removed so they lead to existing pages. If a page has been moved, proper redirects should be set up to direct users and search engines to the correct page. This will improve both user experience and SEO performance."
                          />
                        }
                      />
                    )}
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'error' && (
                      <>
                        <StatusRow
                          numKey={2}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_only"
                          statusData={intLinksData}
                          label="Pages with only one internal link"
                          bgColor="#7536aa"
                          countKey="int_link_only_one_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<OnlyOneTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Pages with only one internal link are harder for search engines to find and crawl, which can reduce their visibility and ranking potential. Internal linking helps search engines understand how a website is structured and how its pages are connected. A single link may not provide enough authority or guidance for search engines to navigate the content effectively."
                              resolution="Each page should have multiple internal links from other relevant pages on the site. Meaningful anchor text should be used, linking to related pages or blog posts that add value to the user experience. This improves crawlability, passes more link authority, and strengthens the internal link structure, leading to better SEO performance."
                            />
                          }
                        />
                        <StatusRow
                          numKey={3}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_no"
                          statusData={intLinksData}
                          label="Links with no anchor text"
                          bgColor="#7536aa"
                          countKey="int_link_no_text_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<NoTextTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Links without anchor text, or with unclear anchor text, can create confusion for both users and search engines. Anchor text provides important context about the destination page, helping search engines understand what the linked page is about. Without proper anchor text, links may not effectively support SEO and can negatively affect the user experience by making it unclear where the link leads."
                              resolution={`All links should include descriptive and relevant anchor text that accurately represents the content of the target page. Generic phrases like "click here" or "read more" should be avoided. Instead, using keyword-rich and contextually relevant anchor text improves the link's purpose for both users and search engines, enhancing SEO performance.`}
                            />
                          }
                        />
                        <StatusRow
                          numKey={4}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_non"
                          statusData={intLinksData}
                          label="Links with non-descriptive anchor text"
                          bgColor="#7536aa"
                          countKey="int_link_non_desc_text_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<NonDescriptiveTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription={`Non-descriptive anchor text, like "click here" or "read more," does not provide useful information about the linked page. This lack of context makes it difficult for search engines to determine the relevance of the link, which can negatively affect SEO. It also impacts user experience, as users may not understand what they will find when they click on the link.`}
                              resolution="Clear, descriptive, and keyword-rich anchor text should be used to represent the content of the linked page. Instead of vague phrases, anchor text should offer valuable information about what the linked page contains. This approach enhances both user experience and SEO by making links more informative and relevant."
                            />
                          }
                        />
                        <StatusRow
                          numKey={5}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_outgoing"
                          statusData={intLinksData}
                          label="Nofollow attributes in outgoing internal links"
                          bgColor="#7536aa"
                          countKey="int_link_outgoing_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<NofollowTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription={`Adding the "nofollow" attribute to internal links stops search engines from passing link equity (authority) between pages on the same website. While this attribute is helpful for external links to manage authority flow, using it on internal links can reduce the SEO benefit and limit the ranking potential of other pages within the website.`}
                              resolution={`The "nofollow" attribute should be removed from internal links unless it is necessary for specific cases, such as user-generated content or pages with low priority. Internal links play a vital role in passing link equity, helping search engines understand the site’s structure, and improving the SEO performance of linked pages. Proper use of internal links ensures authority is distributed effectively across the website.`}
                            />
                          }
                        />
                      </>
                    )}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={6}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_no_inbound"
                          statusData={intLinksData}
                          label="No inbound links"
                          bgColor="#6b7982"
                          countKey="int_link_no_inbound_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<InboundTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Pages without inbound links are more difficult for search engines to find and rank because they don’t gain any link authority from other pages on the site or from external sources. This absence of internal or external backlinks reduces the page’s visibility in search results, making it harder to rank for relevant keywords."
                              resolution="It is important to ensure that every significant page on a website has a few internal links pointing to it from other related pages. Creating content that naturally attracts external backlinks, such as detailed blog posts or useful resource pages, can also help. Additionally, internal linking strategies like content silos or link building through blog comments can boost visibility and pass link equity to these pages."
                            />
                          }
                        />
                      </>
                    )}
                  </>
                )}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  const filterList = filterAuditData(intLinksData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, 0, sug_count_sum, notice_count_sum, intLinksData) && <>
        {seo_filter === 'all_issues' && dataTable()}
        {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
      </>
      }
    </>
  )
}

export default InternalTableList
