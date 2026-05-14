import { useState, useEffect } from 'react'
import { Spinner } from 'react-bootstrap';
import { isArrayValid, LoadingMessage } from '../../../../../helper';
import AddAttachmentModal from './add-attachment';
import DeleteModal from '../../../../../components/common-modal/delete-modal';
import moment from 'moment';
import Excel from "../../../../../assets/images/excel-file.png";
import Csv from "../../../../../assets/images/csv_file.png";
import { ProjectAttachmentList } from './data';

const ProjectAttachment = ({ updateItem }) => {
  const [loading, setLoading] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [addModalshow, setAddModalShow] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [attachmentItems, setAttachmentItems] = useState('');
  const handleShowDelete = (item) => {
    setAttachmentItems(item);
    setShowDelete(true);
  };
  const handleCloseDelete = () => {
    setShowDelete(false);
    setAttachmentItems('');
  }

  const handleAddClose = () => {
    setAddModalShow(false);
  }
  const handleAddShow = () => {
    setAddModalShow(true);
  }

  useEffect(() => {
    setAttachments(ProjectAttachmentList);
  }, []);

  return (
    <>
      <div className="project-user-wrap">
        {loading ? <LoadingMessage className="page-loading"/> : <>
          <h6 className='mb-3'>Attachment</h6>
          <div className='attachment-list row g-3'>
            {isArrayValid(attachments)?.map((item, i) => {
              const fileformet = item?.attachment?.split(".");
              const pdfurl = fileformet?.slice(-1)[0];
              return (
                <div className='col-lg-6 col-xl-4' key={i}>
                  <div className="attachment-card">
                    <div className="file-thumbnail">
                      {pdfurl === 'pdf' ? <iframe
                        src={item?.attachment_url}
                        style={{ height: "70px", width: "98px" }}
                        title="PDF Viewer"
                        allowFullScreen
                      /> :
                        <img src={pdfurl === 'csv' ? Csv : item?.attachment_url?.endsWith(".xlsx") ? Excel : item?.attachment_url} alt="" className={`uploaded-image ${pdfurl === 'csv' || item?.attachment_url?.endsWith(".xlsx") ? 'csv-excel-img' : ''}`} />}
                    </div>
                    <div className="file-info">
                      <div className="file-name">{item?.attachment}</div>
                      <div className="file-date">Added on {moment(item?.created_at)?.format('DD MMM YYYY')}</div>
                    </div>
                    <div className='action-btn'>
                      <button className="p-1 text-primary">
                        <i className="ri-download-line"></i>
                      </button>
                      <button className="text-danger p-1" onClick={() => handleShowDelete(item)} >
                        <i className="ri-delete-bin-5-fill"></i>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className='project-btn-wrap'>
            <button className="btn btn-service" onClick={handleAddShow}>
              <i className="bi bi-paperclip"></i> Add File
            </button>
          </div>
        </>}
      </div>
      <AddAttachmentModal
        show={addModalshow}
        onHide={handleAddClose}
        updateItem={updateItem}
      />
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Attachment File'
        btnComponent={<button type="button" disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default ProjectAttachment
