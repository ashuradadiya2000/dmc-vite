import React, { useEffect, useState } from 'react'
import SearchSelect from '../../components/select';
import { AssignPlan, AssignUsersList, SpecialSubscriptions, SubCategoryList } from '../../services/subscription';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import moment from 'moment';
import { errorToast } from '../../helper';

const AssignplanModal = ({ setShowSubscriptions }) => {
  const [allClient, setAllClient] = useState([]);
  const [selectClient, setSelectClient] = useState('');
  const [allSpecial, setAllSpecial] = useState([]);
  const [selectSpecial, setSelectSpecial] = useState([]);
  const [selectKeyword, setSelectKeyword] = useState([]);
  const [expiryDate, setExpiryDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingUser, setLoadingUser] = useState(false);
  const [categoryList, setCategoryList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [specialLoading, setSpecialLoading] = useState(false);

  useEffect(() => {
    FetchUserList();
    getCategoryList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const FetchUserList = async () => {
    try {
      setLoadingUser(true);
      const { data, status } = await AssignUsersList();
      if (status === 200) {
        setAllClient(data?.data);
      }
      setLoadingUser(false);
    } catch (error) {
      setLoadingUser(false);
       
      errorToast(error);
    }
  };

  const FetchAssignPlan = async () => {
    try {
      if (selectSpecial?.id && selectedType?.value && (selectedCategory?.default_name !== "seo" || selectKeyword?.id)) {
        setLoading(true);
        const formData = new FormData();
        formData.append('subscription_id', selectSpecial?.id);
        formData.append('sub_type', selectedType?.value);
        if (selectedCategory?.default_name === "seo") {
          formData.append('keyword_range_id', selectKeyword?.id);
        }
        const { data, status } = await AssignPlan(selectClient?.id, formData);
        if (status === 200) {
          toast.success(data?.message);
          setShowSubscriptions(false);
        }
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
       
      errorToast(error);
    }
  };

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

  useEffect(() => {
    if (selectedCategory && selectedType) {
      FetchSpecialPlanList(selectedCategory?.id, selectedType?.value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, selectedType])

  const FetchSpecialPlanList = async (id) => {
    try {
      setSpecialLoading(true);
      const { data, status } = await SpecialSubscriptions(id, selectedType?.value);
      if (status === 200) {
        setAllSpecial(data?.data);
      }
      setSpecialLoading(false);
    } catch (error) {
      setSpecialLoading(false);
      
      errorToast(error);
    }
  };
  useEffect(() => {
    if (selectSpecial) {
      const dt = moment;
      if (selectSpecial?.validity_type === "days") {
        var start = dt().add(selectSpecial?.validity, 'days').toLocaleString();
        setExpiryDate(moment(start).format('DD MMM YYYY'));
      }

      if (selectSpecial?.validity_type === "monthly") {
        var start = dt().add(selectSpecial?.validity, 'months').toLocaleString();
        setExpiryDate(moment(start).format('DD MMM YYYY'));
      }
      if (selectSpecial?.validity_type === "yearly") {
        var start = dt().add(selectSpecial?.validity, 'years').toLocaleString();
        setExpiryDate(moment(start).format('DD MMM YYYY'));
      }
    }
  }, [selectSpecial]);

  const subTypeData = [
    { value: 'user', label: "User" },
    { value: 'agency', label: "Agency" },
  ]
  return (
    <>
      <div className="modal-body">
        <div className="row">
          <div className="col-md-4">
            <div className="form-group mb-3">
              <label className="form-label">Select your Client</label>
              <SearchSelect
                options={allClient || []}
                getOptionLabel={(opt) => opt?.first_name + opt?.last_name + opt?.email}
                getOptionValue={(opt) => opt?.id}
                onChange={(item) => {
                  setSelectClient(item);
                }}
                placeholder="Select Client list"
                value={selectClient ?? ''}
                formatOptionLabel={pageData => (
                  <div className="project-item">
                    <span><strong style={{ fontWeight: '600' }}>{pageData?.first_name + ' ' + pageData?.last_name}</strong> | {pageData?.email}
                    </span>
                  </div>
                )}
                isLoading={loadingUser}
                maxMenuHeight={220}
              // className="text-capitalize"
              />
            </div>
          </div>
          <div className="col-md-4">
            <div className="form-group mb-3">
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
                isDisabled={!selectClient}
              />
            </div>
          </div>
          <div className="col-md-4">
            <div className="form-group mb-3">
              <label className="form-label">Category Name</label>
              <SearchSelect
                options={categoryList || []}
                getOptionLabel={(opt) => opt.name}
                getOptionValue={(opt) => opt.id}
                value={selectedCategory ?? ''}
                placeholder="Select Category"
                onChange={(val) => {
                  setSelectedCategory(val);
                }}
                isDisabled={!selectedType}
                isLoading={categoryLoading}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-group mb-3">
              <label className="form-label">Select Plans</label>
              <SearchSelect
                options={allSpecial || []}
                getOptionLabel={(opt) => opt?.name}
                getOptionValue={(opt) => opt?.id}
                onChange={(item) => {
                  setSelectSpecial(item);
                }}
                placeholder="Select Plans"
                value={selectSpecial ?? ''}
                isDisabled={!selectedCategory}
                formatOptionLabel={pageData => (
                  <div className="project-item">
                    <span>{pageData?.name}</span>
                  </div>
                )}
                isLoading={specialLoading}
                maxMenuHeight={220}
              />
            </div>
          </div>
          {selectedCategory?.default_name === "seo" &&
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label className="form-label">Select Keyword</label>
                <SearchSelect
                  options={selectSpecial?.keyword_ranges || []}
                  getOptionLabel={(opt) => opt?.keyword_range + ' ' + 'Keyword'}
                  getOptionValue={(opt) => opt?.id}
                  onChange={(item) => {
                    setSelectKeyword(item);
                  }}
                  placeholder="Select Keyword"
                  value={selectKeyword ?? ''}
                  isDisabled={selectSpecial?.length == 0}
                  formatOptionLabel={pageData => (
                    <div className="project-item">
                      <span>{pageData?.keyword_range + ' ' + 'Keyword'}</span>
                    </div>
                  )}
                  maxMenuHeight={220}
                />
              </div>
            </div>
          }
          <div className="col-md-6">
            <div className="form-group mb-3">
              <label className="form-label">Plan Expiry Date</label>
              <input type='text' className="form-control" value={expiryDate ?? ''} readOnly placeholder='Plan Expiry Date' disabled={selectSpecial?.length == 0} />
            </div>
          </div>
        </div>
        <div className="action-btn text-end">
          <button type="submit" className="btn btn-primary btn-sm" disabled={loading || !selectClient || selectSpecial?.length == 0 || (selectedCategory?.default_name === "seo" && selectKeyword?.length == 0)} onClick={FetchAssignPlan}>
            Save {loading && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </div>
    </>
  )
}

export default AssignplanModal
