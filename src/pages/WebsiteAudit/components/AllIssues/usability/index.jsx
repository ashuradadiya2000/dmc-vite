import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import ExportAllDirectiveTableData from '../../../../../components/export-audit-table/audit-all-directive';
import StatusRow from '../../common-table';
import { AuditUsabilityList } from '../../../../../services/website-audit';
import FaviconTableList from './components/Favicon';
import TwitterTableList from './components/Twitter';
import OgTagsTableList from './components/OgTags';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import SuggestionIcon from "../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { IconsProvider } from '../../../../../components/icons/icons';
import CustomTooltip from '../../audit-tooltip';

const UsabilityTableList = ({ setUsabilityData, usabilityData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetWordCount = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditUsabilityList(atob(id));
      if (status === 200) {
        setUsabilityData(data?.data);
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

  const sugData = [usabilityData?.usability_favicon_miss_sug_count, usabilityData?.usability_og_tags_miss_sug_count, usabilityData?.usability_og_tags_miss_sug_count];

  const sug_count_sum = sumValues(sugData);
  const handledownload = (key) => {
    localStorage.setItem('table_key_name', key);
  }

  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Usability</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && <>
                      <CountBox color="#7536aa" bgColor="#7536aaa6" icon={SuggestionIcon} count={sug_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {sug_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <div onClick={() => handledownload('usability')}>
                          <ExportAllDirectiveTableData
                            csvdata={usabilityData}
                            date={usabilityData?.updated_at}
                            page_name='usability'
                          />
                        </div>
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {usabilityData &&
                  (<>
                    {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && <>
                      <StatusRow
                        numKey={1}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="usability_favicon"
                        statusData={usabilityData}
                        label="Favicon Missing"
                        bgColor="#7536aa"
                        countKey="usability_favicon_miss_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<FaviconTableList data={usabilityData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="A favicon is a small icon that appears next to the page title in a browser tab. It's a key part of branding, helping users recognize the website easily. If a favicon is missing, a default browser icon will show up instead, which may look less professional and impact the brand's identity. Furthermore, search engines might view a missing favicon as a sign that the website is incomplete, which could affect how users perceive it and may influence SEO performance."
                            resolution={<>
                              <p>To fix a missing favicon, create an appropriately sized favicon image (usually 16x16, 32x32, or 48x48 pixels) and upload it to the root directory of the website. Then, add the following <strong>{`<link>`}</strong> tag to the <strong>{`<head>`}</strong> section of the HTML:
                                <strong><link rel="icon" href="/path/to/favicon.ico" type="image/x-icon" /></strong></p>
                              <p>Ensure the favicon is accessible and correctly linked to the root directory. It's also recommended to add different favicon sizes for various devices and platforms (such as Apple Touch icons). Once fixed, the favicon will boost brand recognition, improve the user experience, and have a positive effect on the website's SEO.</p>
                            </>}
                          />
                        }
                      />
                      <StatusRow
                        numKey={2}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="usability_twitter"
                        statusData={usabilityData}
                        label="Twitter Card Missing"
                        bgColor="#7536aa"
                        countKey="usability_twitter_card_miss_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<TwitterTableList data={usabilityData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="A Twitter Card is a small preview that appears when a link is shared on Twitter, showing details like images, titles, and descriptions of the webpage. If a Twitter Card is missing, the shared link will only show as a plain URL, which can reduce user interest and make the content less visible on the platform. This can affect how users interact with the content and make it look less appealing or less professional."
                            resolution="To fix the missing Twitter Card, the correct Twitter Card meta tags need to be added to the <head> section of the webpage’s HTML. The content for twitter:title, twitter:description, and twitter:image should accurately describe what the page is about."
                          />
                        }
                      />
                      <StatusRow
                        numKey={3}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="usability_og"
                        statusData={usabilityData}
                        label="OG Tags Missing"
                        bgColor="#7536aa"
                        countKey="usability_og_tags_miss_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<OgTagsTableList data={usabilityData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="Open Graph (OG) tags are important for making content look good when it is shared on social media platforms like Facebook, LinkedIn, and others. These tags let you control the title, image, and description of the shared content, making sure it appears attractive and relevant to users. If OG tags are missing, social media platforms may show generic or unrelated information, which can lead to less user engagement and lower visibility of the content."
                            resolution="To fix missing OG tags, add the necessary meta tags to the <head> section of the webpage’s HTML. Ensure that the content for og:title, og:description, and og:image is relevant and accurately represents the content being shared."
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
  const filterList = filterAuditData(usabilityData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, 0, 0, sug_count_sum, 0, usabilityData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default UsabilityTableList
