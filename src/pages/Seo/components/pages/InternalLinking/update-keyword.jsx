import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { UpdateKeyword } from '../../../../../services/seo';
import { Spinner } from 'react-bootstrap';
import { errorToast, isArrayValid } from '../../../../../helper';

const UpdateKeywordModal = ({ FetchSeoDetails, selectedKeyword }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const [keywordValue, setKeywordValue] = useState({
    keyword: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!keywordValue) {
        toast.error('If you want to update anchor, Click on anchors edit icon');
        return;
      }
      setIsProcessing(true);
      let error = {};
      if (keywordValue?.keyword === '' || keywordValue?.keyword === null || keywordValue?.keyword === undefined) {
        error.keyword = 'Please select your anchor!';
      }
      setKeywordValue({ ...keywordValue, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('keyword', keywordValue?.keyword);
        var { data, status } = await UpdateKeyword(keywordValue?.id, formData);
        if (status === 200) {
          await FetchSeoDetails();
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
    setKeywordValue(null);
  };
  const handleChangeFields = (e) => {
    setKeywordValue({ ...keywordValue, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    document.body.click();
    setKeywordValue(null);
  }

  return (
    <div className="modal-body">
      <h6>Update Anchor</h6>
      <ul className='update-keyword-list mb-3'>
        {isArrayValid(selectedKeyword?.int_link_keywords)?.map((item, i) => {
          return (
            <>{item?.is_delete == 0 ?
              <li key={i}>
                <span>{item?.keyword}</span>
                <span onClick={() => { setKeywordValue(item) }} className='edit-icon'><i className="ri-pencil-fill font-size-16"></i></span>
              </li> : ''}
            </>
          );
        })}
      </ul>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <input
            className="form-control"
            type="text"
            placeholder="If you want to update anchor, Click on anchors edit icon"
            name="keyword"
            value={keywordValue?.keyword ?? ''}
            onChange={handleChangeFields}
            disabled={keywordValue?.keyword == null}
          />
          {keywordValue?.errors && (
            <small className="text-danger">{keywordValue?.errors?.keyword}</small>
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
  )
}

export default UpdateKeywordModal
