import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { FbUpdatePost } from '../../../../../../services/facebook-meta';
import { errorToast } from '../../../../../../helper';

const UpdateList = ({ setUpdateShow, InstaGetPostData, postItem }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { id } = useParams();
  const fb_insight_token = localStorage.getItem('fb_insight_token');
  const [postValue, setPostValue] = useState({
    message: null,
    errors: null
  });

  useEffect(() => {
    if (postItem) {
      setPostValue(postItem);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postItem]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      let error = {};
      if (postValue?.message === '' || postValue?.message === null || postValue?.message === undefined) {
        error.message = 'Please select your Caption!';
      }
      setPostValue({ ...postValue, errors: error });
      if (Object.keys(error)?.length == 0) {
        const payload = {
          project_id: atob(id),
          post_id: postItem?.id,
          message: postValue?.message,
          access_token: fb_insight_token
        }
        var { data, status } = await FbUpdatePost(payload);
        if (status === 200) {
          toast.success(data?.message);
          setUpdateShow(false);
          await InstaGetPostData();
        }
      }
      setIsProcessing(false);
    } catch (error) {
      
      setIsProcessing(false);
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    setPostValue({ ...postValue, [e.target.name]: e.target.value });
  };
  return (
    <div className="modal-body">
      <form onSubmit={handleSubmit}>
        <div className='form-group mb-3'>
          <label className="form-label">Message</label>
          <textarea
            className="form-control"
            type="text"
            placeholder="Enter Message"
            name="message"
            value={postValue?.message}
            onChange={handleChangeFields}
            rows="5"
          >
          </textarea>
          {postValue?.errors && (
            <small className="text-danger">{postValue?.errors?.message}</small>
          )}
        </div>
        <div className="form-group text-end">
          <button className='btn btn-primary btn-sm' disabled={isProcessing} type="submit" >
            Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </form>
    </div>
  )
}

export default UpdateList