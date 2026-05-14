import React, { useState } from "react";
import { toast } from "react-toastify";
import { addfeatureItems } from "../../../services/subscription";
import { Spinner } from "react-bootstrap";
import { errorToast } from "../../../helper";

const AddFeaturesItem = ({ setAddShow, featuresName, fetchFeatures }) => {
  const [addFeatures, setAddFeatures] = useState({
    label: null,
    type: null,
    tooltip: ""
  });
  // const [defultFeaturesItem, setdefultFeaturesItem] = useState([]);
  const [labelError, setLabelError] = useState(null);
  const [typeError, setTypeError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAddFeatures = async (e) => {
    e.preventDefault();
    try {
      if (addFeatures?.label == '' || addFeatures?.label == null || addFeatures?.label == undefined) {
        setLabelError('Please fill this required field !')
      } else {
        setLabelError('')
      }
      if (addFeatures?.type == '' || addFeatures?.type == null || addFeatures?.type == undefined) {
        setTypeError('Please fill this required field !')
      } else {
        setTypeError('')
      }
      setLoading(true);
      if (addFeatures?.type && addFeatures?.label) {
        const formData = new FormData();
        formData.append('sub_cat_id', featuresName?.sub_cat_id);
        formData.append('label', addFeatures?.label);
        formData.append('default_label', addFeatures?.label?.toLowerCase()?.trim()?.replaceAll(' ', '_'))
        formData.append('type', addFeatures?.type)
        formData.append('feature_name', featuresName?.default_name)
        formData.append('value', 0)
        if (addFeatures?.tooltip == null || addFeatures?.tooltip == "null") {
          formData.append('tooltip', "")
        } else {
          formData.append('tooltip', addFeatures?.tooltip)
        }
        var { data, status } = await addfeatureItems(formData);
        if (status === 200) {
          toast.success(data?.message);
          setAddShow(false);
          await fetchFeatures()
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      errorToast(error);
    }
  }

  const handleChangeFields = (e) => {
    setAddFeatures({ ...addFeatures, [e.target.name]: e.target.value })
  }

  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleAddFeatures}>
          {featuresName?.cat_name && <div className="mb-3 form-group">
            <label className="form-label">Category Name</label>
            <input
              type="text"
              className="form-control"
              value={featuresName?.cat_name ?? ''}
              disabled
            />
          </div>}
          <div className="mb-3 form-group">
            <label className="form-label">Enter Item Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter Item Name"
              value={addFeatures?.label ?? ''}
              onChange={handleChangeFields}
              name='label'
            />
            {labelError && <small className="text-danger">{labelError}</small>}
          </div>
          <div className="mb-3 form-group">
            <label className="form-label">Enter Tooltip</label>
            <textarea
              className="form-control"
              name="tooltip"
              rows="3"
              value={addFeatures?.tooltip ?? ''}
              onChange={handleChangeFields}
              placeholder="Enter Tooltip"
            ></textarea>
          </div>
          <div className="mb-3 form-group">
            <label className="form-label">Select Type</label>
            <div className="radio-group">
              <div className="form-check form-check-inline">
                <input className="form-check-input"
                  type="radio"
                  name="type"
                  id="type1"
                  value="input"
                  checked={addFeatures?.type == "input"}
                  onChange={handleChangeFields}
                />
                <label className="form-check-label" for="type1">Input</label>
              </div>
              <div className="form-check form-check-inline">
                <input className="form-check-input"
                  type="radio"
                  name="type"
                  id="type2"
                  value="checkbox"
                  checked={addFeatures?.type == "checkbox"}
                  onChange={handleChangeFields}
                />
                <label className="form-check-label" for="type2">CheckBox</label>
              </div>
            </div>
            {typeError && <small className="text-danger">{typeError}</small>}
          </div>
          <div className="action-btn text-end">
            <button className='btn btn-primary btn-sm' disabled={loading} type="submit">
              Submit {loading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddFeaturesItem;
