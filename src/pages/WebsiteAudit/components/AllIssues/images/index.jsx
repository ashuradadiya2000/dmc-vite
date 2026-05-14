import { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../assets/images/warnings.png";
import MissingAltTableList from './components/MissingAlt';
import LargeImageTableList from './components/LargeImage';
import ImageTitleMissingTableList from './components/ImageTitleMissing';
import LongAltTableList from './components/LongAlt';
import BrokenImagesTableList from './components/BrokenImages';
import ExportAllImagesTableData from '../../../../../components/export-audit-table/audit-all-images';
import CustomTooltip from '../../audit-tooltip';
import { AuditImagesList } from '../../../../../services/website-audit';
import { useParams } from 'react-router-dom';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import CountBox from '../../common-count-box';
import { IconsProvider } from '../../../../../components/icons/icons';

const ImagesTableList = ({ imagesData, statusItem, setImagesData, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);
  const GetImages = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditImagesList(atob(id));
      if (status === 200) {
        setImagesData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetImages();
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

  const errorData = [imagesData?.img_broken_error_count, imagesData?.img_alt_miss_error_count, imagesData?.img_five_xx_error_count];
  const warData = [imagesData?.img_alt_long_char_war_count, imagesData?.img_large_size_war_count, imagesData?.img_title_miss_war_count];

  const error_count_sum = sumValues(errorData);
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
                <th width="32%">Images</th>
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
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllImagesTableData
                          csvdata={imagesData}
                          date={imagesData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {imagesData && (
                  <>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={1}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="img_broken"
                          statusData={imagesData}
                          label="Broken Image"
                          bgColor="#EA3A3D"
                          countKey="img_broken_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<BrokenImagesTableList data={imagesData ? imagesData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="A broken image happens when an image doesn’t load on a webpage. This can be due to an incorrect file path, a missing file, or problems with the server hosting the image. Broken images make a webpage look incomplete and unprofessional, negatively impacting the user experience. They can also detriment SEO performance, as search engines may see broken images as a sign of poor website maintenance."
                              resolution="It’s important to check that image file paths are correct and that the images are properly uploaded to the server. The image files should also be accessible and not blocked by any server restrictions. Regular website audits can help identify broken images, and fixing or replacing missing or malfunctioning files will improve both the user experience and SEO."
                            />
                          }
                        />
                        <StatusRow
                          numKey={2}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="img_alt"
                          statusData={imagesData}
                          label="Missing Alt text"
                          bgColor="#EA3A3D"
                          countKey="img_alt_miss_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<MissingAltTableList data={imagesData ? imagesData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Alt text (alternative text) describes the content of an image for search engines and users who cannot view it, such as those using screen readers. When alt text is missing, search engines can't properly index the image, which can negatively impact SEO. It also affects accessibility for users with visual impairments, leading to a poorer overall experience."
                              resolution="Add clear, descriptive alt text to each image on the website. The alt text should accurately explain what the image shows and include relevant keywords when possible, without overloading them. It should be short, typically under 125 characters, and should improve accessibility."
                            />
                          }
                        />
                        <StatusRow
                          numKey={3}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="img_five"
                          statusData={imagesData}
                          label="5xx images"
                          bgColor="#EA3A3D"
                          countKey="img_five_xx_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<MissingAltTableList data={imagesData ? imagesData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="A 5xx error means there’s a problem with the server, and the server that hosts the image is unable to process the request, which causes the image not to load. These errors can happen because the server is overloaded, there are configuration problems, or internal server issues. A 5xx image error can affect the user experience and damage SEO performance because search engines can’t properly access and index the images."
                              resolution="The server logs should be checked to find the cause of the 5xx error. It's important to look for issues like server misconfigurations, overload, or permission problems that might stop the images from loading. If the issue continues, contacting the hosting provider may be necessary to fix the problem. The server should be set up correctly to serve images without any errors."
                            />
                          }
                        />
                      </>
                    )}

                    {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={4}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="img_large"
                          statusData={imagesData}
                          label="Large image size"
                          bgColor="#F1B306"
                          countKey="img_large_size_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<LargeImageTableList data={imagesData ? imagesData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Images larger than 100KB can slow down how quickly a webpage loads, which affects both the user experience and SEO. Pages that load slowly can cause more visitors to leave the page without interacting, leading to higher bounce rates. Search engines also give better rankings to faster, more user-friendly websites. Large images also use more data, which can be a problem for people using mobile devices or slower internet connections."
                              resolution="Images should be optimized by reducing their file size without losing quality. This can be done using image compression tools. Choosing the right file format is also important, such as using JPEG for photos and PNG for graphics. It's also a good idea to use responsive images, so the correct size image loads on different devices. Regular website audits can help ensure that images are always optimized for better performance."
                            />
                          }
                        />
                        <StatusRow
                          numKey={5}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="img_alt_long"
                          statusData={imagesData}
                          label="Long Alt Text"
                          bgColor="#F1B306"
                          countKey="img_alt_long_char_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<LongAltTableList data={imagesData ? imagesData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Alt text that is too long can be overwhelming for both users and search engines. While alt text is important for accessibility and SEO, overly detailed descriptions can make both less effective. For screen readers, long alt text can disrupt the user experience, and search engines might struggle to process the information, potentially diminish the page’s SEO value."
                              resolution="Alt text should be short and clear, usually under 125 characters. It should focus on describing the main content of the image, including relevant keywords naturally. Avoid adding unnecessary details, and make sure the alt text is useful for users with visual impairments."
                            />
                          }
                        />
                        <StatusRow
                          numKey={6}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="img_title_miss"
                          statusData={imagesData}
                          label="Missing Image Title"
                          bgColor="#F1B306"
                          countKey="img_title_miss_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<ImageTitleMissingTableList data={imagesData ? imagesData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="An image title gives extra information about an image and can appear when users hover over the image. Missing image titles can make a website harder to use and less accessible. It also limits SEO opportunities since search engines can’t fully understand the image’s content without this extra information."
                              resolution="Adding simple, clear image titles that describe the image helps provide context. They should be short and related to the page’s content. While the title isn’t a major factor for SEO, it improves user experience and accessibility, and it’s useful to include relevant keywords to match the page’s overall theme."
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
  const filterList = filterAuditData(imagesData, statusItem, seo_filter);
  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, war_count_sum, 0, 0, imagesData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default ImagesTableList
