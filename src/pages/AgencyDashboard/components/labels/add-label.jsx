import { useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from 'react-toastify';
import { GetLabelDetail, LabelStore, LabelUpdate } from '../../../../services/agency-dashboard';
import { ColorPicker, useColor } from "react-color-palette";
import { errorToast, isArrayValid, navigateApiCall } from '../../../../helper';
import { useNavigate } from 'react-router-dom';

const AddLabelModal = ({ show, onHide, updateItem, labelData, fetchProjectLabel }) => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isToggle, setIsToggle] = useState(false);
  const [color, setColor] = useColor("#561ecb");
  const [labelItem, setLabelItem] = useState(null);
  const [editLabel, setEditLabel] = useState(false);
  const [labelList, setLabelList] = useState({
    id: "",
    label: "",
    color: "",
  });

  const handleUpdateShow = (item) => {
    setLabelList(item);
    setIsToggle(true);
    setEditLabel(true);
    fetchLabelDetail(item?.id);
  }

  const fetchLabelDetail = async (id) => {
    try {
      const { data, status } = await GetLabelDetail(id);
      if (status === 200) {
        setLabelItem(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const { values, handleSubmit, handleChange, errors, touched, setErrors, handleReset, setFieldValue } = useFormik({
    initialValues: {
      project_id: updateItem?.id,
      label: labelList?.label?.toLowerCase() || "",
      color: labelItem?.color || color?.hex || "#561ecb",
    },
    validationSchema: Yup.object({
      label: Yup.string().trim().required("Please enter your name."),
    }),
    enableReinitialize: true,
    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = editLabel ? await LabelUpdate(labelList?.id, formData) : await LabelStore(formData);
        if (status === 200) {
          navigateApiCall(navigate, { checkprojecttable: 1 });
          await fetchProjectLabel()
          toast.success(data?.message);
          onHide();
          handleReset();
          setIsToggle(false);
          setEditLabel(false);
          setLabelList({
            id: "",
            label: "",
            color: "",
          });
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
    handleReset();
    setIsToggle(false);
    setEditLabel(false);
    setLabelList({
      id: "",
      label: "",
      color: "",
    });
  }

  const handleCloseModal = () => {
    document.body.click();
    setErrors({});
    handleReset();
    setIsToggle(false);
    setEditLabel(false);
    setLabelList({
      id: "",
      label: "",
      color: "",
    });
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
            <h5 className="modal-title">Add Labels</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <div className='form-group mb-0'>
              <label className="form-label">Label</label>
              <div className='labels-wrapper-block mb-3'>
                {isArrayValid(labelData)?.map((item, i) => {
                  return (
                    <div className="label-box" key={i}>
                      <div className="label-circle" style={{ '--bg-color': item?.color }}></div>
                      <span>{item?.label}</span>
                      <div className='d-flex ms-auto'>
                        <button className="icon-btn" onClick={() => handleUpdateShow(item)}>
                          <i className="ri-pencil-fill"></i>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="label-dropdown-box text-end" autoClose="outside">
                <button id="analytics-dropdown" className='btn-sm btn btn-primary' onClick={() => { setIsToggle(true); setLabelList({ id: "", label: "", color: "", }) }} >
                  New Label
                </button>

                <div className={`dropdown-menu label-dropdown ${isToggle ? 'is_open' : ''}`}>
                  <div className='label-color-block'>
                    <div className="mb-3 text-start">
                      <label className="form-label">Name</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="Add Name"
                        name="label"
                        value={labelList?.label ?? values?.label ?? ''}
                        onChange={(e) => {
                          handleChange(e);
                          setLabelList({ ...labelList, label: e.target.value });
                        }}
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
                      <button className='btn btn-secondary btn-sm' onClick={handleCloseModal}>Cancel</button>
                      <button className='btn btn-primary btn-sm' disabled={isProcessing} onClick={handleSubmit} type="submit">
                        Save {isProcessing ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-right-line"></i>}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default AddLabelModal
