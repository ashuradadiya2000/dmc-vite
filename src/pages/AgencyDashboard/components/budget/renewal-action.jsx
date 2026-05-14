import React, { useState } from "react";
import { toast } from "react-toastify";
import { errorToast } from "../../../../helper";
import { useFormik } from "formik";
import * as Yup from "yup";
import { RenewalStatus } from "../../../../services/agency-dashboard";
import { Modal, Spinner } from "react-bootstrap";

const RenewalModal = ({ item, handleAddShow, setSelectServices }) => {
  const [isActive, setIsActive] = useState(item);
  const [renewalModal, setRenewalModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleClose = () => setRenewalModal(false);
  const handleShow = () => setRenewalModal(true);

  const { values, handleSubmit, handleChange, errors, touched, handleReset } =
    useFormik({
      initialValues: {
        comment: "",
        color_code: isActive?.is_auto_renewal === 1 ? "#FFD6D6" : "#FFF6D6",
      },
      validationSchema: Yup.object({
        comment: Yup.string().trim().required("Please enter your comment."),
      }),
      onSubmit: async (formData) => {
        try {
          setIsProcessing(true);
          const { data, status } = await RenewalStatus(item?.id, formData);

          if (status === 200) {
            toast.success(data?.message);
            handleClose();
            handleReset();

            // update checkbox state after API success
            setIsActive((prev) => ({
              ...prev,
              is_auto_renewal: data?.data?.is_auto_renewal,
            }));
          }

          setIsProcessing(false);
        } catch (error) {
          setIsProcessing(false);
          errorToast(error);
        }
      },
    });

  const handleRenewal = () => {
    if (isActive?.is_auto_renewal === 0) {
      setSelectServices(isActive);
      handleAddShow();
    } else {
      handleShow();
    }
  }
  return (
    <>
      {/* disabled={Boolean(isActive?.is_auto_renewal === 0)} */}
      <button className='btn btn-sm btn-yellow' onClick={handleRenewal}>
        <i className="ri-shut-down-line font-size-16"></i> {isActive?.is_auto_renewal === 0 ? 'Renew' : 'Pause'}
      </button>
      <Modal
        backdropClassName="backdrop-overly"
        backdrop="static"
        keyboard={false}
        className="agency-overview-modal"
        size="lg"
        show={renewalModal}
        onHide={handleClose}
        centered
      >
        <div className="modal-body p-4 agency-dashboard-overview">
          <div className="title-list-block">
            <h5 className="mb-0">
              Reason for {isActive?.is_auto_renewal === 1 ? "Pause" : "Renew"}
            </h5>
          </div>

          {/* Comment */}
          <div className="form-group mb-3">
            <textarea
              className="form-control"
              placeholder="Type your answer here.."
              name="comment"
              value={values?.comment}
              onChange={handleChange}
              rows="6"
            />
            {errors?.comment && touched?.comment && (
              <small className="text-danger">{errors?.comment}</small>
            )}
          </div>

          {/* Actions */}
          <div className="form-group text-end">
            <button className="btn btn-sm btn-secondary rounded-2 min-100 me-2" onClick={handleClose} >
              Cancel
            </button>
            <button className="btn btn-sm btn-primary rounded-2 gap-2" disabled={isProcessing} onClick={handleSubmit} >
              {isActive?.is_auto_renewal === 1 ? "Recurring" : "Renew"} Project
              {isProcessing && <Spinner className="ms-2" size="sm" />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default RenewalModal;
