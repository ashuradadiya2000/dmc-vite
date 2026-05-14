import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { Spinner } from 'react-bootstrap';
import { BlogAuthorsDetails, UpdateAuthors } from '../../../services/blog-author';
import { errorToast } from '../../../helper';

const UpdateAuthorModal = ({ fetchGoogleAuthorsList, setUpdateShow, itemId }) => {
  const { token } = useSelector((state) => state?.user);
  const [isProcessing, setIsProcessing] = useState(false);
  const [file, setFile] = useState(null);
  const [updateAuthor, setUpdateAuthor] = useState({
    name: null,
    desc: null,
    image: null,
    errors: null,
  });

  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, itemId]);

  const fetchById = async () => {
    try {
      var { data, status } = await BlogAuthorsDetails(itemId);
      if (status === 200) {
        setUpdateAuthor(data?.data);
      }
    } catch (error) {
      
    }
  };

  const handleUpdateAuthor = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      let error = {};
      if (updateAuthor?.name === '' || updateAuthor?.name === null || updateAuthor?.name === undefined) {
        error.name = 'Please fill this required field!';
      }
      if (updateAuthor?.desc === '' || updateAuthor?.desc === null || updateAuthor?.desc === undefined) {
        error.desc = 'Please fill this required field!';
      }
      setUpdateAuthor({ ...updateAuthor, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('name', updateAuthor?.name);
        formData.append('desc', updateAuthor?.desc);
        if (file && file[0]) {
          formData.append("image", file[0]);
        }
        var { data, status } = await UpdateAuthors(itemId, formData);
        if (status === 200) {
          await fetchGoogleAuthorsList();
          toast.success(data?.message);
          setUpdateShow(false);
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
    setUpdateAuthor({ ...updateAuthor, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleUpdateAuthor}>
          <div className='row'>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Author Name <span className="text-danger">*</span></label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter name"
                value={updateAuthor?.name ?? ''}
                onChange={handleChangeFields}
                name="name"
              />
              {updateAuthor?.errors && (
                <small className="text-danger">{updateAuthor?.errors?.name}</small>
              )}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Description<span className="text-danger">*</span></label>
              <textarea
                type="text"
                className="form-control"
                placeholder="Enter description"
                value={updateAuthor?.desc ?? ''}
                onChange={handleChangeFields}
                name="desc"
              >
              </textarea>
              {updateAuthor?.errors && (
                <small className="text-danger">{updateAuthor?.errors?.desc}</small>
              )}
            </div>
            <div className='mb-3 form-group col-lg-6'>
              <label className="form-label d-block">Image <span className="text-danger">*</span></label>
              <div className='author-img'>
                <div className="blog-img">
                  {updateAuthor?.image_url && (
                    <img
                      className="inner-img"
                      alt={updateAuthor?.title}
                      src={file && file?.length ? URL.createObjectURL(file[0]) : updateAuthor?.image_url ? updateAuthor?.image_url : ""}
                    />
                  )}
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
              {updateAuthor?.errors && <small className="text-danger d-block mt-1">{updateAuthor?.errors?.image}</small>}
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

export default UpdateAuthorModal;
