import React, { useEffect, useState } from 'react'
import { Form, Modal, Spinner } from 'react-bootstrap';
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from 'react-toastify';
import { BudgetStore, ServiceTeamList } from '../../../../services/agency-dashboard';
import DatePicker from 'react-multi-date-picker';
import SearchSelect from '../../../../components/select';
import { calculateDueDate, currentListData, paymentModeData } from '../../defultdata';
import AvatarImg from '../../../../assets/images/default-avatar.png';
import moment from 'moment';
import Excel from "../../../../assets/images/excel-file.png";
import Csv from "../../../../assets/images/csv_file.png";
import SelectOrCreateServices from '../../../Teams/components/select-or-create-service';
import { errorToast, isArrayValid, navigateApiCall, textCapitalize } from '../../../../helper';
import { ProjectSubUser, TeamsDelete } from '../../../../services/common';
import { useSelector } from 'react-redux';
import { components } from "react-select";
import { useNavigate } from 'react-router-dom';

const AddBudgetModal = ({ show, onHide, updateItem, setBudgetUpdate, servicesList, loadingServices, setServicesList, renewServices }) => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectContract, setSelectContract] = useState({ type: 'attachment' });
  const [fileType, setFileType] = useState('');
  const [teamList, setTeamList] = useState([]);
  const [teamLoading, setTeamLoading] = useState(false);
  const [selectServices, setSelectServices] = useState('');

  const validate = (values) => {
    const errors = {};
    if (values.contract_link && !/^(https?:\/\/[^\s$.?#].[^\s]*)$/i.test(values.contract_link)) {
      errors.contract_link = "Must be a valid URL";
    }
    return errors;
  };

  const { values, handleSubmit, handleChange, errors, touched, setFieldValue, handleReset, setErrors } = useFormik({
    initialValues: {
      project_id: updateItem?.id,
      service: renewServices?.service ? renewServices?.service : "",
      budget: "",
      payment_mode: "",
      start_date: "",
      due_date: "",
      currency: "INR" || '',
      attachment: null,
      contract_link: null,
      is_auto_renewal: 0,
    },
    validate,
    validationSchema: Yup.object({
      service: Yup.string().trim().required("Please select your service."),
      budget: Yup.string().trim().required("Please enter your budget."),
      currency: Yup.string().trim().required("Please select your currency."),
      payment_mode: Yup.string().required("Please select your payment mode."),
      start_date: Yup.string().required("Please enter start date."),
      due_date: Yup.string().required("Please enter due date."),
    }),
    enableReinitialize: true,
    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        const apiData = new FormData();
        if (formData.contract_link && !formData.attachment) {
          apiData.append("contract_link", formData.contract_link);
        }
        if (formData.attachment && !formData.contract_link) {
          apiData.append("attachment", formData.attachment[0]);
        }
        if (formData.team_id) {
          apiData.append("team_id", formData.team_id);
        }
        if (formData.manager_id) {
          apiData.append("manager_id", formData.manager_id);
        }
        Object.keys(formData).forEach((key) => {
          if (key !== "attachment" && key !== "contract_link") {
            apiData.append(key, formData[key]);
          }
        });
        var { data, status } = await BudgetStore(apiData);
        if (status === 200) {
          toast.success(data?.message);
          onHide();
          setBudgetUpdate(true);
          handleReset();
          setSelectServices('');
          setTeamList([]);
          setTimeout(() => {
            navigateApiCall(navigate, { checkcardApi: 1, checkagoverview: 1 });
          }, 100);
        }
        setIsProcessing(false);
      } catch (error) {
        setIsProcessing(false);
        errorToast(error);
      }
    }
  });

  const handleClose = () => {
    document.body.click();
    setErrors({});
    setFieldValue({});
    handleReset();
    onHide();
    setSelectServices('');
    setTeamList([]);
  }

  const handleFileChange = (event) => {
    const file = event.currentTarget.files;
    setFieldValue('attachment', file);
    const fileType = file[0]?.type?.split("/");
    const isXlsx = file[0]?.name?.endsWith(".xlsx");
    const fileFormat = isXlsx ? "xlsx" : fileType?.slice(-1)[0];
    setFileType(fileFormat);
  };

  const handleFileRemove = () => {
    setFieldValue('attachment', null);
    document.getElementById('file-input').value = '';
    setFileType('');
  };

  const handleAutoRenewalChange = (event) => {
    const isChecked = event.target.checked;
    setFieldValue("is_auto_renewal", isChecked ? 1 : 0);
  };

  const handleChangeFields = (e) => {
    setSelectContract({ type: e.target.id });
  };

  // const handlePaymentChange = (obj) => {
  //   const paymentMode = obj?.value?.toLowerCase() || null;
  //   setFieldValue("payment_mode", paymentMode);

  //   if (!paymentMode) return;

  //   const startDate = moment().startOf("day"); // today
  //   const dueDate = calculateDueDate(startDate, paymentMode);

  //   setFieldValue("start_date", startDate.format("YYYY-MM-DD"));
  //   setFieldValue("due_date", dueDate.format("YYYY-MM-DD"));
  // };

  const handlePaymentChange = (obj) => {
    const paymentMode = obj?.value?.toLowerCase() || null;
    setFieldValue("payment_mode", paymentMode);
    if (paymentMode === 'one time') {
      setFieldValue("is_auto_renewal", 0);
    }

    if (!paymentMode) return;

    // ✅ Use last selected start_date if available
    const startDate = values.start_date ? moment(values.start_date) : moment().startOf("day");
    const dueDate = calculateDueDate(startDate, paymentMode);
    if (!values.start_date) {
      setFieldValue("start_date", startDate.format("YYYY-MM-DD"));
    }
    setFieldValue("due_date", dueDate.format("YYYY-MM-DD"));
  };

  useEffect(() => {
    if (selectServices) {
      setTeamList([]);
      setFieldValue('service', selectServices?.value);
      GetServiceTeamList(selectServices?.value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectServices])

  useEffect(() => {
    if (renewServices?.service) {
      setTeamList([]);
      setSelectServices({ value: renewServices?.service, label: renewServices?.service?.replaceAll("_", " ")?.toLowerCase() })
      setFieldValue('service', renewServices?.service);
      GetServiceTeamList(renewServices?.service);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [renewServices?.service]);

  const GetServiceTeamList = async (services_val) => {
    try {
      setTeamLoading(true);
      const formData = new FormData();
      formData.append('projectId', updateItem?.id);
      formData.append('serviceName', services_val);
      const { data, status } = await ServiceTeamList(formData);
      if (status === 200) {
        setTeamList(data?.data);
      }
      setTeamLoading(false);
    } catch (error) {
      setTeamLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    if (show && userInfo?.id) {
      getSubUser(userInfo?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.id, show])

  const [subUserList, setSubUserList] = useState([]);
  const [userLoading, setUserLoading] = useState(false);

  const getSubUser = async (userId) => {
    try {
      if (userId) {
        setUserLoading(true);
        const { data, status } = await ProjectSubUser(userId, '');
        if (status === 200) {
          const arrList = isArrayValid(data?.data)?.map(item => ({
            full_name: `${item?.first_name ?? ''} ${item?.last_name ?? ''}`.trim(),
            role: item?.roles?.[0]?.name === 'sub_assign_user' ? 'admin' : item?.roles?.[0]?.name ?? 'unknown',
            ...item
          }))?.filter(role => role?.value !== "client" && role?.value !== "admin" && role?.value !== "cms_sub_user") || [];
          setSubUserList(arrList);
        }
        setUserLoading(false);
      }
    } catch (error) {
      setUserLoading(false);
      errorToast(error);
    }
  };

  const OptionWithIcon = ({ isSelected, data, innerProps, ...props }) => {
    const handleClick = (e) => {
      if (data?.isAssigned === 1) {
        e.stopPropagation();
        e.preventDefault();
        return;
      }
      innerProps.onClick && innerProps.onClick(e);
    };

    const handleDelete = (e) => {
      e.stopPropagation(); // prevent select
      e.preventDefault();
      handleTeamDelete(data?.id); // 🔥 call properly
    };

    return (
      <>
        <components.Option {...props} innerProps={{ ...innerProps, onClick: handleClick }} isDisabled={data?.isAssigned === 1} >
          <div className="services-option" title={data?.isAssigned === 1 ? "Already assigned" : ""}>
            <span> {data?.name} </span>
            {data?.isAssigned === 1 && (<div className="action-btn text-danger" style={{ cursor: "pointer" }} onClick={handleDelete} > <i className="ri-delete-bin-5-fill font-size-16"></i> </div>)}
          </div>
        </components.Option>
      </>
    );
  };

  const handleTeamDelete = async (teamId) => {
    try {
      const payload = {
        projectId: updateItem?.id,
        teamIds: [teamId] ?? []
      };
      const { data, status } = await TeamsDelete(payload);
      if (status === 200) {
        toast.success(data?.message);
        const updated = isArrayValid(teamList)?.map(item => {
          if (data?.data?.includes(item?.id)) {
            return { ...item, isAssigned: 0 };
          }
          return item;
        });
        setTeamList(updated);
      }
    } catch (error) {
      errorToast(error);
    }
  };
  return (
    <>
      <Modal
        backdropClassName="backdrop-overly"
        className="agency-modal"
        show={show}
        onHide={handleClose}
        size={'lg'}
        centered
        backdrop="static"
      >
        <>
          <div className="modal-header">
            <h5 className="modal-title">{renewServices ? 'Renew' : 'Add'} Service</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <div className='form-group'>
              <div className="row g-3">
                <div className='col-md-6 service-dropdown'>
                  <label className="form-label">Service <span className="text-danger">*</span></label>
                  <SelectOrCreateServices
                    servicesList={servicesList}
                    setServicesList={setServicesList}
                    setSelectServices={setSelectServices}
                    selectServices={selectServices}
                    loading={loadingServices}
                  />
                  {errors?.service && touched?.service && (
                    <small className="text-danger">{errors?.service}</small>
                  )}
                </div>
                <div className='col-md-6'>
                  <label className="form-label">Auto Recurring</label>
                  <Form.Check
                    type="checkbox"
                    id="auto_renewal"
                    label="Monthly/Yearly auto recurring"
                    name="is_auto_renewal"
                    disabled={values?.payment_mode === 'one time'}
                    value={values?.is_auto_renewal ?? ''}
                    onChange={handleAutoRenewalChange}
                    checked={values?.is_auto_renewal === 1 ? true : false}
                  />
                </div>
              </div>
            </div>
            <div className='form-group'>
              <div className="row g-3">
                <div className='col-md-6'>
                  <label className="form-label">Budget <span className="text-danger">*</span></label>
                  <div className="input-group budget-currency-dropdown">
                    <SearchSelect
                      className="currency-budget-dropdown"
                      options={currentListData || ""}
                      getOptionLabel={(opt) => opt.code}
                      getOptionValue={(opt) => opt.name}
                      placeholder="Currency"
                      formatOptionLabel={currentListData => (
                        <div className="project-item">
                          <span className='text-capitalize'>{currentListData?.code}</span>
                        </div>
                      )}
                      onChange={(obj) => setFieldValue("currency", obj?.value || null)}
                      value={currentListData?.find((el) => el.code === values.currency) || null}
                      maxMenuHeight={150}
                    />
                    <input
                      className="form-control"
                      type="number"
                      placeholder="Enter budget"
                      name="budget"
                      value={String(values?.budget ?? '').replace(/[^0-9]/g, '')}
                      onChange={handleChange}
                    />
                  </div>
                  {errors?.budget && touched?.budget ? (
                    <small className="text-danger">{errors?.budget}</small>
                  ) : errors?.currency && touched?.currency && (
                    <small className="text-danger">{errors?.currency}</small>
                  )}
                </div>
                <div className='col-md-6'>
                  <label className="form-label">Payment Mode <span className="text-danger">*</span></label>
                  <SearchSelect
                    options={paymentModeData || ""}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    placeholder="Select Payment Mode"
                    onChange={(obj) => handlePaymentChange(obj)}
                    value={paymentModeData?.find((user) => user.value === values.payment_mode) || null}
                  />
                  {errors?.payment_mode && touched?.payment_mode && (
                    <small className="text-danger">{errors?.payment_mode}</small>
                  )}
                </div>
              </div>
            </div>
            <div className='form-group'>
              <div className="row g-3">
                <div className='col-md-6'>
                  <label className="form-label">Start Date <span className="text-danger">*</span></label>
                  <div className='daterangepicker-block coupon-datepicker'>
                    <DatePicker
                      highlightToday={false}
                      name="start_date"
                      disabled={!values.payment_mode}
                      value={values?.start_date || ''}
                      selected={values?.start_date ? new Date(values.start_date) : null}
                      placeholder='Start date'
                      // onChange={(date) => setFieldValue('start_date', date ? date.format("YYYY-MM-DD") : '')}
                      onChange={(date) => {
                        const startDate = date ? date?.format("YYYY-MM-DD") : '';
                        setFieldValue('start_date', startDate);
                        const paymentMode = values.payment_mode?.toLowerCase() || null;
                        const dueDate = calculateDueDate(startDate, paymentMode);
                        setFieldValue("due_date", dueDate.format("YYYY-MM-DD"));
                      }}
                    />
                  </div>
                  {errors?.start_date && touched?.start_date && (
                    <small className="text-danger">{errors?.start_date}</small>
                  )}
                </div>
                <div className='col-md-6'>
                  <label className="form-label">Due Date {values?.payment_mode !== 'one time' && <span className="text-danger">*</span>}</label>
                  <div className='daterangepicker-block coupon-datepicker'>
                    <DatePicker
                      highlightToday={false}
                      readOnly={values?.payment_mode === 'one time'}
                      disabled={!values?.payment_mode || values?.payment_mode === 'one time'}
                      value={values?.due_date || ''}
                      name="due_date"
                      minDate={values?.start_date ? moment(values.start_date).toDate() : new Date()}
                      selected={values?.due_date ? new Date(values.due_date) : null}
                      placeholder="Due date"
                      onChange={(date) => setFieldValue("due_date", date ? date.format("YYYY-MM-DD") : '')}
                    />
                  </div>
                  {errors?.due_date && touched?.due_date && (
                    <small className="text-danger">{errors?.due_date}</small>
                  )}
                </div>
              </div>
            </div>
            <div className='form-group'>
              <div className="row g-3">
                <div className='col-md-6'>
                  <label className="form-label">Team</label>
                  <SearchSelect
                    options={teamList || ""}
                    components={{ Option: OptionWithIcon }}
                    getOptionLabel={(opt) => textCapitalize(opt.name)}
                    getOptionValue={(opt) => opt.id}
                    placeholder="Select team"
                    onChange={(obj) => setFieldValue('team_id', obj?.id)}
                    value={teamList?.find((el) => el?.id === values?.team_id) || null}
                    isLoading={teamLoading}
                    isOptionDisabled={(option) => option?.isAssigned === 1}
                    formatOptionLabel={(option) => (
                      <span title={option?.isAssigned === 1 ? "Already assigned" : ""} style={{ display: "inline-block", width: "100%" }}>
                        {textCapitalize(option?.name)}
                      </span>
                    )}
                  />
                </div>
                <div className='col-md-6'>
                  <label className="form-label">Manager</label>
                  <SearchSelect
                    options={subUserList || []}
                    getOptionLabel={(opt) =>
                      `${opt.full_name || ""} ${opt?.role?.replaceAll("_", " ") || ""}`
                    }
                    getOptionValue={(opt) => opt.id}
                    onChange={(obj) => setFieldValue('manager_id', obj?.id)}
                    value={subUserList?.find((el) => el?.id === values?.manager_id) || null}
                    formatOptionLabel={(option) => (
                      <div className="project-item text-capitalize">
                        <span>{option?.full_name}</span><strong style={{ fontWeight: 600 }}>({option?.role?.replaceAll('_', ' ')})</strong>
                      </div>
                    )}
                    placeholder="Select manager"
                    isLoading={userLoading}
                  />
                </div>
              </div>
            </div>
            <div className='form-group'>
              <label className="form-label mb-3">Contract link <small>(add link of the document or add attachment)</small> </label>
              <Form.Check
                inline
                label="Attachment"
                name="contract"
                type="radio"
                id="attachment"
                checked={selectContract?.type === 'attachment'}
                onChange={handleChangeFields}
              />
              <Form.Check
                inline
                label="Contract link"
                name="contract"
                type="radio"
                id="contract_link"
                checked={selectContract?.type === 'contract_link'}
                onChange={handleChangeFields}
              />
              {selectContract?.type === 'attachment' ? <>
                <div className="attachment-input pt-2">
                  <div className="attachment-icon">
                    {fileType === 'pdf' ? <iframe
                      src={values?.attachment && values?.attachment?.length ? URL.createObjectURL(values?.attachment[0]) : values?.attachment_url ? values?.attachment_url : AvatarImg}
                      style={{ height: "70px", width: "98px" }}
                      title="PDF Viewer"
                      allowFullScreen
                    /> :
                      <img src={fileType === 'csv' ? Csv : fileType === 'xlsx' ? Excel : values?.attachment && values?.attachment?.length ? URL.createObjectURL(values?.attachment[0]) : values?.attachment_url ? values?.attachment_url : AvatarImg} alt="" className={`profile-user-img ${fileType === 'csv' || fileType === 'xlsx' ? 'csv-excel-img' : ''}`} />
                    }
                  </div>
                  {values?.attachment?.length > 0 ?
                    <button className='form-label' onClick={handleFileRemove}><i className="ri-close-fill"></i></button>
                    : <label htmlFor="file-input" className={`form-label mb-0`}>
                      <i className="ri-pencil-fill"></i>
                    </label>}
                  <input
                    className="form-control"
                    id="file-input"
                    type="file"
                    name="attachment"
                    accept=".jpeg, .png, .jpg, .svg, .pdf, .csv, .xlsx, .xls"
                    disabled={values.contract_link}
                    onChange={handleFileChange}
                    hidden
                  />
                </div>
                {errors?.attachment && touched?.attachment && (
                  <small className="text-danger">{errors?.attachment}</small>
                )}
              </> : <>
                <label className="form-label">Contract link </label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter Link"
                  name="contract_link"
                  value={values.contract_link ?? ""}
                  disabled={values.attachment}
                  onChange={handleChange}
                />
                {errors?.contract_link && touched?.contract_link && (
                  <small className="text-danger">{errors?.contract_link}</small>
                )}
              </>}
            </div>
            <div className="action-block">
              <button className='btn btn-primary btn-sm' onClick={handleSubmit} disabled={isProcessing} type="submit" >
                Save {isProcessing ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-right-line"></i>}
              </button>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default AddBudgetModal
