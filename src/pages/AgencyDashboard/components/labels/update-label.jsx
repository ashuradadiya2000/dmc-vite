import React, { useEffect, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from 'react-toastify';
import { GetLabelDetail, LabelUpdate } from '../../../../services/agency-dashboard';
import { ColorPicker, useColor } from 'react-color-palette';
import { errorToast, navigateApiCall } from '../../../../helper';
import { useNavigate } from 'react-router-dom';

const UpdateLabelModal = ({ show, onHide, updateItem, fetchProjectLabel }) => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [labelItem, setLabelItem] = useState(null);
  const [color, setColor] = useColor("#561ecb");

  useEffect(() => {
    if (updateItem?.id === null || updateItem?.id === '' || updateItem?.id === undefined) return;
    fetchLabelDetail();
  }, [updateItem?.id]);

  const fetchLabelDetail = async () => {
    try {
      const { data, status } = await GetLabelDetail(updateItem?.id);
      if (status === 200) {
        setLabelItem(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const { values, handleSubmit, handleChange, errors, touched, setErrors, handleReset, setFieldValue } = useFormik({
    initialValues: {
      project_id: labelItem?.project_id,
      label: labelItem?.label?.toLowerCase() || "",
      color: labelItem?.color || "",
    },
    validationSchema: Yup.object({
      label: Yup.string().trim().required("Please enter your label name."),
      color: Yup.string().required("Please select your color."),
    }),
    enableReinitialize: true,
    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = await LabelUpdate(updateItem?.id, formData);
        if (status === 200) {
          toast.success(data?.message);
          await fetchProjectLabel();
          navigateApiCall(navigate, { checkprojecttable: 1 });
          onHide();
          handleReset();
        }
        setIsProcessing(false);
      } catch (error) {
        setIsProcessing(false);
        errorToast(error);
      }
    }
  });

  const handleClose = () => {
    onHide();
    document.body.click();
    setErrors({});
  }
  return (
    <>
      <Modal
        backdropClassName="backdrop-overly"
        className="agency-modal"
        show={show}
        onHide={handleClose}
        size={'md'}
        centered
        backdrop="static"
      >
        <>
          <div className="modal-header">
            <h5 className="modal-title">Update Labels</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <div className='form-group mb-0'>
              <div className='label-color-block p-0'>
                <div className="mb-3 text-start">
                  <label className="form-label">Name</label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Add Name"
                    name="label"
                    value={values?.label ?? ''}
                    onChange={handleChange}
                  />
                  {errors?.label && touched?.label && (
                    <small className="text-danger">{errors?.label}</small>
                  )}
                </div>

                <ColorPicker
                  hideInput={["hsv"]}
                  color={color || { hex: "#561ecb" }}
                  onChange={(item) => {
                    if (item && item?.hex) {
                      setColor(item);
                      setFieldValue("color", item?.hex);
                    }
                  }}
                />
                <div className="action-block">
                  <button className='btn btn-secondary btn-sm' onClick={handleClose}>Cancel</button>
                  <button className='btn btn-primary btn-sm' disabled={isProcessing} onClick={handleSubmit} type="submit">
                    Update {isProcessing ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-right-line"></i>}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default UpdateLabelModal
