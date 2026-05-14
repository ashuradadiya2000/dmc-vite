import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { ExternalNoteDetail, UpdateExternalNote } from '../../../../../services/seo';
import { Spinner } from 'react-bootstrap';
import { errorToast } from '../../../../../helper';

const UpdateLink = ({ FetchExternalDetails, linkId, items }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [linkValue, setLinkValue] = useState({
    note: null,
    errors: null
  });
  const handleSelect = () => {
    fetchById();
    setDropdownOpen(true);
  };

  const fetchById = async () => {
    try {
      var { data, status } = await ExternalNoteDetail(linkId);
      if (status === 200) {
        setLinkValue(data?.data);
      }
    } catch (error) {
      
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      let error = {};
      if (linkValue?.note === '' || linkValue?.note === null || linkValue?.note === undefined) {
        error.note = 'Please select your anchor!';
      }
      setLinkValue({ ...linkValue, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('note', linkValue?.note);
        var { data, status } = await UpdateExternalNote(linkId, formData);
        if (status === 200) {
          await FetchExternalDetails();
          document.body.click();
          toast.success(data?.message);
        }
      }
      setIsProcessing(false);
    } catch (error) {
      
      setIsProcessing(false);
      document.body.click();
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    setLinkValue({ ...linkValue, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    document.body.click();
    setLinkValue(null);
    setDropdownOpen(false);
  }

  return (
    <>
      <div className="dropdown external-link-dropdown ms-2">
        <button className="btn text-primary p-1 dropdown-toggle" disabled={!items?.note?.length > 0} type="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" onClick={handleSelect}>
          <i className="ri-pencil-fill font-size-16"></i>
        </button>
        <ul className={dropdownOpen ? 'dropdown-menu show' : 'dropdown-menu'}>
          <div className="modal-body">
            <h6>Update Link</h6>
            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <textarea
                  className="form-control"
                  type="text"
                  placeholder="You can edit your Lorem Ipsum notes here"
                  name="note"
                  value={linkValue?.note ?? ''}
                  onChange={handleChangeFields}
                  rows="5"
                ></textarea>
                {linkValue?.errors && (
                  <small className="text-danger">{linkValue?.errors?.note}</small>
                )}
              </div>
              <div className="action-btn text-end">
                <button className='btn btn-primary btn-sm min-w-100 me-2' disabled={isProcessing} type="submit">
                  Update {isProcessing && <Spinner className="ms-2" size='sm' />}
                </button>
                <button className="btn btn-secondary btn-sm min-w-100" type="button" onClick={handleClose}>Cancel</button>
              </div>
            </form>
          </div>
        </ul>
      </div>
    </>
  )
}

export default UpdateLink
