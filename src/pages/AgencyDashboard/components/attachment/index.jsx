import React, { useState, useEffect } from 'react'
import { Spinner } from 'react-bootstrap';
import { AttachmentDelete, GetProjectAttachmentList } from '../../../../services/agency-dashboard';
import { toast } from 'react-toastify';
import { errorToast, isArrayValid, LoadingMessage } from '../../../../helper';
import AddAttachmentModal from './add-attachment';
import DeleteModal from '../../../../components/common-modal/delete-modal';
import moment from 'moment';
import { url as globalurl } from '../../../../global';
import Excel from "../../../../assets/images/excel-file.png";
import Csv from "../../../../assets/images/csv_file.png";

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

  const fetchProjectAttachment = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetProjectAttachmentList(updateItem?.id);
      if (status === 200) {
        setAttachments(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    fetchProjectAttachment();
  }, []);

  const handleAttachmentDelete = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await AttachmentDelete(attachmentItems?.id);
      if (status === 200) {
        setShowDelete(false);
        setAttachments(prev => prev?.filter(item => item?.id !== attachmentItems?.id));
        setAttachmentItems('');
        toast.success(data?.message);
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);
    }
  };
  const handleAttachmentDownload = async (item) => {
    try {
      var url = globalurl + `/project-attachment/` + item?.id + `/download`;
      window.open(url, '_blank');
    } catch (error) {
      errorToast(error);
    }
  };
  return (
    <>
      <div className='tab-content-block'>
        <div className='tab-title project-user-wrap'>
          <span>Attachment</span>
          <div className='project-btn-wrap'>
            <button className="btn btn-service" onClick={handleAddShow}>
              <i className="bi bi-paperclip"></i> Add File
            </button>
          </div>
        </div>
        <div className='tab-body'>
          <div className="project-user-wrap">
            {loading ? <LoadingMessage className="page-loading" /> : <>
              {attachments?.length > 0 ? <div className='attachment-list row g-3'>
                {isArrayValid(attachments)?.map((item, i) => {
                  const fileformet = item?.attachment?.split(".");
                  const pdfurl = fileformet?.slice(-1)[0];
                  return (
                    <div className='col-md-6 col-xl-3' key={i}>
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
                          <button className="p-1 text-primary" onClick={() => handleAttachmentDownload(item)} >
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
              </div> : ''}
            </>}
            {/* <div className='project-btn-wrap user-modal-footer'>
          <button className="btn btn-service" onClick={handleAddShow}>
            <i className="bi bi-paperclip"></i> Add File
          </button>
        </div> */}
          </div>
        </div>
      </div>
      <AddAttachmentModal
        show={addModalshow}
        onHide={handleAddClose}
        updateItem={updateItem}
        fetchProjectAttachment={fetchProjectAttachment}
      />
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Attachment File'
        btnComponent={<button type="button" onClick={handleAttachmentDelete} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default ProjectAttachment
