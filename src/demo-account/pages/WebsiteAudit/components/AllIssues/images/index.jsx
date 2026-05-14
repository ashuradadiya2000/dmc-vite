import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../../assets/images/warnings.png";
import LargeImageTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/images/components/LargeImage';
import ImageTitleMissingTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/images/components/ImageTitleMissing';
import LongAltTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/images/components/LongAlt';
import BrokenImagesTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/images/components/BrokenImages';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import { imagesDataList } from '../data';
import MissingAltTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/images/components/MissingAlt';
import ExportAllImagesTableData from '../../../../../../components/export-audit-table/audit-all-images';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';

const ImagesTableList = ({ imagesData, statusItem, setImagesData, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setImagesData(imagesDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagesDataList]);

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
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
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
                              issueDescription="One or more images are not loading correctly."
                              resolution="Fix or replace broken image URLs."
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
                              issueDescription="One or more images are missing alt text."
                              resolution="Add descriptive alt text to all images."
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
                              issueDescription="Images are returning 5xx server errors."
                              resolution="Resolve server issues causing 5xx errors for images."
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
                              issueDescription="One or more images have a large file size that may affect page load speed."
                              resolution="Optimize images to reduce file size without compromising quality."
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
                              issueDescription="The alt text for one or more images is too long."
                              resolution="Shorten the alt text to a concise description."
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
                              issueDescription="One or more images are missing a title attribute."
                              resolution="Add title attributes to all images."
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
