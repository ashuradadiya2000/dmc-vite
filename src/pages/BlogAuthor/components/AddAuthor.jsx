import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { AddAuthors } from '../../../services/blog-author';
import { errorToast } from '../../../helper';

const AddAuthorModal = ({ fetchGoogleAuthorsList, setShow }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [addAuthor, setAddAuthor] = useState({
    name: null,
    desc: null,
    image: null,
    errors: null,
  });

  const handleAddAuthor = async (e) => {
    e.preventDefault();
    try {
      const maxSize = 2 * 1024 * 1024;
      let error = {};
      if (addAuthor?.name === '' || addAuthor?.name === null || addAuthor?.name === undefined) {
        error.name = 'Please fill this required field!';
      }
      if (addAuthor?.desc === '' || addAuthor?.desc === null || addAuthor?.desc === undefined) {
        error.desc = 'Please fill this required field!';
      }
      if (!file || !file[0] || file[0].size > maxSize) {
        error.image = 'Please upload a file smaller than 2 MB';
      }
      setAddAuthor({ ...addAuthor, errors: error });
      setIsProcessing(true);
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('name', addAuthor?.name);
        formData.append('desc', addAuthor?.desc);
        formData.append('image', file[0]);
        var { data, status } = await AddAuthors(formData);
        if (status === 200) {
          await fetchGoogleAuthorsList();
          toast.success(data?.message);
          setShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setIsProcessing(false);
    } catch (error) {
       
      setIsProcessing(false);
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    setAddAuthor({ ...addAuthor, [e.target.name]: e.target.value });
  };
  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleAddAuthor}>
          <div className='row'>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Author Name<span className="text-danger">*</span></label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter name"
                value={addAuthor?.name ?? ''}
                onChange={handleChangeFields}
                name="name"
              />
              {addAuthor?.errors && <small className="text-danger">{addAuthor?.errors?.name}</small>}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Description<span className="text-danger">*</span></label>
              <textarea
                type="text"
                className="form-control"
                placeholder="Enter description"
                value={addAuthor?.desc ?? ''}
                onChange={handleChangeFields}
                name="desc"
              ></textarea>
              {addAuthor?.errors && <small className="text-danger">{addAuthor?.errors?.desc}</small>}
            </div>
            <div className='mb-3 form-group col-lg-6'>
              <label className="form-label d-block">Image <span className="text-danger">*</span></label>
              <div className='author-img'>
                <div className="blog-img">
                  {file &&
                    <img
                      className="inner-img"
                      alt={addAuthor?.title}
                      src={file && file?.length ? URL.createObjectURL(file[0]) : addAuthor?.image_url ? addAuthor?.image_url : ''}
                    />}
                </div>
                <div className="image-input">
                  <label htmlFor="image" className="form-label mb-0">
                    <i className="ri-pencil-fill"></i>
                  </label>
                  <input
                    type="file"
                    id="image"
                    className="form-control"
                    accept="image/*"
                    hidden
                    onChange={(e) => setFile(e.target.files)}
                  />
                </div>
              </div>
              {!fileError && addAuthor?.errors && <small className="text-danger d-block mt-1">{addAuthor?.errors?.image}</small>}
              {fileError && <small className="text-danger d-block mt-1">{fileError}</small>}
            </div>
          </div>
          <div className="action-btn text-end">
            <button type="submit" style={{ minWidth: '78px' }} disabled={isProcessing} className="btn btn-primary btn-sm">
              Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddAuthorModal;
