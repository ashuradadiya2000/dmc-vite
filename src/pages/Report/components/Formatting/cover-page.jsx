import { useSelector } from 'react-redux';
import EditPageLogo from './edit-logo';
import moment from 'moment';
import { getHostnameFromProject } from '../../../../helper';
import { useEffect } from 'react';

const CoverPageSection = ({ setActiveCoverSections, setReportData, reportData }) => {
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const handleChangeFields = (name, value, parent = null) => {
    if (parent) {
      setReportData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [name]: value ? value : null,
        },
      }));
    }
  };
  const { selectProject } = getHostnameFromProject(projectDataList, reportData?.project_id);

  useEffect(() => {
    if (selectProject) {
      const urlMatch = selectProject?.url?.match(/^https?:\/\/(?:www\.)?([^\/]+)/);
      const fullDomain = urlMatch ? urlMatch[1] : ''; // Fallback if match is null
      const domain_name = fullDomain?.split(':')[0];
      setReportData(prev => ({
        ...prev,
        cover_page: {
          ...prev,
          company_name: reportData?.cover_page?.company_name ?? 'Dmcockpit',
          title: reportData?.cover_page?.title ?? selectProject?.title,
          domain: reportData?.cover_page?.domain ?? domain_name,
        }
      }));
    }
  }, [reportData?.project_id, projectDataList]);
  return (
    <>
      <div className='cover-page-inner'>
        <EditPageLogo
          setActiveCoverSections={setActiveCoverSections}
          index={0}
          setReportData={setReportData}
          reportData={reportData}
        />
        <div className="cover-text-input company-text-input">
          <textarea
            rows="1"
            maxLength="50"
            placeholder="Type company name here..."
            className='form-control'
            value={reportData?.cover_page?.company_name ?? ''}
            onChange={(e) => handleChangeFields('company_name', e.target.value, 'cover_page')}
          >
          </textarea>
        </div>
        <div className='cover-page-title'>
          <div className="cover-text-input">
            <textarea
              rows="1"
              maxLength="150"
              placeholder="Enter your title here..."
              className='form-control'
              value={reportData?.cover_page?.title ?? ''}
              onChange={(e) => handleChangeFields('title', e.target.value, 'cover_page')}
            >
            </textarea>
          </div>
        </div>
        <div className="cover-domain-input">
          <div className="cover-text-input">
            <textarea
              rows="1"
              maxLength="60"
              placeholder="Type domain here..."
              className='form-control'
              value={reportData?.cover_page?.domain ?? ''}
              onChange={(e) => handleChangeFields('domain', e.target.value, 'cover_page')}
            >
            </textarea>
          </div>
        </div>
        <p className="report-cover-period">
          <span>{reportData?.report_date_from && (
            <>
              {moment(reportData.report_date_from).format("DD MMM YYYY")}
              {reportData.report_date_to && reportData.report_date_from !== reportData.report_date_to && (
                <> - {moment(reportData.report_date_to).format("DD MMM YYYY")}</>
              )}
            </>
          )}
          </span>
        </p>
      </div>
    </>
  )
}

export default CoverPageSection
