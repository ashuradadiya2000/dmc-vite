import React, { useState } from 'react'
import { Form, Spinner } from 'react-bootstrap'
import { DeleteKeyword } from '../../../../../services/seo';
import { toast } from 'react-toastify';
import { errorToast, isArrayValid } from '../../../../../helper';

const DeleteKeywordModal = ({ FetchSeoDetails, selectedKeyword, linkId }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectkeywordsId, setSelectkeywordsId] = useState([]);

  const handleDeleteKeyword = async () => {
    try {
      if (!selectkeywordsId?.length) {
        toast.error('Please select keywords!');
        return;
      }
      if (selectkeywordsId && selectkeywordsId?.length > 0) {
        let payload = {
          intLinkId: linkId,
          intKeywordsIds: selectkeywordsId,
        };
        setIsProcessing(true);
        var { data, status } = await DeleteKeyword(payload);
        if (status === 200) {
          toast.success(data?.message);
          document.body.click();
          await FetchSeoDetails();
        }
        setIsProcessing(false);
      }
    } catch (error) {
      setIsProcessing(false);
      document.body.click();
       
      errorToast(error);
    }
  };

  const handleOnSelect = (e, id) => {
    if (e?.target?.checked) {
      if (!selectkeywordsId.includes(id)) {
        setSelectkeywordsId([...selectkeywordsId, id]);
      }
    } else {
      setSelectkeywordsId(selectkeywordsId.filter((el) => el != id));
    }
  };

  const handleClose = () => {
    document.body.click();
    setSelectkeywordsId([]);
    setIsProcessing(false);
  }
  return (
    <>
      <div className="modal-body">
        <h6>Select Anchor To Delete</h6>
        <ul className='delete-keyword-list'>
          {isArrayValid(selectedKeyword)?.map((item, i) => {
            return (
              <>
                {item?.is_delete == 0 &&
                  <li key={i}>
                    <Form.Check
                      type="checkbox"
                      name="keyword"
                      // disabled={item?.is_delete == 1}
                      id={item?.id}
                      label={item?.is_delete == 1 ? <span className='text-decoration-line-through'>{item?.keyword}</span> : <span>{item?.keyword}</span>}
                      checked={selectkeywordsId?.includes(item?.id)}
                      onChange={(e) => handleOnSelect(e, item?.id)}
                    />
                  </li>
                }
              </>
            );
          })}
        </ul>
        <div className="action-btn">
          <button className='btn btn-primary btn-sm min-w-100 me-2' disabled={isProcessing} type="submit" onClick={handleDeleteKeyword}>
            Delete {isProcessing && <Spinner className="ms-2" size='sm' />}
          </button>
          <button className="btn btn-secondary btn-sm min-w-100" type="button" onClick={handleClose}>Cancel</button>
        </div>
      </div>
    </>
  )
}

export default DeleteKeywordModal
