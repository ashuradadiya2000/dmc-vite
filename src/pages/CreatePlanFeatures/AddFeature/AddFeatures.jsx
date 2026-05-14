import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { SubCategoryList, addfeatureDetail } from "../../../services/subscription";
import { Spinner } from "react-bootstrap";
import SearchSelect from "../../../components/select";
import { errorToast } from "../../../helper";

const AddNewFeaturesPlan = ({ fetchFeatures, setShowFeatures }) => {
  const [addFeatures, setAddFeatures] = useState({
    name: null,
  });
  const [nameError, setNameError] = useState(null);
  const [loading, setLoading] = useState(null);
  const [categoryList, setCategoryList] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categoryError, setCategoryError] = useState(null);

  useEffect(() => {
    getCategoryList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const getCategoryList = async () => {
    try {
      setCategoryLoading(true);
      var { data, status } = await SubCategoryList();
      if (status == 200) {
        setCategoryList(data?.data);
      }
      setCategoryLoading(false);
    } catch (error) {
      setCategoryLoading(false);
      
      errorToast(error);
    }
  };
  const handleAddFeatures = async (e) => {
    e.preventDefault();
    try {
      if (selectedCategory == '' || selectedCategory == null || selectedCategory == undefined) {
        setCategoryError('Please select your category!')
      } else {
        setCategoryError('')
      }
      if (addFeatures?.name == '' || addFeatures?.name == null || addFeatures?.name == undefined) {
        setNameError('Please fill this required field !')
      } else {
        setNameError('')
      }
      if (addFeatures?.name && selectedCategory?.id) {
        setLoading(true);
        const formData = new FormData();
        formData.append('sub_cat_id', selectedCategory?.id);
        formData.append('name', addFeatures?.name);
        formData.append('default_name', addFeatures?.name?.toLowerCase()?.trim()?.replaceAll(' ', '_'));
        var { data, status } = await addfeatureDetail(formData);
        if (status === 200) {
          await fetchFeatures()
          toast.success(data?.message);
          setShowFeatures(false);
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
          <div className="mb-3 form-group">
            <label className="form-label">New Category Name</label>
            <SearchSelect
              options={categoryList || []}
              getOptionLabel={(opt) => opt.name}
              getOptionValue={(opt) => opt.id}
              value={selectedCategory ?? ''}
              placeholder="Select category"
              onChange={(val) => {
                setSelectedCategory(val)
              }}
              isLoading={categoryLoading}
            />
            {categoryError && <small className="text-danger">{categoryError}</small>}
          </div>
          <div className="mb-3 form-group">
            <label className="form-label">New Feature Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter Feature Name"
              value={addFeatures.name ?? ''}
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

export default AddNewFeaturesPlan;
