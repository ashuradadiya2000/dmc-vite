import React, { useState } from "react";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { DefultFeatureItemUpdate, featureItemDetails } from "../../../services/subscription";
import { Spinner } from "react-bootstrap";
import { errorToast } from "../../../helper";

const UpdateFeaturesitemDefult = ({ fetchFeatures, setUpdateDefultShow, itemId }) => {
  const { token } = useSelector((state) => state?.user);
  const [updateFeatures, setupdateFeatures] = useState({
    tooltip: ""
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, itemId])

  const fetchById = async () => {
    try {
      var { data, status } = await featureItemDetails(itemId);
      if (status == 200) {
        setupdateFeatures(data?.data)
      }
    } catch (error) {
      
    }
  };

  const handleUpdateFeatures = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      // formData.append('label', updateFeatures?.label);
      // formData.append('default_label', featuresLabel);
      if (updateFeatures?.tooltip == null || updateFeatures?.tooltip == "null") {
        formData.append('tooltip', "")
      } else {
        formData.append('tooltip', updateFeatures?.tooltip)
      }
      var { data, status } = await DefultFeatureItemUpdate(itemId, formData);
      if (status === 200) {
        await fetchFeatures()
        toast.success(data?.message);
        setUpdateDefultShow(false)
      } else {
        toast.error(`Error: ${data?.message}`);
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
          {/* <div className="mb-3 form-group">
            <label className="form-label">Enter Item Name</label> 
            <input 
              type="text" 
              className="form-control" 
              id="name"
              placeholder="Enter Item Name" 
              value={updateFeatures?.label?.replaceAll('_',' ')?.trim() ?? ''} 
              onChange={handleChangeFields} 
              name='label'
            />
            {labelError && <small className="text-danger">{labelError}</small>}
          </div> */}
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

export default UpdateFeaturesitemDefult;
