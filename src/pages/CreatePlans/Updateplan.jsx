import React, { useEffect, useState } from 'react';
import { Col, Modal, Row, Spinner } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import { SubCategoryList, subscriptionDetails, subscriptionUpdate, UpdatePricing } from '../../services/subscription';
import AddMoreItem from './AddMoreItems';
import { errorToast, isArrayValid } from '../../helper';
import SearchSelect from '../../components/select';
import { BlueTickIcon } from '../../components/icons/icons';
import { RedCrossIcon } from '../../components/icons/icons';

const UpdatePlans = () => {
  const navigate = useNavigate();
  const { plan_id } = useParams();
  const [planDetails, setPlanDetails] = useState(null);
  const [checkSpecial, setCheckSpecial] = useState(null);
  const [isAllInOne, setIsAllInOne] = useState(null);
  const [freeSubscription, setFreeSubscription] = useState(null);
  const { token } = useSelector((state) => state?.user);
  const [categoryList, setCategoryList] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [addItem, setAddItem] = useState({
    name: null,
    id: null,
  });
  const [addMoreItem, setAddMoreItem] = useState(false);
  const handleMoreItemClose = () => setAddMoreItem(false);
  const [loading, setLoading] = useState(false);
  const [priceLoading, setPriceLoading] = useState(false);
  const [keywordRangeList, setKeywordRangeList] = useState('');

  useEffect(() => {
    if (token) {
      fetchById();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const subTypeData = [
    { value: 'user', label: "User" },
    { value: 'agency', label: "Agency" },
  ]
  const fetchById = async () => {
    try {
      var { data, status } = await subscriptionDetails(plan_id);
      if (status === 200) {
        setPlanDetails(data?.data);
        if (data?.data?.keyword_range) {
          setKeywordRangeList(data?.data?.keyword_range)
        }
        getCategoryList(data?.data?.sub_cat_id);
        const obj = subTypeData?.find(item => item?.value == data?.data?.sub_type);
        setSelectedType(obj);
      }
    } catch (error) {
      
      errorToast(error);
    }
  };

  const getCategoryList = async (sub_cat_id) => {
    try {
      setCategoryLoading(true);
      var { data, status } = await SubCategoryList();
      if (status == 200) {
        setCategoryList(data?.data);
        const obj = Array.isArray(data?.data) ? data?.data?.find(item => item?.id == sub_cat_id) : null;
        setSelectedCategory(obj);
      }
      setCategoryLoading(false);
    } catch (error) {
      setCategoryLoading(false);
      
      errorToast(error);
    }
  };

  const isValid = () => {
    let valid = true;
    const errors = {};

    const checkRequired = (field, fieldName) => {
      if (field === '' || field === null || field === undefined) {
        errors[fieldName] = 'Please fill this required field!';
        valid = false;
      }
    };
    checkRequired(planDetails?.name, 'name');
    checkRequired(planDetails?.validity_type, 'validity_type');
    checkRequired(planDetails?.validity, 'validity');
    checkRequired(planDetails?.feature_list?.label, 'label');
    // checkRequired(planDetails?.keyword_range?.inr, 'inr');
    // checkRequired(planDetails?.keyword_range?.usd, 'usd');

    // if (selectedCategory?.default_name !== "social_and_ads") {
    //   checkRequired(planDetails?.keyword_range?.keyword_range, 'keyword_range');
    // }
    if (selectedCategory?.id == '' || selectedCategory?.id == null || selectedCategory?.id == undefined) {
      errors.sub_cat_id = 'Please Select your category!'
    }
    if (selectedType?.value == '' || selectedType?.value == null || selectedType?.value == undefined) {
      errors.sub_type = 'Please Select your category!'
    }

    if (Array.isArray(planDetails?.feature_list?.list)) {
      errors.feature_list = [];
      planDetails.feature_list.list.forEach((ele, index) => {
        if (ele?.value === '' || ele?.value === null || ele?.value === undefined) {
          errors.feature_list[index] = { value: 'Please fill this required field!' };
          valid = false;
        }
      });
    }

    setPlanDetails({ ...planDetails, errors });
    if (!valid) {
      const firstErrorField = Object.keys(errors)[0];
      const errorFieldElement = document.getElementById(firstErrorField);
      if (errorFieldElement) {
        errorFieldElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'start' });
      }
    }
    return valid;
  };

  const handleUpdatePlan = async () => {
    try {
      if (isValid() && selectedCategory?.id) {
        setLoading(true);
        const feature_listItem = isArrayValid(planDetails?.feature_list?.list)?.map((ele) => {
          return { ...ele };
        });
        const feature_list = {
          label: planDetails?.feature_list?.label,
          list: feature_listItem || []
        };
        const payload = {
          name: planDetails?.name,
          validity_type: planDetails?.validity_type,
          validity: planDetails?.validity,
          sub_cat_id: selectedCategory?.id ?? null,
          is_sub_special: planDetails?.is_sub_special == 1 ? true : false,
          feature_list,
          is_allin_one: isAllInOne ?? planDetails?.is_allin_one == 1 ? true : false,
          is_hide: checkSpecial ?? planDetails?.is_hide == 1 ? true : false,
          is_free: freeSubscription ?? planDetails?.is_free == 1 ? true : false,
          sub_type: selectedType?.value ?? null,
          tag: planDetails?.tag ?? null,
        };
        payload.subscription_feature = planDetails?.subscription_feature
        // const keywordRange = {
        //   keyword_range: {
        //     id: planDetails?.keyword_range?.id ?? null,
        //     subscription_id: planDetails?.keyword_range?.subscription_id ?? null,
        //     keyword_range: selectedCategory?.default_name === "social_and_ads" ? 0 : planDetails?.keyword_range?.keyword_range,
        //     price: planDetails?.keyword_range?.price ?? null,
        //     is_default: planDetails?.keyword_range?.is_default ?? 0,
        //     is_purchased: planDetails?.keyword_range?.is_purchased ?? 0,
        //     // inr: planDetails?.keyword_range?.inr,
        //     usd: planDetails?.keyword_range?.usd
        //   },
        // };
        // payload.keyword_range = keywordRange?.keyword_range
        var { data, status } = await subscriptionUpdate(plan_id, payload);
        if (status === 200) {
          toast.success(data?.message);
          navigate('/create-plan');
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setLoading(false);
    } catch (error) {
      
      setLoading(false);
      errorToast(error);
    }
  };
  const handleUpdatePrice = async () => {
    try {
      let error = {};
      if (selectedCategory?.default_name !== "social_and_ads") {
        if (keywordRangeList?.keyword_range == '' || keywordRangeList?.keyword_range == null || keywordRangeList?.keyword_range == undefined) {
          error.keyword_range = 'Please fill this required field!';
        }
      }
      if (keywordRangeList?.inr == '' || keywordRangeList?.inr == null || keywordRangeList?.inr == undefined) {
        error.inr = 'Please fill this required field!';
      }
      if (keywordRangeList?.usd == '' || keywordRangeList?.usd == null || keywordRangeList?.usd == undefined) {
        error.usd = 'Please fill this required field!';
      }
      setKeywordRangeList({ ...keywordRangeList, errors: error });
      if (Object.keys(error)?.length == 0) {
        setPriceLoading(true);
        const formData = new FormData();
        if (selectedCategory?.default_name !== "social_and_ads") {
          formData.append('keyword_range', keywordRangeList?.keyword_range);
        }
        formData.append('inr', parseInt(keywordRangeList?.inr));
        formData.append('usd', parseInt(keywordRangeList?.usd));
        var { data, status } = await UpdatePricing(keywordRangeList?.id, formData);
        if (status === 200) {
          // toast.success(data?.message);
        }
      }
      setPriceLoading(false);
    } catch (error) {
      setPriceLoading(false);
      
      errorToast(error);
    }
  }

  const handleChangeFields = (index, key, index1, key1, val, label) => {
    if (planDetails && index != undefined && key != undefined && index1 != undefined && key1 != undefined) {
      planDetails['subscription_feature'][index][key][index1][key1] = val;
      if (label === 'team_members') {
        planDetails['subscription_feature'].forEach((feature, i) => {
          if (feature[key]) {
            feature[key].forEach((subFeature, j) => {
              if (subFeature[key1] !== undefined && subFeature?.default_label === label) {
                planDetails['subscription_feature'][i][key][j][key1] = val;
              }
            });
          }
        });
      }
      setPlanDetails((pvs) => {
        return {
          ...pvs,
          ...planDetails,
        };
      });
    }
  };

  const handleChangeFieldsPlan = (e) => {
    const { name, value } = e.target;
    if (name === 'label') {
      setPlanDetails((prevPlanDetails) => ({
        ...prevPlanDetails,
        feature_list: {
          ...prevPlanDetails.feature_list,
          label: value,
        },
      }));
    } else {
      setPlanDetails((prevPlanDetails) => ({
        ...prevPlanDetails,
        [name]: value,
      }));
    }
  };

  const handleMoreItemShow = (id, name) => {
    setAddItem({ name, id });
    setAddMoreItem(true);
  };

  const handleChangeFieldsplan = (key, val) => {
    const newValue = val?.replace(/[^0-9]/g, '');
    setPlanDetails((prevState) => ({
      ...prevState,
      keyword_range: {
        ...prevState.keyword_range,
        [key]: newValue,
      },
    }));
  };

  const handleChangePriceFields = (e) => {
    const newValue = e.target.value?.replace(/[^0-9]/g, '');
    setKeywordRangeList({ ...keywordRangeList, [e.target.name]: parseInt(newValue) });
  };

  const handlefeatureFields = (index, key, val) => {
    if (planDetails && index != undefined && key != undefined) {
      const updatedFeatureList = [...planDetails?.feature_list?.list];
      updatedFeatureList[index][key] = val;
      setPlanDetails((plan) => {
        return {
          ...plan,
          ...planDetails,
        };
      });
    }
  };

  const handlefeatureAddPlan = (e) => {
    const featureList = planDetails?.feature_list?.list || [];
    featureList?.push({
      checkbox: true,
      value: null,
      tooltip: null,
    });
    const newFeatureList = {
      label: planDetails?.feature_list?.label,
      list: featureList
    };
    setPlanDetails({
      ...planDetails,
      feature_list: newFeatureList
    });
  };

  useEffect(() => {
    if (planDetails) {
      const featureList = planDetails?.feature_list?.list || [];
      if (featureList?.length == 0) {
        const newFeatureList = {
          label: planDetails?.feature_list?.label,
          list: [{
            checkbox: true,
            value: null,
            tooltip: null,
          }],
        };
        setPlanDetails(prevPlanDetails => ({
          ...prevPlanDetails,
          feature_list: newFeatureList,
        }));
      }
    }
  }, [planDetails]);

  const handleUpdateRemoveFeatureItem = (index) => {
    planDetails?.feature_list?.list?.splice(index, 1);
    setPlanDetails({ ...planDetails });
  };

  return (
    <>
      <div className="edit-profile-block">
        <div className="card mb-0">
          <div className="card-body p-4">
            <h4 className="g-title col-form-label m-0 p-0 mb-4 text-capitalize">
              Edit Plan
              {/* {planDetails?.name}  */}
            </h4>
            <div id="edit-profile-form">
              <div className="plan-block mb-3">
                <Row>
                  <Col xl={9}>
                    <Row className="mb-4">
                      <Col xs={12}>
                        <div className="mb-3 form-group">
                          <label className="form-label">Subscription Type</label>
                          <div className="w-100">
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
                            {planDetails?.errors && <small className="text-danger">{planDetails?.errors?.sub_type}</small>}
                          </div>
                          <div className="note-text"></div>
                        </div>
                        <div className="mb-3 form-group">
                          <label className="form-label">Category Name</label>
                          <div className="w-100">
                            <SearchSelect
                              id="sub_cat_id"
                              options={categoryList || []}
                              getOptionLabel={(opt) => opt.name}
                              getOptionValue={(opt) => opt.id}
                              value={selectedCategory ?? ''}
                              placeholder="Select category"
                              onChange={(val) => {
                                setSelectedCategory(val);
                              }}
                              isLoading={categoryLoading}
                              isDisabled
                            />
                            {planDetails?.errors && <small className="text-danger">{planDetails?.errors?.sub_cat_id}</small>}
                          </div>
                          <div className="note-text"></div>
                        </div>
                      </Col>
                      <Col xs={12}>
                        <div className="mb-3 form-group">
                          <label className="form-label">Plan Name</label>
                          <div className="w-100">
                            <input
                              id="name"
                              type="text"
                              className="form-control"
                              placeholder="Enter Plan Name"
                              value={planDetails?.name ?? ''}
                              onChange={handleChangeFieldsPlan}
                              name="name"
                            />
                            {planDetails?.errors && (
                              <small className="text-danger">
                                {planDetails?.errors?.name}
                              </small>
                            )}
                          </div>
                          <div className="note-text"></div>
                        </div>
                      </Col>
                      <Col xs={12}>
                        <div className="mb-3 form-group">
                          <label className="form-label">Plan Duration</label>
                          <div className="w-100">
                            <select
                              id="validity_type"
                              name="validity_type"
                              disabled={planDetails?.is_purchased == 1}
                              onChange={handleChangeFieldsPlan}
                              value={planDetails?.validity_type ?? ''}
                              className="form-select form-control"
                            >
                              <option key={0} value="" hidden> Select Validity Type </option>
                              <option key={1} selected={planDetails?.validity_type === 'days'} value="days" > Days </option>
                              <option key={2} selected={planDetails?.validity_type === 'monthly'} value="monthly" > Monthly </option>
                              <option key={3} selected={planDetails?.validity_type === 'yearly'} value="yearly" > Yearly </option>
                            </select>
                            {planDetails?.errors && (
                              <small className="text-danger">
                                {planDetails?.errors?.validity_type}
                              </small>
                            )}
                          </div>
                          <div className="note-text"></div>
                        </div>
                      </Col>
                      <Col xs={12}>
                        <div className="mb-3 form-group">
                          <label className="form-label"> {planDetails?.validity_type == 'monthly' ? 'Plan Validity Month' : 'Plan Validity Year'} </label>
                          <div className="w-100">
                            <input
                              id="validity"
                              type="text"
                              className="form-control"
                              placeholder="Enter Plan validity"
                              value={planDetails?.validity?.replace(/[^0-9]/g, '') ?? ''}
                              onChange={handleChangeFieldsPlan}
                              name="validity"
                              disabled={planDetails?.is_purchased == 1}
                            // disabled
                            />
                            {planDetails?.errors && (<small className="text-danger"> {planDetails?.errors?.validity} </small>)}
                          </div>
                          <div className="note-text"></div>
                        </div>
                      </Col>
                      <Col xs={12}>
                        <div className="form-group mb-3">
                          <label className="form-label">Tag</label>
                          <div className="w-100 status-block">
                            <input
                              type="text"
                              className="form-control"
                              placeholder='Enter Tag name'
                              id="tag"
                              name="tag"
                              onChange={handleChangeFieldsPlan}
                              value={planDetails?.tag ?? ""}
                            />
                          </div>
                          <div className="note-text"></div>
                        </div>
                      </Col>
                      <Col xs={12}>
                        <div className="form-group mb-3">
                          <label className="form-label">Is Hide</label>
                          <div className="w-100 status-block">
                            <div className='status-block'>
                              <div className="form-switch custom-switch">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  role="switch"
                                  id="special_status"
                                  checked={checkSpecial ?? planDetails?.is_hide == 1 ? true : false}
                                  onChange={(e) => setCheckSpecial(e.target.checked)}
                                />
                                <label className="form-check-label" htmlFor="special_status">
                                  {checkSpecial ?? planDetails?.is_hide == 1 ? 'Enable' : 'Disable'}
                                </label>
                              </div>
                            </div>
                          </div>
                          <div className="note-text"></div>
                        </div>
                      </Col>
                      <Col xs={12}>
                        <div className="form-group">
                          <label className="form-label">Free Subscription</label>
                          <div className="w-100 status-block">
                            <div className='status-block'>
                              <div className="form-switch custom-switch">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  role="switch"
                                  id="free_subscription"
                                  disabled
                                  checked={freeSubscription ?? planDetails?.is_free == 1 ? true : false}
                                  onChange={(e) => setFreeSubscription(e.target.checked)}
                                />
                                <label className="form-check-label" htmlFor="free_subscription">
                                  {freeSubscription ?? planDetails?.is_free == 1 ? 'Enable' : 'Disable'}
                                </label>
                              </div>
                            </div>
                          </div>
                          <div className="note-text"></div>
                        </div>
                      </Col>
                      <Col xs={12}>
                        <div className="form-group mb-3">
                          <label className="form-label">Is All in One</label>
                          <div className="w-100 status-block">
                            <div className='status-block'>
                              <div className="form-switch custom-switch">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  role="switch"
                                  id="special_status"
                                  checked={isAllInOne ?? planDetails?.is_allin_one == 1 ? true : false}
                                  onChange={(e) => setIsAllInOne(e.target.checked)}
                                />
                                <label className="form-check-label" htmlFor="special_status">
                                  {isAllInOne ?? planDetails?.is_allin_one == 1 ? 'Enable' : 'Disable'}
                                </label>
                              </div>
                            </div>
                          </div>
                          <div className="note-text"></div>
                        </div>
                      </Col>
                    </Row>

                    <div className="subscription-keyword-ranges mb-4">
                      <div className="title-text">
                        <h5 className="mb-0">keywords Range</h5>
                        {/* <button
                          type="button"
                          className="btn btn-primary btn-sm with-icon"
                          onClick={handleUpdateAddPlanItem}
                        >
                          <i className="ri-add-fill font-size-16 me-2"></i> Add <span className='d-none d-sm-inline-block ms-1'>Range Items</span>
                        </button> */}
                      </div>
                      <div className="row align-items-center">
                        {selectedCategory?.default_name !== "social_and_ads" && <>
                          <div className="col-md-6 col-lg-3">
                            <div className="mb-3">
                              <label className="form-label" htmlFor="price"> Keyword range <span className="text-danger">*</span> </label>
                              <input
                                type="number"
                                className="form-control"
                                id="keyword_range"
                                placeholder="Enter range"
                                name="keyword_range"
                                value={keywordRangeList?.keyword_range ?? ""}
                                disabled={keywordRangeList?.is_purchased == 1}
                                // disabled={planDetails?.keyword_range?.is_purchased == 0 || planDetails?.keyword_range?.is_purchased == 1 ? true : false}
                                onChange={handleChangePriceFields}
                              />
                              {keywordRangeList?.errors && <small className="text-danger">{keywordRangeList?.errors?.keyword_range}</small>}
                            </div>
                          </div>
                        </>}
                        <div className="col-md-6 col-lg-3">
                          <div className="mb-3">
                            <label className="form-label" htmlFor="usd">USD Price <span className="text-danger">*</span></label>
                            <input
                              type="number"
                              className="form-control"
                              id="usd"
                              placeholder="Enter USD price"
                              name="usd"
                              value={keywordRangeList?.usd ?? ""}
                              disabled={keywordRangeList?.is_purchased == 1}
                              onChange={handleChangePriceFields}
                            />
                            {keywordRangeList?.errors && <small className="text-danger">{keywordRangeList?.errors?.usd}</small>}
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-3">
                          <div className="mb-3">
                            <label className="form-label" htmlFor="inr">INR Price <span className="text-danger">*</span></label>
                            <input
                              type="number"
                              className="form-control"
                              id="inr"
                              placeholder="Enter INR price"
                              name="inr"
                              value={keywordRangeList?.inr ?? ""}
                              disabled={keywordRangeList?.is_purchased == 1}
                              onChange={handleChangePriceFields}
                            />
                            {keywordRangeList?.errors && <small className="text-danger">{keywordRangeList?.errors?.inr}</small>}
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-3">
                          <div className="mt-2">
                            <button className='btn btn-primary btn-sm' onClick={handleUpdatePrice} disabled={priceLoading || keywordRangeList?.is_purchased == 1} type="button" >
                              Update Pricing {priceLoading && <Spinner className="ms-2" size='sm' />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="subscription-feature-block">
                      {isArrayValid(planDetails?.subscription_feature)?.map((item, index) => {
                        return (
                          <>
                            <div className="subscription-feature-item" key={index}>
                              <div className="title-text">
                                <h5 className="mb-0">{item?.name?.replaceAll('_', ' ')}</h5>
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm with-icon"
                                  onClick={() => handleMoreItemShow(item?.id, item?.name)}
                                >

                                  <i className="ri-add-line align-middle me-2"></i> Add <span className='d-none d-sm-inline-block ms-1'>More Items</span>
                                </button>
                              </div>
                              <div className='row g-3'>
                                {isArrayValid(item?.feature_items)?.map((el, i) => {
                                  return (
                                    <>
                                      <div className='col-md-12'>
                                        <div className={el?.type === 'checkbox' ? 'form-group checkbox-input form-group-update' : 'form-group form-group-update'} key={i}>
                                          <label className="form-label">
                                            {el?.label?.replaceAll('_', ' ')?.trim()}
                                          </label>
                                          <div className="w-100">
                                            {el?.type === 'input' ? (
                                              <>
                                                <input
                                                  id="value"
                                                  type="text"
                                                  className="form-control"
                                                  placeholder="Enter value"
                                                  name="value"
                                                  value={el?.value ?? ''}
                                                  onChange={(e) => handleChangeFields(index, 'feature_items', i, 'value', e.target.value, el?.default_label)}
                                                />
                                              </>
                                            ) : (
                                              <>
                                                {el?.type === 'checkbox' ?
                                                  <input
                                                    className="form-check-input form-check-lg"
                                                    type="checkbox"
                                                    value={`checkbox_${i + 1}`}
                                                    id="defaultCheck1"
                                                    checked={el?.value == 1 ? true : false}
                                                    onChange={(e) =>
                                                      handleChangeFields(
                                                        index, 'feature_items', i, 'value', e.target.checked, el?.default_label
                                                      )
                                                    }
                                                  /> : ''
                                                }
                                              </>
                                            )}
                                          </div>
                                          <div className="note-text"></div>
                                        </div>
                                      </div>
                                    </>
                                  );
                                })}
                              </div>
                            </div>
                          </>
                        );
                      })}
                      <div className="subscription-feature-item">
                        <div className="title-text">
                          <h5 className="mb-0">feature list</h5>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm with-icon"
                            onClick={handlefeatureAddPlan}
                          >
                            <i className="ri-add-fill font-size-16 me-2"></i> Add <span className='d-none d-sm-inline-block ms-1'>feature Items</span>
                          </button>
                        </div>
                        <div className='row feature-list-items g-3'>
                          <Col md={6} xxl={5}>
                            <div className="form-group">
                              <label className="form-label">Default feature label</label>
                              <input
                                className="form-control"
                                type="text"
                                placeholder="Enter feature label"
                                value={planDetails?.feature_list?.label ?? ''}
                                onChange={handleChangeFieldsPlan}
                                name="label"
                              />
                              {planDetails?.errors?.label && (<small className="text-danger"> {planDetails?.errors?.label} </small>)}
                            </div>
                          </Col>
                        </div>
                        {isArrayValid(planDetails?.feature_list?.list)?.map((item, i) => {
                          return (
                            <Row key={i} className='feature-list-items g-3 mt-2'>
                              <Col md={6} xxl={4}>
                                <div className="form-group">
                                  <label className="form-label">feature value</label>
                                  <textarea
                                    className="form-control"
                                    type="text"
                                    placeholder="Add feature here..."
                                    value={item?.value ?? ''}
                                    onChange={(e) =>
                                      handlefeatureFields(i, 'value', e?.target?.value)
                                    }
                                    name="value"
                                    rows="2"
                                  ></textarea>
                                  {planDetails?.errors?.feature_list[i]?.value && (<small className="text-danger"> {planDetails?.errors?.feature_list[i]?.value} </small>)}
                                </div>
                              </Col>
                              <Col md={6} xxl={4}>
                                <div className="form-group">
                                  <label className="form-label">feature Tooltip</label>
                                  <textarea
                                    className="form-control"
                                    type="text"
                                    placeholder="Add tooltip here..."
                                    name="tooltip"
                                    value={item?.tooltip ?? ''}
                                    rows="2"
                                    onChange={(e) =>
                                      handlefeatureFields(i, 'tooltip', e?.target?.value)
                                    }
                                  ></textarea>
                                  {/* {planDetails?.errors?.feature_list[i]?.tooltip && ( <small className="text-danger"> {planDetails?.errors?.feature_list[i]?.tooltip } </small> )} */}
                                </div>
                              </Col>
                              <Col xs={6} md={2}>
                                <div className="form-group">
                                  <label className="form-label">{item?.checkbox == 1 ? 'Enabled' : 'Disabled'}</label>
                                  <input
                                    className="form-check-input form-check-lg"
                                    type="checkbox"
                                    value='checkbox'
                                    id="defaultCheck1"
                                    checked={item?.checkbox == 1 ? true : false}
                                    onChange={(e) =>
                                      handlefeatureFields(i, 'checkbox', e?.target?.checked)
                                    }
                                  />
                                </div>
                              </Col>
                              <Col xs={6} md={2} className='align-self-center'>
                                {planDetails?.feature_list?.list?.length > 1 &&
                                  <button type="button" className="btn btn-sm btn-danger" onClick={() => handleUpdateRemoveFeatureItem(i)}>
                                    <i className="ri-subtract-fill font-size-16"></i>
                                  </button>}
                              </Col>
                            </Row>
                          )
                        })}
                      </div>
                    </div>
                  </Col>
                  <Col xl={3}>
                    <div className="pricing-plan-box">
                      <div className="plan-details-title">
                        <h2 className="name">{planDetails?.name}</h2>
                        <div className="small-details mb-0">
                          <p style={{ textTransform: 'capitalize' }}>
                            (Billed {planDetails?.validity_type})
                          </p>
                        </div>
                      </div>
                      {selectedCategory?.default_name === "whatsapp_ai" ? <>
                        <div className="fill-details">project limit : {planDetails?.wp_ai_limitation?.project_limit ?? 0} </div>
                        <div className="fill-details">user limit : {planDetails?.wp_ai_limitation?.user_limit ?? 0} </div>
                        <div className="fill-details">platform limit : {planDetails?.wp_ai_limitation?.platform_limit ?? 0} </div>
                        <div className="fill-details">message limit : {planDetails?.wp_ai_limitation?.message_limit ?? 0} </div>
                      </> : <>
                        {isArrayValid(planDetails?.subscription_feature)?.map((item, index) => {
                          return (
                            <>
                              {isArrayValid(item?.feature_items)?.map((el, i) => {
                                return (
                                  <>
                                    {el?.type === 'input' ? (
                                      <>
                                        <div className="fill-details" key={i}>
                                          {el?.label?.replaceAll('_', ' ')} : {el?.value}
                                        </div>
                                      </>
                                    ) : (
                                      <>
                                        <div className="list-block">
                                          {el?.type === 'checkbox' && el?.value == 1 ? (
                                            <>
                                              {/* <i className="ri-check-line" style={{ color: '#53e74e' }} ></i> */}
                                              <BlueTickIcon />
                                              {el?.label?.replaceAll('_', ' ')?.trim()}
                                            </>
                                          ) : (
                                            <>
                                              {/* <i className="ri-close-fill" style={{ color: '#fd6257' }} ></i> */}
                                              <RedCrossIcon />
                                              {el?.label?.replaceAll('_', ' ')?.trim()}
                                            </>
                                          )}
                                        </div>
                                      </>
                                    )}
                                  </>
                                );
                              })}
                            </>
                          );
                        })}
                      </>}
                    </div>
                  </Col>
                </Row>
              </div>
              <div className="text-end">
                <button className='btn btn-secondary btn-sm me-2' disabled={loading} onClick={() => navigate('/create-plan')} type="button" >
                  Cancel
                </button>
                <button className='btn btn-primary btn-sm' disabled={loading} onClick={handleUpdatePlan} type="button" >
                  Save Changes{loading && <Spinner className="ms-2" size='sm' />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal
        className="add-more-model mw-700"
        show={addMoreItem}
        onHide={handleMoreItemClose}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Add Item </h5>
            <button type="button" className="btn-close" onClick={handleMoreItemClose} ></button>
          </div>
          <AddMoreItem
            setAddMoreItem={setAddMoreItem}
            planDetails={planDetails}
            setPlanDetails={setPlanDetails}
            addItem={addItem}
          />
        </>
      </Modal>
    </>
  );
};

export default UpdatePlans;
