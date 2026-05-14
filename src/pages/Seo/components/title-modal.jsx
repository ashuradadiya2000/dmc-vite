import React, { useEffect, useState } from 'react'
import { AddTitle, DeleteTitle, TitleList, UpdateTitle } from '../../../services/seo';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';
import * as Yup from "yup";
import { Spinner } from 'react-bootstrap';
import moment from 'moment';
import { errorToast, isArrayValid, LoadingMessage } from '../../../helper';
import { Link } from 'react-router-dom';

const EditTitleModal = ({ setEditShow, handleEditClose, titleId }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [titleData, setTitleData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [disableTitle, setDisableTitle] = useState(false);
  const [titleValue, setTitleValue] = useState({
    title: null,
  });
  const optimizations_id = localStorage.getItem('optimizations_id');
  const optimizations_url = localStorage.getItem('optimizations_url') && atob(localStorage.getItem('optimizations_url'));

  const { values, handleSubmit, handleChange, errors, touched, handleReset } = useFormik({
    initialValues: {
      title: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().min(2, "Mininum 2 characters").required("Please enter your new title.")
    }),

    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = await AddTitle(optimizations_id, formData);
        if (status === 200) {
          toast.success(data?.message);
          // setEditShow(false);
          await FetchTitleList();
          handleReset();
        }
        setIsProcessing(false);
      } catch (error) {
         
        setIsProcessing(false);
        setEditShow(false);
        errorToast(error);
      }
    }
  });

  const handleUpdateSubmit = async () => {
    try {
      setIsLoading(true);
      let error = {};
      if (titleValue?.title === '' || titleValue?.title === null || titleValue?.title === undefined) {
        error.title = 'Please select your title.';
      }
      setTitleValue({ ...titleValue, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('title', titleValue?.title);
        var { data, status } = await UpdateTitle(titleValue?.id, formData);
        if (status === 200) {
          await FetchTitleList();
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
    setTitleValue(null);
  };

  const handleChangeFields = (e) => {
    setTitleValue({ ...titleValue, [e.target.name]: e.target.value });
  };

  const handleEditeField = (item) => {
    setTitleValue(item);
    setDisableTitle(true);
  };

  useEffect(() => {
    FetchTitleList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [titleId]);

  const FetchTitleList = async () => {
    try {
      setLoading(true);
      const { data, status } = await TitleList(titleId);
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
      const { data, status } = await DeleteTitle(item?.id);
      if (status === 200) {
        setTitleValue(null)
        setDisableTitle(false);
        toast.success(data?.message);
        await FetchTitleList();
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
                <span className='small-title'>Title:</span>
                <p>
                  {item?.title ?? item?.title}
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
              value={titleValue?.title ?? ''}
              onChange={handleChangeFields}
              disabled={titleValue?.title == null}
            />
            <button className='btn btn-primary btn-sm ms-2' disabled={isLoading} type="submit" onClick={handleUpdateSubmit}>
              Update {isLoading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
          {titleValue?.errors && (
            <small className="text-danger">{titleValue?.errors?.title}</small>
          )}
        </div>
      }

      <form onSubmit={handleSubmit}>
        <div className='form-group mb-3'>
          <label className="form-label">New suggested Title: <span>({values?.title?.length || 0}/50)</span></label>
          <input
            className="form-control"
            type="text"
            placeholder="Add new title here..."
            name="title"
            value={values?.title}
            onChange={handleChange}
            disabled={titleData?.length > 1}
            maxLength={50}
          />
          {errors?.title && touched?.title && (
            <small className="text-danger">{errors?.title}</small>
          )}
        </div>
        <div className="action-btn-block">
          <button className="btn btn-secondary btn-sm me-2 min-100" type="button" onClick={handleEditClose}>Cancel</button>
          <button className='btn btn-primary btn-sm min-100' type="submit" disabled={titleData?.length > 1 || isProcessing}> Save {isProcessing ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-right-line font-size-16 ms-2"></i>}
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditTitleModal
