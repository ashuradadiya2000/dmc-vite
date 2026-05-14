import React, { useState } from "react";

const AddMoreItem = ({ setAddMoreItem, setPlanDetails, planDetails, addItem }) => {
  const [createItem, setCreateItem] = useState({
    label: null,
    type: null,
  });
  const [labelError, setLabelError] = useState(null);
  const [typeError, setTypeError] = useState(null);

  const handleAddItem = (e) => {
    e.preventDefault();
    let temp = { ...planDetails }
    if (createItem?.label == '' || createItem?.label == null || createItem?.label == undefined) {
      setLabelError('Please fill this required field !')
    } else {
      setLabelError('')
    }
    if (createItem?.type == '' || createItem?.type == null || createItem?.type == undefined) {
      setTypeError('Please fill this required field !')
    } else {
      setTypeError('')
    }
    if (createItem?.type && createItem?.label) {
      if (temp && temp?.subscription_feature && temp?.subscription_feature.length > 0) {
        for (const item of temp?.subscription_feature) {
          if (item?.id == addItem?.id && item?.name == addItem?.name) {
            item?.feature_items.push({
              ...createItem,
              default_label: createItem?.label?.toLowerCase()?.trim()?.replaceAll(' ', '_'),
              subscription_id: item?.subscription_id,
              sub_feature_id: item?.id,
              value: null
            })
          }
        }
      }
      setPlanDetails(temp);
      setAddMoreItem(false);
    }
  }
  const handleCreateChange = (e) => {
    setCreateItem({ ...createItem, [e.target.name]: e.target.value })
  }
  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleAddItem}>
          <div className="mb-3 form-group">
            <label className="form-label">Enter Item Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter Item Name"
              value={createItem?.label ?? ""}
              name="label"
              onChange={handleCreateChange}
            />
            {labelError && <small className="text-danger">{labelError}</small>}
          </div>
          <div className="mb-3 form-group">
            <label className="form-label">Enter Tooltip</label>
            <textarea
              className="form-control"
              name="tooltip"
              rows="3"
              value={createItem?.tooltip ?? ''}
              onChange={handleCreateChange}
              placeholder="Enter Tooltip"
            ></textarea>
          </div>
          <div className="mb-3 form-group">
            <label className="form-label">Select Type</label>
            <div className="radio-group">
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="type"
                  id="type1"
                  value="input"
                  checked={createItem?.type == "input"}
                  onChange={handleCreateChange}
                />
                <label className="form-check-label" for="type1"> Input </label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="type"
                  id="type2"
                  value="checkbox"
                  checked={createItem?.type == "checkbox"}
                  onChange={handleCreateChange}
                />
                <label className="form-check-label" for="type2"> CheckBox </label>
              </div>
            </div>
            {typeError && <small className="text-danger">{typeError}</small>}
          </div>
          <div className="action-btn text-end">
            <button className='btn btn-primary btn-sm' type="submit" > Submit </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddMoreItem;
