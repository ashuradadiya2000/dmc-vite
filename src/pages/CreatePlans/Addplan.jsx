import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { SubCategoryList, subscriptionStore } from "../../services/subscription";
import { Spinner } from "react-bootstrap";
import SearchSelect from "../../components/select";
import { errorToast } from "../../helper";

export default function AddPlan({ fetchpackage, setShowAdd }) {
  const [loading, setLoading] = useState(false);
  const [checkSpecial, setCheckSpecial] = useState(null);
  const [isAllInOne, setIsAllInOne] = useState(null);
  const [freeSubscription, setFreeSubscription] = useState(false);
  const [categoryList, setCategoryList] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [packageDetail, setPackageDetail] = useState({
    name: null,
    validity_type: null,
    validity: null,
    sub_cat_id: null,
    sub_type: null,
    tag: null,
    keyword_range: {
      keyword_range: null,
      inr: null,
      usd: null,
    },
    errors: null,
  });

  const handleAddPlan = async (e) => {
    e.preventDefault();
    try {
      let error = {};
      if (packageDetail?.name === '' || packageDetail?.name === null || packageDetail?.name === undefined) {
        error.name = 'Please fill this required field!'
      }
      if (packageDetail?.validity_type === '' || packageDetail?.validity_type === null || packageDetail?.validity_type === undefined) {
        error.validity_type = 'Please fill this required field!'
      }
      if (packageDetail?.validity === '' || packageDetail?.validity === null || packageDetail?.validity === undefined) {
        error.validity = 'Please fill this required field!'
      }
      if (packageDetail?.validity_type === 'monthly' && Number(packageDetail?.validity) > 12) {
        error.validity = 'The valid for greater than 12'
      }
      if (selectedCategory?.id == '' || selectedCategory?.id == null || selectedCategory?.id == undefined) {
        error.sub_cat_id = 'Please Select your category!'
      }
      if (selectedType?.value == '' || selectedType?.value == null || selectedType?.value == undefined) {
        error.sub_type = 'Please Select your subscription Type!'
      }
      if (selectedCategory?.default_name !== "social_and_ads") {
        if (packageDetail?.keyword_range?.keyword_range === '' || packageDetail?.keyword_range?.keyword_range === null || packageDetail?.keyword_range?.keyword_range === undefined) {
          error.keyword_range = 'Please fill this required field!'
        }
      }
      if (packageDetail?.keyword_range?.inr === '' || packageDetail?.keyword_range?.inr === null || packageDetail?.keyword_range?.inr === undefined) {
        error.inr = 'Please fill this required field!'
      }
      if (packageDetail?.keyword_range?.usd === '' || packageDetail?.keyword_range?.usd === null || packageDetail?.keyword_range?.usd === undefined) {
        error.usd = 'Please fill this required field!'
      }
      setPackageDetail({ ...packageDetail, errors: error })
      if (Object.keys(error)?.length == 0) {
        setLoading(true);
        const payload = {
          name: packageDetail?.name,
          validity_type: packageDetail?.validity_type,
          validity: packageDetail?.validity,
          sub_cat_id: selectedCategory?.id ?? null,
          is_sub_special: checkSpecial ?? packageDetail?.is_sub_special == 1 ? true : false,
          is_allin_one: isAllInOne ?? packageDetail?.is_allin_one == 1 ? true : false,
          is_free: freeSubscription ? true : false,
          sub_type: selectedType?.value ?? null,
          tag: packageDetail?.tag ?? null,
        };
        const keywordRange = {
          keyword_range: {
            keyword_range: selectedCategory?.default_name === "social_and_ads" ? 0 : packageDetail?.keyword_range?.keyword_range,
            inr: parseInt(packageDetail?.keyword_range?.inr),
            usd: parseInt(packageDetail?.keyword_range?.usd)
          }
        };
        payload.keyword_range = keywordRange?.keyword_range
        var { data, status } = await subscriptionStore(payload);
        if (status === 200) {
          await fetchpackage();
          toast.success(data?.message);
          setSelectedCategory('');
          setShowAdd(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      
      errorToast(error);
    }
  };
  const handleChangeFieldsplan = (key, val) => {
    const newValue = val?.replace(/[^0-9]/g, '');
    setPackageDetail((prevState) => ({
      ...prevState,
      keyword_range: {
        ...prevState.keyword_range,
        [key]: newValue,
      },
    }));
  };
  const handleChangeFields = (e) => {
    setPackageDetail({ ...packageDetail, [e.target.name]: e.target.value });
  };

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

  const subTypeData = [
    { value: 'user', label: "User" },
    { value: 'agency', label: "Agency" },
  ]
  return (
    <>
      <div className="modal-body">
        <form onSubmit={handleAddPlan}>
          <div className="row">
            <div className="mb-3 form-group col-lg-4">
              <label className="form-label">Subscription Type</label>
              <SearchSelect
                options={subTypeData || []}
                getOptionLabel={(opt) => opt.label}
                getOptionValue={(opt) => opt.value}
                value={selectedType ?? ''}
                placeholder="Subscription Type"
                onChange={(val) => {
                  setSelectedType(val);
                }}
              />
              {packageDetail?.errors && <small className="text-danger">{packageDetail?.errors?.sub_type}</small>}
            </div>
            <div className="mb-3 form-group col-lg-4">
              <label className="form-label">Category Name <span className="text-danger">*</span></label>
              <SearchSelect
                options={categoryList || []}
                getOptionLabel={(opt) => opt.name}
                getOptionValue={(opt) => opt.id}
                value={selectedCategory ?? ''}
                placeholder="Select category"
                onChange={(val) => {
                  setSelectedCategory(val);
                }}
                isLoading={categoryLoading}
              />
              {packageDetail?.errors && <small className="text-danger">{packageDetail?.errors?.sub_cat_id}</small>}
            </div>
            <div className="col-lg-4">
              <div className="mb-3">
                <label className="form-label" htmlFor="name">
                  Plan Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Plan Name"
                  value={packageDetail.name ?? ""}
                  onChange={handleChangeFields}
                  name="name"
                />
                {packageDetail?.errors && <small className="text-danger">{packageDetail?.errors?.name}</small>}
              </div>
            </div>
            <div className="col-lg-4">
              <div className="mb-3">
                <label className="form-label" htmlFor="type">
                  Validity Type<span className="text-danger">*</span>
                </label>
                <select
                  className="form-control form-select"
                  name="validity_type"
                  onChange={handleChangeFields}
                  value={packageDetail.validity_type ?? ""}
                >
                  <option key={0} value="" hidden> Select Validity Type </option>
                  <option key={1} selected={packageDetail.validity_type === "days"} value="days"> Days </option>
                  <option key={2} selected={packageDetail.validity_type === "monthly"} value="monthly"> Monthly </option>
                  <option key={3} selected={packageDetail.validity_type === "yearly"} value="yearly"> Yearly </option>
                </select>
                {packageDetail?.errors && <small className="text-danger">{packageDetail?.errors?.validity_type}</small>}
              </div>
            </div>
            <div className="col-lg-4">
              <div className="mb-3">
                <label className="form-label" htmlFor="days"> {packageDetail.validity_type === "days" ? "Validity Days" : '' || packageDetail.validity_type === "monthly" ? "Validity Month" : "Validity Year"} <span className="text-danger">*</span> </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder={packageDetail.validity_type === "days" ? "Validity Days" : '' || packageDetail.validity_type === "monthly" ? "Validity Month" : "Validity Year"}
                  id="days"
                  name="validity"
                  onChange={handleChangeFields}
                  value={packageDetail.validity?.replace(/[^0-9]/g, '') ?? ""}
                />
                {packageDetail?.errors && <small className="text-danger">{packageDetail?.errors?.validity}</small>}
              </div>
            </div>
            <div className="col-lg-4">
              <div className="mb-3">
                <label className="form-label" htmlFor="tag">Tag</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder='Enter Tag name'
                  id="tag"
                  name="tag"
                  onChange={handleChangeFields}
                  value={packageDetail?.tag ?? ""}
                />
              </div>
            </div>
            <div className="status-block add-plan mb-3">
              <div className="row g-4">
                <div className="col-lg-4">
                  <div className='status-item'>
                    <h5>Subscription Special</h5>
                    <div className="form-switch custom-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="special_plan1"
                        checked={checkSpecial ?? packageDetail?.is_sub_special == 1 ? true : false}
                        onChange={(e) => setCheckSpecial(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="special_plan1">
                        {checkSpecial ?? packageDetail?.is_sub_special == 1 ? 'Active' : 'DeActive'}
                      </label>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className='status-item'>
                    <h5>Free Subscription</h5>
                    <div className="form-switch custom-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="free_subscription1"
                        checked={freeSubscription ? true : false}
                        onChange={(e) => setFreeSubscription(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="free_subscription1">
                        {freeSubscription ? 'Active' : 'DeActive'}
                      </label>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className='status-item'>
                    <h5>Is All in One</h5>
                    <div className="form-switch custom-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="is_allin_one"
                        checked={isAllInOne ?? packageDetail?.is_allin_one == 1 ? true : false}
                        onChange={(e) => setIsAllInOne(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="is_allin_one">
                        {isAllInOne ?? packageDetail?.is_allin_one == 1 ? 'Active' : 'DeActive'}
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="plan-details-block">
            <div className="row align-items-center">
              {selectedCategory?.default_name !== "social_and_ads" &&
                <div className="col-lg-4">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="price"> Keyword range <span className="text-danger">*</span> </label>
                    <input
                      type="text"
                      className="form-control"
                      id="range"
                      placeholder="Enter range"
                      name="keyword_range"
                      value={packageDetail?.keyword_range?.keyword_range ?? ""}
                      onChange={(e) => handleChangeFieldsplan('keyword_range', e.target.value)}
                    />
                    {packageDetail?.errors && <small className="text-danger">{packageDetail?.errors?.keyword_range}</small>}
                  </div>
                </div>
              }
              <div className="col-lg-4">
                <div className="mb-3">
                  <label className="form-label" htmlFor="usd">USD Price <span className="text-danger">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    id="usd"
                    placeholder="Enter USD price"
                    name="usd"
                    value={packageDetail?.keyword_range?.usd ?? ""}
                    onChange={(e) => handleChangeFieldsplan('usd', e?.target?.value)}
                  />
                  {packageDetail?.errors && <small className="text-danger">{packageDetail?.errors?.usd}</small>}
                </div>
              </div>
              <div className="col-lg-4">
                <div className="mb-3">
                  <label className="form-label" htmlFor="inr">INR Price <span className="text-danger">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    id="inr"
                    placeholder="Enter INR price"
                    name="inr"
                    value={packageDetail?.keyword_range?.inr ?? ""}
                    onChange={(e) => handleChangeFieldsplan('inr', e?.target?.value)}
                  />
                  {packageDetail?.errors && <small className="text-danger">{packageDetail?.errors?.inr}</small>}
                </div>
              </div>
            </div>
          </div>

          <div className="action-btn text-end">
            <button className="btn btn-primary btn-sm" type="submit" disabled={loading}> Submit {loading && <Spinner className="ms-2" size='sm' />}</button>
          </div>
        </form>
      </div>
    </>
  );
}
