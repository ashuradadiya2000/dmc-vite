import React, { useEffect, useState } from 'react'
import { AddDesc, DeleteDesc, DescList, UpdateDesc } from '../../../services/seo';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';
import * as Yup from "yup";
import { Spinner } from 'react-bootstrap';
import moment from 'moment';
import { errorToast, isArrayValid, LoadingMessage } from '../../../helper';
import { Link } from 'react-router-dom';

const EditDescModal = ({ setEditDescShow, handleEditDesClose, titleId }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [titleData, setTitleData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [disableTitle, setDisableTitle] = useState(false);
  const [descValue, setDescValue] = useState({
    desc: null,
  });
  const optimizations_url = localStorage.getItem('optimizations_url') && atob(localStorage.getItem('optimizations_url'));

  const { values, handleSubmit, handleChange, errors, touched, handleReset } = useFormik({
    initialValues: {
      desc: "",
    },
    validationSchema: Yup.object({
      desc: Yup.string().min(5, "Mininum 5 characters").required("Please enter your new Discription.")
    }),

    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = await AddDesc(titleId, formData);
        if (status === 200) {
          toast.success(data?.message);
          await FetchDescList();
          handleReset();
        }
        setIsProcessing(false);
      } catch (error) {
         
        setIsProcessing(false);
        setEditDescShow(false);
        errorToast(error);
      }
    }
  });

  const handleUpdateSubmit = async () => {
    try {
      setIsLoading(true);
      let error = {};
      if (descValue?.desc === '' || descValue?.desc === null || descValue?.desc === undefined) {
        error.desc = 'Please select your title.';
      }
      setDescValue({ ...descValue, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('desc', descValue?.desc);
        var { data, status } = await UpdateDesc(descValue?.id, formData);
        if (status === 200) {
          await FetchDescList();
          setDisableTitle(false);
          toast.success(data?.message);
        }
      }
      setIsLoading(false);
    } catch (error) {
      
      setIsLoading(false);
      setDisableTitle(false);
      document.body.click();
      errorToast(error);
    }
    setDescValue(null);
  };

  const handleChangeFields = (e) => {
    setDescValue({ ...descValue, [e.target.name]: e.target.value });
  };

  const handleEditeField = (item) => {
    setDescValue(item);
    setDisableTitle(true);
  };

  useEffect(() => {
    FetchDescList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [titleId]);

  const FetchDescList = async () => {
    try {
      setLoading(true);
      const { data, status } = await DescList(titleId);
      if (status === 200) {
        setTitleData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      errorToast(error);
    }
  };

  const handleTitleDelete = async (item) => {
    try {
      const { data, status } = await DeleteDesc(item?.id);
      if (status === 200) {
        setDescValue(null)
        setDisableTitle(false);
        toast.success(data?.message);
        await FetchDescList();
      }
    } catch (error) {
      
      errorToast(error);
    }
  };

  return (
    <div className="modal-body title-modal">
      <div className='list-item'>
        <span className='small-title'>URL:</span>
        {optimizations_url ? <div className='tag-link'> {optimizations_url} <Link target='_blank' to={optimizations_url}><i className="ri-external-link-fill"></i></Link> </div> : ''}
      </div>
      {loading ? <LoadingMessage /> : <>
        <ul className='title-list-item'>
          {isArrayValid(titleData)?.map((item, i) => {
            return (
              <li key={i}>
                <p>
                  <span className='small-title'>Meta Description:</span>
                  {item?.desc ?? item?.desc}
                  {item?.is_manual == 1 ? <>
                    <div className="action-btn ms-1">
                      <button className="text-danger" onClick={() => handleTitleDelete(item)}>
                        <i className="ri-delete-bin-5-fill font-size-16"></i>
                      </button>
                    </div>
                  </> : ''}
                </p>
                <span className='date-list'>{moment(item?.updated_at).format("DD MMM YYYY")}</span>
              </li>
            );
          })}
        </ul>
      </>}
      {disableTitle &&
        <div className="form-group mb-3">
          <div className='d-flex align-items-center'>
            <input
              className="form-control"
              type="text"
              placeholder="If you want to update anchor, Click on anchors edit icon"
              name="title"
              value={descValue?.desc ?? ''}
              onChange={handleChangeFields}
              disabled={descValue?.desc == null}
            />
            <button className='btn btn-primary btn-sm ms-2' disabled={isLoading} type="submit" onClick={handleUpdateSubmit}>
              Update {isLoading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
          {descValue?.errors && (
            <small className="text-danger">{descValue?.errors?.desc}</small>
          )}
        </div>
      }

      <form onSubmit={handleSubmit}>
        <div className='form-group mb-3'>
          <label className="form-label">New suggested Description: <span> ({values?.desc?.length || 0}/200) </span></label>
          <textarea
            className="form-control"
            type="text"
            placeholder="Add new description here..."
            name="desc"
            value={values?.desc}
            onChange={handleChange}
            disabled={titleData?.length > 1}
            rows="4"
            maxLength={200}
          ></textarea>
          {errors?.desc && touched?.desc && (
            <small className="text-danger">{errors?.desc}</small>
          )}
        </div>
        <div className="action-btn-block">
          <button className="btn btn-secondary btn-sm me-2" type="button" onClick={handleEditDesClose}>Cancel</button>
          <button className='btn btn-primary btn-sm' type="submit" disabled={titleData?.length > 1 || isProcessing}>
            Save {isProcessing ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-right-line font-size-16 ms-2"></i>}
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditDescModal
