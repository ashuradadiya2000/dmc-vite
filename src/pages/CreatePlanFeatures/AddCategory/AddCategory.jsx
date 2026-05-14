import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { CategoryAssign, SubCategoryList, SubFeatureList } from "../../../services/subscription";
import { Spinner } from "react-bootstrap";
import SearchSelect from "../../../components/select";
import { errorToast } from "../../../helper";

const AddNewCategory = ({ fetchFeatures, setCategoryAssignModal }) => {
  const [loading, setLoading] = useState(null);
  const [categoryList, setCategoryList] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categoryError, setCategoryError] = useState(null);
  const [featureList, setFeatureList] = useState([]);
  const [featureLoading, setFeatureLoading] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState('');
  const [featureError, setFeatureError] = useState(null);

  useEffect(() => {
    getCategoryList();
    getFeatureList();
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
  const getFeatureList = async () => {
    try {
      setFeatureLoading(true);
      var { data, status } = await SubFeatureList();
      if (status == 200) {
        setFeatureList(data?.data);
      }
      setFeatureLoading(false);
    } catch (error) {
      setFeatureLoading(false);
      
      errorToast(error);
    }
  };
  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      if (selectedCategory == '' || selectedCategory == null || selectedCategory == undefined) {
        setCategoryError('Please select your category!')
      } else {
        setCategoryError('')
      }
      if (selectedFeature == '' || selectedFeature == null || selectedFeature == undefined) {
        setFeatureError('Please select your Feature!')
      } else {
        setFeatureError('')
      }
      if (selectedCategory?.id && selectedFeature?.default_name) {
        setLoading(true);
        const formData = new FormData();
        formData.append('sub_cat_id', selectedCategory?.id);
        formData.append('default_name', selectedFeature?.default_name);
        var { data, status } = await CategoryAssign(formData);
        if (status === 200) {
          await fetchFeatures()
          toast.success(data?.message);
          setCategoryAssignModal(false);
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
  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleAddCategory}>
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
            <SearchSelect
              options={featureList || []}
              getOptionLabel={(opt) => opt.name}
              getOptionValue={(opt) => opt.default_name}
              value={selectedFeature ?? ''}
              placeholder="Select feature"
              onChange={(val) => {
                setSelectedFeature(val)
              }}
              isLoading={featureLoading}
            />
            {featureError && <small className="text-danger">{featureError}</small>}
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

export default AddNewCategory;
