import React, { useState } from "react";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { featureItemDetails, featureItemUpdate } from "../../../services/subscription";
import { Spinner } from "react-bootstrap";
import { errorToast } from "../../../helper";

const UpdateFeaturesitem = ({ fetchFeatures, setUpdateShow, itemId }) => {
  const { token } = useSelector((state) => state?.user);
  const [updateFeatures, setupdateFeatures] = useState({
    label: null,
    type: null,
    tooltip: ""
  });
  const [labelError, setLabelError] = useState(null);
  const [typeError, setTypeError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [featuresLabel, setFeaturesLabel] = useState(null);
  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, itemId])
  const fetchById = async () => {
    try {
      var { data, status } = await featureItemDetails(itemId);
      if (status == 200) {
        setupdateFeatures(data?.data);
        setFeaturesLabel(data?.data)
      }
    } catch (error) {
      
    }
  };
  const handleUpdateFeatures = async (e) => {
    e.preventDefault();
    try {
      if (updateFeatures?.label == '' || updateFeatures?.label == null || updateFeatures?.label == undefined) {
        setLabelError('Please fill this required field !')
      } else {
        setLabelError('')
      }
      if (updateFeatures?.type == '' || updateFeatures?.type == null || updateFeatures?.type == undefined) {
        setTypeError('Please fill this required field !')
      } else {
        setTypeError('')
      }
      setLoading(true);
      if (updateFeatures?.type && updateFeatures?.label) {
        const formData = new FormData();
        formData.append('label', updateFeatures?.label);
        formData.append('sub_cat_id', updateFeatures?.sub_cat_id);
        if (featuresLabel?.default == 1) {
          formData.append('type', featuresLabel?.type);
          formData.append('default_label', featuresLabel?.default_label)
        } else {
          formData.append('default_label', updateFeatures?.label?.toLowerCase()?.trim()?.replaceAll(' ', '_'));
          formData.append('type', updateFeatures?.type);
        }
        if (updateFeatures?.tooltip == null || updateFeatures?.tooltip == "null") {
          formData.append('tooltip', "")
        } else {
          formData.append('tooltip', updateFeatures?.tooltip)
        }
        var { data, status } = await featureItemUpdate(itemId, formData);
        if (status === 200) {
          await fetchFeatures()
          toast.success(data?.message);
          setUpdateShow(false)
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
    setupdateFeatures({ ...updateFeatures, [e.target.name]: e.target.value })
  }

  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleUpdateFeatures}>
          <div className="mb-3 form-group">
            <label className="form-label">Enter Item Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter Item Name"
              value={updateFeatures?.label?.replaceAll('_', ' ') ?? ''}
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
              value={updateFeatures?.tooltip ?? ''}
              onChange={handleChangeFields}
              placeholder="Enter Tooltip"
            ></textarea>
          </div>
          {featuresLabel?.default == 0 &&
            <div className="mb-3 form-group">
              <label className="form-label">Enter Type</label>
              <div className="radio-group">
                <div className="form-check form-check-inline">
                  <input className="form-check-input"
                    type="radio"
                    name="type"
                    id="type1"
                    value="input"
                    checked={updateFeatures?.type === "input"}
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
                    checked={updateFeatures?.type === "checkbox"}
                    onChange={handleChangeFields}
                  />
                  <label className="form-check-label" for="type2">CheckBox</label>
                </div>
              </div>
              {typeError && <small className="text-danger">{typeError}</small>}
            </div>
          }
          <div className="action-btn text-end">
            <button className='btn btn-primary btn-sm' disabled={loading} type="submit" >
              Submit {loading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default UpdateFeaturesitem;
