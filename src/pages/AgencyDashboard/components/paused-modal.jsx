import React, { useState } from 'react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorToast, navigateApiCall } from '../../../helper';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { changeProjectStatus } from '../../../services/projects';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DatePicker from 'react-multi-date-picker';
import TextEditorSection from '../../Report/components/Formatting/text-editor';
import { CommentEditorConfig } from '../../../components/EditorToolbar';

const PausedModal = ({ item, handleClose, setProjectUpdate, agency_dashboard, setClientProfileItem }) => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);

  const { values, handleSubmit, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        comment: "",
        ...(item?.is_active === 1 && { paused_date: "" }),
        commented_user_id: userInfo?.id,
        color_code: item?.is_active === 1 ? '#FFD6D6' : '#FFF6D6',
      },
      validationSchema: Yup.object({
        comment: Yup.string().trim().required("Please enter your comment."),
        paused_date: Yup.string().when([], {
          is: () => item?.is_active === 1,
          then: (schema) => schema.required("Please enter paused date."),
          otherwise: (schema) => schema.notRequired(),
        }),
      }),
      onSubmit: async (formData) => {
        try {
          setIsProcessing(true);
          const { data, status } = await changeProjectStatus(item?.id, formData);
          if (status === 200) {
            toast.success(data?.message);
            handleClose();
            handleReset();
            setClientProfileItem((prev) => ({
              ...prev,
              is_active: data?.data?.is_active,
            }));
            navigateApiCall(navigate, { checkagoverview: 1 });
            if (agency_dashboard) {
              setProjectUpdate(true);
            }
          }
          setIsProcessing(false);
        } catch (error) {
          setIsProcessing(false);
          errorToast(error);
        }
      },
    });

  return (
    <div className='modal-body p-4 agency-dashboard-overview'>
      <div className='title-list-block'>
        <h5 className='mb-0'>Reason for {item?.is_active === 1 ? 'DeActive' : 'Renew'}</h5>
      </div>
      <div className="form-group mb-3">
        <TextEditorSection
          placeholder="Type your answer here.."
          config={CommentEditorConfig}
          value={values?.comment ?? ''}
          onChange={(val) => setFieldValue("comment", val || null)}
        />
        {errors?.comment && touched?.comment && (
          <small className="text-danger">{errors?.comment}</small>
        )}
      </div>
      {item?.is_active === 1 ? <div className="form-group mb-3">
        <label className="form-label">Deactivated Date <span className="text-danger">*</span></label>
        <div className='daterangepicker-block coupon-datepicker'>
          <DatePicker
            highlightToday={false}
            name="paused_date"
            // maxDate={today}
            value={values?.paused_date ?? ''}
            placeholder="Select date"
            onChange={(date) => {
              setFieldValue("paused_date", date.format("YYYY-MM-DD"));
            }}
          />
        </div>
        {errors?.paused_date && touched?.paused_date && (
          <small className="text-danger">{errors?.paused_date}</small>
        )}
      </div> : ''}
      <div className="form-group text-end">
        <button className='btn btn-sm btn-secondary rounded-2 min-100 me-2' onClick={handleClose}>Cancel</button>
        <button className="btn btn-sm btn-primary rounded-2 gap-2" disabled={isProcessing} onClick={handleSubmit}>
          {item?.is_active === 1 ? 'DeActive' : 'Renew'} Project {isProcessing && <Spinner className="ms-2" size="sm" />}
        </button>
      </div>
    </div>
  );
}

export default PausedModal