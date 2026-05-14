import React, { useState } from 'react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorToast, isArrayValid, Mandatory } from '../../../../../helper';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { DaysList, MultiPickOptions, PickChoicesList } from '../../common-data';
import SearchSelect from '../../../../../components/select';
import { DotedIcon, FilterIcon } from '../../../../../components/icons/icons';

const MultiPickModal = ({ handleMultiPickClose, selectPickList }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectFilter, setSelectFilter] = useState("");
  const [selectedPick, setSelectedPick] = useState(PickChoicesList[0]);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        label: "",
        preference: "order",
        defaultvalue: "",
        required: false,
        color: false,
        showtooltip: false,
      },
      validationSchema: Yup.object({
        label: Yup.string().trim().required("Please enter your label."),
      }),
      onSubmit: async (formData) => {
        try {
          // setIsProcessing(true);
          // const formData = new FormData();
          // formData.append("due_date", values.due_date);
          // formData.append("subject", values.subject);
          // formData.append("owner", values.owner);
          // formData.append("reminder", values.reminder);

          // const { data, status } = await StoreBillings(formData);

          // if (status === 200 || status === 201) {
          //   toast.success(data?.message);
          //   handleMultiPickClose();
          //   handleReset();
          // }

          setIsProcessing(false);
        } catch (error) {
           
          setIsProcessing(false);
          errorToast(error);
        }
      },
    });

  const handleFilter = (key) => {
    setSelectFilter(key);
  }
  const handleFilterClose = () => {
    setSelectFilter('');
  }

  const handleSelectPick = (key) => {
    setSelectedPick(key);
  }

  const pickTabsData = {
    'days_of_week': DaysList,
  }

  return (
    <div className='modal-body p-4'>
      {selectFilter === "predefined" ?
        <>
          <h4>Pick List Properties</h4>
          <div className="form-group mb-3">
            <label className="form-label">Import Predefined Choices</label>
            <div className='pick-list-block predefined-section'>
              <ul className='choices-list'>
                {isArrayValid(PickChoicesList)?.map((el, idx) => {
                  return (
                    <li key={idx} className={`${selectedPick?.value === el?.value ? 'active' : ''}`} onClick={() => handleSelectPick(el)}>{el?.label}</li>
                  );
                })}
              </ul>
              <div className='choices-item-list'>
                {isArrayValid(pickTabsData[selectedPick?.value])?.map((el, idx) => {
                  return (
                    <div className='item-list' key={idx}>{el?.label}</div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="form-group text-end">
            <button className='btn btn-sm btn-secondary rounded-2 min-100 me-2' onClick={handleFilterClose}>Cancel</button>
            <button className="btn-primary btn btn-sm rounded-2 gap-2 min-100" disabled={isProcessing} onClick={handleSubmit}>Add {isProcessing && <Spinner className="ms-2" size="sm" />}
            </button>
          </div>
        </>
        : selectFilter === "bulk" ?
          <>
            <h4>Pick List Properties</h4>
            <div className="form-group mb-3">
              <div className='pick-list-block p-3'>
                <div style={{ color: "#00000080" }}>Please enter your values sequentially</div>
              </div>
            </div>
            <div className="form-group text-end">
              <button className='btn btn-sm btn-secondary rounded-2 min-100 me-2' onClick={handleFilterClose}>Cancel</button>
              <button className="btn-primary btn btn-sm rounded-2 gap-2 min-100" disabled={isProcessing} onClick={handleSubmit}>Add {isProcessing && <Spinner className="ms-2" size="sm" />}
              </button>
            </div>
          </> : <>
            <h4>{selectPickList === "multi_select" ? 'Multi' : ''} Pick List Properties</h4>
            <div className='row'>
              <div className='col-md-7'>
                <div className="form-group mb-3">
                  <label className="form-label">First Label <Mandatory /></label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Multi-Select"
                    name="label"
                    value={values?.label}
                    onChange={handleChange}
                  />
                  {errors?.label && touched?.label && (
                    <small className="text-danger">{errors?.label}</small>
                  )}
                </div>
              </div>
              <div className='col-md-12'>
                <div className="form-group mb-3">
                  <div className='d-flex justify-between align-items-center gap-2 mb-2'>
                    <label className="form-label mb-0">{selectPickList === "multi_select" ? 'Multi Pick List Option' : 'Type'}</label>
                    <div className="dropdown picklist-dropdown-menu">
                      <button className="p-1 text-primary dropdown-toggle" style={{ border: 0 }} type="button" id="picklist" data-bs-toggle="dropdown" aria-expanded="false">
                        <FilterIcon />
                      </button>
                      <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="picklist">
                        <li className="dropdown-item" onClick={() => handleFilter('predefined')}>Add Predefined Choices</li>
                        <li className="dropdown-item" onClick={() => handleFilter('bulk')}>Add Bulk Options</li>
                      </ul>
                    </div>
                  </div>
                  <div className='pick-list-option'>
                    <div className='option-item'><DotedIcon /> Option 1</div>
                    <div className='option-item'><DotedIcon /> Option 2</div>
                  </div>
                </div>
              </div>
              <div className='col-md-7'>
                <div className="form-group mb-3">
                  <label className="form-label">Select Default Value</label>
                  <SearchSelect
                    options={MultiPickOptions || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    onChange={(obj) => setFieldValue("defaultvalue", obj?.value || null)}
                    value={MultiPickOptions?.find((el) => el.value === values.defaultvalue) || null}
                    placeholder="Select..."
                  />
                  {errors?.defaultvalue && touched?.defaultvalue && (
                    <small className="text-danger">{errors?.defaultvalue}</small>
                  )}
                </div>
              </div>
            </div>
            <div className="form-group mb-4">
              <label className="form-label">Sort Order Preference</label>
              <div className='radio-group-block'>
                <div className="form-check">
                  <input className="form-check-input" type="radio" name="preference" id="order" value="order" checked={values?.preference === "order"} onChange={handleChange} />
                  <label className="form-check-label" for="order">Entered order</label>
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="radio" name="preference" id="alphabetical" value="alphabetical" checked={values?.preference === "alphabetical"} onChange={handleChange} />
                  <label className="form-check-label" for="alphabetical">Alphabetical order</label>
                </div>
              </div>
            </div>
            <div className="form-group mb-4">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="color"
                  name="color"
                  checked={values?.color}
                  onChange={handleChange}
                />
                <label className="form-check-label" for="color">Enable color for Options</label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="required"
                  name="required"
                  checked={values?.required}
                  onChange={handleChange}
                />
                <label className="form-check-label" for="required">Required</label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="showtooltip"
                  name="showtooltip"
                  checked={values?.showtooltip}
                  onChange={handleChange}
                />
                <label className="form-check-label" for="showtooltip">Show Tooltip</label>
              </div>
            </div>
            <div className="form-group text-end">
              <button className='btn btn-sm btn-secondary rounded-2 min-100 me-2' onClick={handleMultiPickClose}>Cancel</button>
              <button className="btn-primary btn btn-sm rounded-2 gap-2 min-100" disabled={isProcessing} onClick={handleSubmit} ><i className="ri-add-line align-middle font-size-18"></i> Done {isProcessing && <Spinner className="ms-2" size="sm" />}
              </button>
            </div>
          </>}
    </div>
  );
}

export default MultiPickModal