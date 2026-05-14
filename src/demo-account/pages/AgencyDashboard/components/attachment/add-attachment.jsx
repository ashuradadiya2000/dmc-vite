import React, { useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { FileUplodeIcons } from '../../../../../components/icons/icons';
import { isArrayValid } from '../../../../../helper';
import Excel from "../../../../../assets/images/excel-file.png";
import Csv from "../../../../../assets/images/csv_file.png";

const AddAttachmentModal = ({ show, onHide }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [attachmentFile, setAttachmentFile] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [errors, setErrors] = useState('');

  const handleClose = () => {
    onHide();
    setErrors('');
    setUploadedImages([]);
    setAttachmentFile([]);
    document.body.click();
  }

  const handleFileUpload = (files) => {
    setAttachmentFile((prevData) => [...(prevData || []), ...files]);
    const newUploadedImages = [...uploadedImages];
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        newUploadedImages.push({ name: file.name, data: reader.result, type: file.type });
        setUploadedImages([...newUploadedImages]);
        setErrors('');
      };
      reader.readAsDataURL(file);
    });
  };

  // Handle drag-and-drop
  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    handleFileUpload(files);
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    handleFileUpload(files);
  };

  // Remove uploaded file
  const handleImageRemove = (index) => {
    const newUploadedImages = [...uploadedImages];
    newUploadedImages.splice(index, 1);
    setUploadedImages(newUploadedImages);
    const newUploaded = [...attachmentFile];
    newUploaded.splice(index, 1);
    setAttachmentFile(newUploaded);
  };

  return (
    <>
      <Modal
        backdropClassName="backdrop-overly"
        className="agency-modal"
        show={show}
        onHide={handleClose}
        size={'lg'}
        centered
      >
        <>
          <div className="modal-header">
            <h5 className="modal-title">File Upload</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <div className='form-group'>
              <div className="attachment-image-input">
                <div
                  className="drop-zone"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                >
                  {uploadedImages?.length > 0 ? (
                    <div className="attachment-images row g-2">
                      {isArrayValid(uploadedImages)?.map((item, index) => {
                        const fileformet = item?.type?.split("/");
                        const pdfurl = fileformet?.slice(-1)[0];
                        return (
                          <div className='col-md-6 col-lg-4' key={index}>
                            <div className="attachment-card">
                              <div className="file-thumbnail">
                                {pdfurl === 'pdf' ? <iframe
                                  src={item?.data}
                                  style={{ height: "70px", width: "98px" }}
                                  title="PDF Viewer"
                                  allowFullScreen
                                /> :
                                  <img src={pdfurl === 'csv' ? Csv : item?.name?.endsWith(".xlsx") ? Excel : item?.data} alt="" className={`uploaded-image ${pdfurl === 'csv' || item?.name?.endsWith(".xlsx") ? 'csv-excel-img' : ''}`} title={item?.name}/>
                                }
                              </div>
                              <div className='action-btn'>
                                <button className="text-danger p-1 text-primary" onClick={() => handleImageRemove(index)}>
                                  <i className="ri-close-fill"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="attachment-img">
                      <label htmlFor="image1">
                        <FileUplodeIcons />
                        <span>Click or drag file to this area to upload</span>
                      </label>
                      <input
                        type="file"
                        id="image1"
                        className="form-control"
                        accept=".jpeg, .png, .jpg, .svg, .pdf, .csv, .xlsx, .xls"
                        hidden
                        multiple
                        onChange={handleFileChange}
                      />
                    </div>
                  )}
                </div>
              </div>
              {errors && <small className="text-danger">{errors}</small>}
            </div>
            <div className="action-block justify-content-between d-flex gap-10">
              <div className='image-input'>
                <label htmlFor="imagelist" className='btn btn-primary btn-sm'>
                  Add Image <i className="ri-pencil-fill"></i>
                </label>
                <input
                  type="file"
                  id="imagelist"
                  className="form-control"
                  accept=".jpeg, .png, .jpg, .svg, .pdf, .csv, .xlsx, .xls"
                  hidden
                  multiple
                  onChange={handleFileChange}
                />
              </div>
              <button className='btn btn-primary btn-sm' disabled={isProcessing} type="submit">
                Save {isProcessing ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-right-line"></i>}
              </button>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default AddAttachmentModal
