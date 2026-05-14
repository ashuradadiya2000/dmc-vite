import { useEffect, useState } from 'react';
import { textCapitalize } from '../../../../helper';
import { useSelector } from 'react-redux';

const EditableTitle = ({ setReportData, reportData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const { projectDataList } = useSelector((state) => state?.projectListItem);

  const handleEditStart = () => setIsEditing(true);
  const handleCancelEdit = () => setIsEditing(false);
  const handleConfirmEdit = () => {
    setIsEditing(false);
  };

  useEffect(() => {
    const selectedProject = projectDataList?.find((el) => el?.project_id === reportData?.project_id)
    if (selectedProject) {
      setReportData(prev => ({
        ...prev,
        report_name: `Marketing Report ${textCapitalize(selectedProject?.title)}`
      }));
    }
  }, [reportData?.project_id, projectDataList]);

  
  const handleChangeFields = (fieldName, value) => {
    setReportData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };
  return (
    <>
      {isEditing ? (
        <div className="rename-control-input">
          <input
            type="text"
            value={reportData?.report_name ?? ''}
            onChange={(e) => handleChangeFields('report_name', e.target.value)}
            autoFocus
            className="title-input form-control"
          />
          <div className="rename-control-wrapper">
            <button className="btn" onClick={handleConfirmEdit}>
              <i className="ri-check-fill"></i>
            </button>
            <button className="btn" onClick={handleCancelEdit}>
              <i className="ri-close-line"></i>
            </button>
          </div>
        </div>
      ) : (
        <>
          {reportData?.report_name ?? ''}
          <button className="p-1 text-primary edit-title-btn" onClick={handleEditStart}>
            <i className="ri-pencil-fill font-size-16"></i>
          </button>
        </>
      )}
    </>
  );
};

export default EditableTitle;
