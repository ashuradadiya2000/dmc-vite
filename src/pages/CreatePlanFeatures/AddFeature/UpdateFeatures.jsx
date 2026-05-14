import React, { useState } from "react";
import { featureDetailsUpdate, featureDetails } from "../../../services/subscription";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { Spinner } from "react-bootstrap";
import { errorToast } from "../../../helper";

const UpdateNewFeaturesPlan = ({ fetchFeatures, setShowFeaturesUpdate, featuresName }) => {
  const { token } = useSelector((state) => state?.user);
  const [loading, setLoading] = useState(null);
  const [updateFeatures, setupdateFeatures] = useState({
    name: null,
  });
  const [nameError, setNameError] = useState(null);
  const [addFeaturesName, setAddFeaturesName] = useState(null);

  useEffect(() => {
    if (featuresName?.id === null || featuresName?.id === '' || featuresName?.id === undefined) return;
    fetchById()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, featuresName?.id])
  const fetchById = async () => {
    try {
      var { data, status } = await featureDetails(featuresName?.id);
      if (status == 200) {
        setupdateFeatures(data?.data);
        setAddFeaturesName(data?.data)
      }
    } catch (error) {
      
    }
  };
  const handleAddFeatures = async (e) => {
    e.preventDefault();
    try {
      if (updateFeatures?.name == '' || updateFeatures?.name == null || updateFeatures?.name == undefined) {
        setNameError('Please fill this required field !')
      } else {
        setNameError('')
      }
      if (updateFeatures?.name) {
        setLoading(true);
        const formData = new FormData();
        formData.append('sub_cat_id', featuresName?.sub_cat_id ?? null);
        formData.append('subscription_id', updateFeatures?.subscription_id)
        formData.append('name', updateFeatures?.name);
        if (addFeaturesName?.default == 1) {
          formData.append('default_name', addFeaturesName?.default_name);
        } else {
          formData.append('default_name', updateFeatures?.name?.toLowerCase()?.trim()?.replaceAll(' ', '_'));
        }
        var { data, status } = await featureDetailsUpdate(featuresName?.id, formData);
        if (status === 200) {
          await fetchFeatures()
          toast.success(data?.message);
          setShowFeaturesUpdate()
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setLoading(false);
    } catch (error) {
      
      setLoading(false);
      setShowFeaturesUpdate()
      errorToast(error);
    }
  }

  const handleChangeFields = (e) => {
    setupdateFeatures({ ...updateFeatures, [e.target.name]: e.target.value })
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
            <label className="form-label">New Feature Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter Feature Name"
              value={updateFeatures.name ?? ''}
              onChange={handleChangeFields}
              name='name'
            />
            {nameError && <small className="text-danger">{nameError}</small>}
          </div>
          <div className="action-btn text-end">
            <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
              Submit {loading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default UpdateNewFeaturesPlan;
