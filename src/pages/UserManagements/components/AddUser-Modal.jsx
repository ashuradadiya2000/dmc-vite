import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AddUserDetail, CheckMailExists, GetPermissionsList } from '../../../services/user-management';
import { Col, Modal, Nav, Row, Spinner, Tab, } from 'react-bootstrap';
import { emailRegex, errorToast, generateRandomPassword, isArrayValid } from '../../../helper';
import AddProjectModal from './AddProject-Modal';
import ProjectTable from './project-table';
import { EditIcons, LimitCard, NoAccessIcons, ViewIcons } from '../../../components/icons/icons';
import { useSelector } from 'react-redux';
import ConnectAdminModal from '../../SubscriptionPlanList/ConnectAdmin-modal';
import SearchSelect from '../../../components/select';
import { AccountPermissions, ClientPermissions, ExecutivePermissions, ManagerPermissions, SalesPermissions, StaffContributorPermissions, SubAdminPermissions, ViewPermissions } from './data';

const AddUserModalList = ({ fetchUserList, setShow, roleData, roleLoading }) => {
  const [permissionData, setPermissionData] = useState([]);
  const [projectShow, setProjectShow] = useState(false);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [projectsItem, setProjectsItem] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectPermissions, setSelectPermissions] = useState([]);
  const [allPermissions, setAllPermissions] = useState([]);
  const [allMainPermissions, setAllMainPermissions] = useState([]);
  const [selectAllPermissions, setSelectAllPermissions] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [checkNotification, setCheckNotification] = useState(true);
  const [exitLimit, setExitLimit] = useState(false);
  const [mailStatus, setMailStatus] = useState("");
  const [accessItem, setAccessItem] = useState([{ value: 'edit', label: 'Edit', icons: <EditIcons /> }]);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { projectDataList } = useSelector((state) => state?.projectListItem);

  const handleConnectClose = () => {
    setExitLimit(false);
    setShow(false);
  }

  const [mailNotification, setMailNotification] = useState({
    daily_key_ranking: true,
    // weekly_key_ranking: true,
    google_ads_daily_report: true,
    // google_ads_weekly_report: true,
    seo_audi_report: true
  });
  const [addUser, setAddUser] = useState({
    first_name: null,
    last_name: null,
    email: null,
    password: null,
    // department: null,
    service: null,
    designation: null,
    permissions: null,
    project_ids: null,
    notifications: {
      daily_key_ranking: null,
      // weekly_key_ranking:null,
      google_ads_daily_report: null,
      // google_ads_weekly_report: null,
      seo_audi_report: null
    },
    mail_notification: null,
    errors: null,
  });

  const fetchPermissionsList = async () => {
    try {
      const { data, status } = await GetPermissionsList();
      if (status === 200) {
        const currentList = data?.data && Object.entries(data?.data)?.map(([accessName, values]) => {
          return {
            accessName,
            accessData: values?.sort((a, b) => a.name_position - b.name_position)
          };
        })?.filter((item) => item?.accessName !== "ai");
        const allPermissionName = currentList?.flatMap(item => item?.accessData?.map(accessItem => accessItem?.name));
        const defaultPermission = allPermissionName?.filter(el => el && !el.startsWith("view_"));
        setSelectPermissions(defaultPermission);
        setAllPermissions(defaultPermission);
        setPermissionData(currentList);
        const mainPermissionName = currentList?.map(el => el?.accessName)
        setSelectAllPermissions(mainPermissionName);
        setAllMainPermissions(mainPermissionName);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    fetchPermissionsList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleProjectClose = () => {
    setSelectedProjects([]);
    setProjectShow(false);
  }
  const handleProjectShow = () => {
    setProjectShow(true);
  }

  const handleNext = () => {
    const errors = validateCurrentStep(addUser);
    if (Object.keys(errors).length) {
      setAddUser(prev => ({ ...prev, errors }));
      return;
    }

    if (currentStep === 1) {
      FetchMailExists();
    } else {
      setCurrentStep(prev => prev + 1);
      setAddUser(prev => ({ ...prev, errors: {} }));
    }
  };

  const FetchMailExists = async () => {
    try {
      const { data, status } = await CheckMailExists(addUser?.email);
      if (status === 200) {
        const exists = data?.data === true;
        setMailStatus(exists);
        if (exists) {
          setAddUser(prev => ({
            ...prev,
            errors: { email: "This email is already registered." },
          }));
        } else {
          setCurrentStep(prev => prev + 1);
          setAddUser(prev => ({ ...prev, errors: {} }));
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prevStep => prevStep - 1);
  };

  const validateCurrentStep = (userData) => {
    const errors = {};
    switch (currentStep) {
      case 1:
        if (!userData.designation) {
          errors.designation = 'Please select your designation.';
        }
        if (!userData.first_name) {
          errors.first_name = 'Please fill in the first name.';
        }
        if (!userData.last_name) {
          errors.last_name = 'Please fill in the last name.';
        }
        if (!userData.email) {
          errors.email = 'Please fill in the email.';
        } else if (!emailRegex.test(userData.email)) {
          errors.email = 'Please enter a valid email address.';
        }
        if (!userData?.password) {
          errors.password = 'Please fill in the password.';
        } else if (userData?.password?.length < 6) {
          errors.password = 'Minimum 6 characters required.';
        } else if (userData?.password?.length > 16) {
          errors.password = 'Maximum 16 characters allowed.';
        }
        break;
      case 2:
        if (!selectPermissions || selectPermissions?.length == 0) {
          errors.permissions = 'Please select your permissions!';
          toast.error('Please select your permissions!');
        }
        break;
      case 3:
        if (!projectsItem || projectsItem?.length == 0) {
          errors.project_ids = 'Please select your project!';
          toast.error('Please select your project!');
        }
        break;
      default:
        break;
    }
    return errors;
  };

  const handleAddUser = async () => {
    try {
      setIsProcessing(true);
      const projectsArr = [];
      for (const item of projectsItem) {
        const newObj = item?.id;
        projectsArr.push(newObj);
      }
      const payload = {
        first_name: addUser?.first_name,
        last_name: addUser?.last_name,
        email: addUser?.email,
        password: addUser?.password,
        designation: addUser?.designation,
        permissions: selectPermissions ?? [],
        project_ids: projectsArr ?? [],
        parent_id: userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id,
        notifications: {
          daily_key_ranking: mailNotification?.daily_key_ranking == true ? 1 : 0,
          // weekly_key_ranking:mailNotification?.weekly_key_ranking == true ? 1 : 0,
          google_ads_daily_report: mailNotification?.google_ads_daily_report == true ? 1 : 0,
          // google_ads_weekly_report:mailNotification?.google_ads_weekly_report == true ? 1 : 0,
          seo_audi_report: mailNotification?.seo_audi_report == true ? 1 : 0,
        },
        mail_notification: checkNotification ?? addUser?.mail_notification == true ? 1 : 0,
      }
      var { data, status } = await AddUserDetail(payload);
      if (status === 200) {
        await fetchUserList();
        toast.success(data?.message);
        setShow(false);
      }
    } catch (error) {
      if (error?.response?.data?.hasLimitOver === true) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(error);
      }
    }
    setIsProcessing(false);
  };

  const handleChangeFields = (e) => {
    const { name, value } = e.target;
    setAddUser(prevAddUser => ({
      ...prevAddUser,
      [name]: value
    }));
  };

  const handleCheckNotification = (e) => {
    const { name, checked } = e.target;
    setMailNotification(prevCheckboxes => ({
      ...prevCheckboxes,
      [name]: checked
    }));
  };

  const handleGeneratePassword = () => {
    const newPassword = generateRandomPassword();
    setAddUser((prev) => ({
      ...prev,
      password: newPassword,
    }));
  };

  const handlePermissionChange = (item, selectedOption, ele, filteredItem) => {
    let updatedPermissions = [...selectPermissions];
    if (selectedOption.value === 'edit') {
      updatedPermissions = updatedPermissions?.filter((el) => el !== item?.name && el !== `view_${item?.name}`);
      updatedPermissions.push(item?.name);
    } else if (selectedOption.value === 'view') {
      updatedPermissions = updatedPermissions?.filter((el) => el !== item?.name && el !== `view_${item?.name}`);
      updatedPermissions.push(`view_${item?.name}`);
    } else if (selectedOption.value === 'default') {
      updatedPermissions = updatedPermissions?.includes(item?.name)
        ? updatedPermissions.filter((el) => el !== item?.name)
        : [...updatedPermissions, item?.name];
    } else if (selectedOption.value === 'no_access') {
      updatedPermissions = updatedPermissions?.filter((el) => el !== item?.name && el !== `view_${item?.name}`);
    }
    setSelectPermissions(updatedPermissions);

    const filteredData = {
      ...ele,
      accessData: filteredItem?.filter(item => !item.name.startsWith("view_"))
    };

    if (filteredData?.accessData && filteredData.accessData.length > 0) {
      const len = filteredData?.accessData?.length;
      const count = filteredData?.accessData?.filter(ele => updatedPermissions?.includes(ele?.name)).length;
      if (len === count) {
        setSelectAllPermissions(prevPermissions => [...prevPermissions, filteredData?.accessName]);
      } else if (count !== 0) {
        setSelectAllPermissions(prevPermissions => prevPermissions.filter(permission => permission !== filteredData?.accessName));
      }
    }
  };

  const handleSelectChange = (selectedOption, item, ele, filteredData) => {
    setAccessItem((prev) => ({
      ...prev,
      [item.name]: selectedOption || { value: 'edit', label: 'Edit', icons: <EditIcons /> },
    }));
    handlePermissionChange(item, selectedOption, ele, filteredData);
  };

  const handlePermissionAllChange = (item, accessData) => {
    const isSelected = selectAllPermissions.includes(item?.accessName);
    const accessNames = accessData?.reduce((acc, access) => {
      if (!access.name?.startsWith("view_") && access.name !== "planner" && access.name !== "view_planner") {
        acc.push(access.name);
      }
      return acc;
    }, []);

    if (isSelected) {
      setSelectAllPermissions(selectAllPermissions?.filter((el) => el !== item?.accessName));
      setSelectPermissions(selectPermissions?.filter((permission) => permission !== "planner" && permission !== "view_planner"));
      setSelectPermissions(selectPermissions?.filter((permission) => !accessNames.includes(permission)));
    } else {
      setSelectAllPermissions([...selectAllPermissions, item?.accessName]);
      const filteredAccessNames = accessNames.filter(
        (name) => name !== "planner" && name !== "view_planner" && !selectPermissions.includes(name)
      );
      if (selectPermissions.includes("view_planner") && filteredAccessNames.includes("planner")) {
        filteredAccessNames.push("planner");
      }
      if (selectPermissions.includes("planner") && filteredAccessNames.includes("view_planner")) {
        filteredAccessNames.push("view_planner");
      }

      const mergedPermissions = [...new Set([...selectPermissions, ...filteredAccessNames])];
      setSelectPermissions(mergedPermissions);
    }
  };

  const handleCancel = () => {
    setSelectPermissions([]);
    setSelectedProjects([]);
    setAddUser({});
    setShow(false);
  };

  const handleTabChange = (eventKey) => {
    if (!mailStatus) {
      setCurrentStep(parseInt(eventKey));
    }
  };

  const accessData = [
    { value: 'edit', label: "Edit", icons: <EditIcons /> },
    { value: 'view', label: "View", icons: <ViewIcons /> },
    { value: 'no_access', label: "No Access", icons: <NoAccessIcons /> },
  ]

  const handleDesignation = (obj) => {
    setAddUser((prev) => ({
      ...prev,
      designation: obj?.value || '',
    }));

    // fresh copies each time so no leftover from previous designation
    let updatedPermissions = [...allPermissions];
    let updatedAllPermissions = [...allMainPermissions];

    if (obj?.value === 'client') {
      updatedPermissions = updatedPermissions.filter(el => !ClientPermissions.includes(el));
      updatedAllPermissions = updatedAllPermissions.filter(
        el => !['access_and_control_options', 'ai', 'seo'].includes(el)
      );
      updatedPermissions = [...new Set([...updatedPermissions, ...ViewPermissions])];

    } else if (['staff', 'contributor'].includes(obj?.value)) {
      updatedPermissions = updatedPermissions.filter(el => !StaffContributorPermissions.includes(el));
      updatedAllPermissions = updatedAllPermissions.filter(
        el => !['access_and_control_options', 'ai', 'crm', 'social_media', 'seo'].includes(el)
      );
      updatedPermissions = [...new Set([...updatedPermissions, ...ViewPermissions, 'view_inquiry', 'view_planner'])];

    } else if (obj?.value === 'accounts') {
      updatedPermissions = updatedPermissions.filter(el => !AccountPermissions.includes(el));
      updatedAllPermissions = updatedAllPermissions.filter(
        el => !['access_and_control_options', 'crm', 'seo', 'social_media'].includes(el)
      );
      updatedPermissions = [...new Set([...updatedPermissions, ...ViewPermissions, 'view_inquiry', 'view_planner'])];

    } else if (obj?.value === 'sales') {
      updatedPermissions = updatedPermissions.filter(el => !SalesPermissions.includes(el));
      updatedAllPermissions = updatedAllPermissions.filter(
        el => el !== 'access_and_control_options' && el !== 'social_media'
      );
      updatedPermissions = [...new Set([...updatedPermissions, 'view_planner'])];

    } else if (obj?.value === 'manager') {
      updatedPermissions = updatedPermissions.filter(el => !ManagerPermissions.includes(el));
      updatedAllPermissions = updatedAllPermissions.filter(
        el => el !== 'access_and_control_options' && el !== 'ai'
      );

    } else if (obj?.value === 'executive') {
      updatedPermissions = updatedPermissions.filter(el => !ExecutivePermissions.includes(el));
      updatedAllPermissions = updatedAllPermissions.filter(
        el => el !== 'access_and_control_options' && el !== 'ai'
      );
      updatedPermissions = [...new Set([...updatedPermissions, ...ViewPermissions, 'view_inquiry', 'view_planner'])];
    } else if (obj?.value === 'sub_admin') {
      updatedPermissions = updatedPermissions.filter(el => !SubAdminPermissions.includes(el));
      updatedAllPermissions = updatedAllPermissions.filter(
        el => el !== 'access_and_control_options'
      );

    } else {
      // default → give clientPermissions
      updatedPermissions = [...new Set([...updatedPermissions, ...ClientPermissions])];
    }

    setSelectPermissions(updatedPermissions);
    setSelectAllPermissions(updatedAllPermissions);
  };
  return (
    <>
      <Tab.Container id="left-tabs-example" defaultActiveKey="1" activeKey={currentStep?.toString()} onSelect={handleTabChange}>
        <Row>
          <Col lg={4} xl={3}>
            <Nav variant="pills" className="flex-lg-column tab-siderbar">
              <Nav.Item>
                <Nav.Link eventKey="1"><span>Account Settings</span></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="2"><span>User Permissions</span></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="3"><span>Access to projects</span></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="4"><span>Mail Notifications</span></Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
          <Col lg={8} xl={9}>
            <Tab.Content>
              {currentStep === 1 &&
                <Tab.Pane eventKey="1">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Account Settings</div>
                    <div className='tab-body'>
                      <p className='subtitle-block'>ACCOUNT TYPE</p>
                      <p><strong>Manager</strong> is able to create their own projects and edit or delete the projects assigned to them.</p>
                      <p><strong>Client</strong> is able to view the projects they have access to but can't edit or delete them.</p>
                      <hr className="separator-line"></hr>
                      <p className='subtitle-block mb-4'>PERSONAL INFORMATION</p>
                      <div className="add-features-form row g-3">
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">First name <span className="text-danger">*</span></label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter first Name"
                            value={addUser?.first_name ?? ''}
                            onChange={handleChangeFields}
                            name="first_name"
                          />
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.first_name}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Last name <span className="text-danger">*</span></label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter last Name"
                            value={addUser?.last_name ?? ''}
                            onChange={handleChangeFields}
                            name="last_name"
                          />
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.last_name}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Email <span className="text-danger">*</span></label>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={addUser?.email ?? ''}
                            onChange={handleChangeFields}
                            name="email"
                          />
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.email}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Role<span className="text-danger">*</span></label>
                          <SearchSelect
                            options={roleData || []}
                            placeholder="Select Role"
                            className="text-capitalize"
                            getOptionLabel={(opt) => opt.label?.replaceAll('_', ' ')}
                            getOptionValue={(opt) => opt.value}
                            formatOptionLabel={(option) => (
                              <div className="access-item">
                                <span>{option?.label?.replaceAll('_', ' ')}</span>
                              </div>
                            )}
                            isLoading={roleLoading}
                            value={roleData?.find((el) => el?.value === addUser?.designation) || ''}
                            onChange={(el) => handleDesignation(el)}
                            maxMenuHeight={100}
                            menuPlacement="auto"
                            menuPortalTarget={document.body}
                          />
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.designation}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Password <span className="text-danger">*</span></label>
                          <div className='password-input'>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter password"
                              value={addUser?.password ?? ''}
                              onChange={handleChangeFields}
                              name="password"
                            />
                            <span onClick={handleGeneratePassword}>Generate</span>
                          </div>
                          {addUser?.errors && <small className="text-danger">{addUser?.errors?.password}</small>}
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
              }
              {currentStep === 2 &&
                <Tab.Pane eventKey="2">
                  <div className='tab-content-block permissions-list'>
                    <div className='tab-title'>User Permissions</div>
                    <div className='tab-body'>
                      {isArrayValid(permissionData)?.map((ele, index) => {
                        const defaultPermissionList = ele?.accessData?.filter(el => el.name && !el.name.startsWith("view_"))?.filter(el => el?.name !== 'white_label');
                        const isLimitedRole = ["manager", "executive"].includes(addUser?.designation);
                        const restrictedNames = ["api", "project_restore"];
                        const isclientRole = ["client", "staff", "contributor", "accounts", "sales"].includes(addUser?.designation);
                        const clientRole = ["team_and_users", "api", "project_restore"];
                        const filteredData = isLimitedRole ? defaultPermissionList?.filter(item => !restrictedNames?.includes(item.name)) : isclientRole ? defaultPermissionList?.filter(item => !clientRole?.includes(item.name)) : defaultPermissionList;
                        return (
                          <>
                            <div className={`permission-item`} key={index}>
                              <p className='subtitle-block'>{ele?.accessName?.replaceAll('_', ' ')}
                                {ele?.accessName !== 'crm' && ele?.accessName !== 'seo' &&
                                  <div className='form-switch custom-switch mb-0'>
                                    <input
                                      type="checkbox"
                                      role="switch"
                                      name={ele?.accessName}
                                      id={`per_${index}`}
                                      className="form-check-input"
                                      onChange={() => handlePermissionAllChange(ele, filteredData)}
                                      checked={selectAllPermissions?.includes(ele?.accessName)}
                                    />
                                  </div>
                                }
                              </p>
                              <table className='table'>
                                <thead>
                                  <tr>
                                    <th>Permissions</th>
                                    <th className='text-center'>Access</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {isArrayValid(filteredData)?.map((item, i) => {
                                    const isClient = addUser?.designation === 'client';
                                    const isSales = addUser?.designation === 'sales';
                                    const isLimitedRole = ['accounts', 'staff', 'contributor'].includes(addUser?.designation);

                                    // ✅ હવે બંને field check કરીએ
                                    const isRestrictedAccess =
                                      ['seo', 'crm', 'planner'].includes(ele?.accessName) ||
                                      ['seo', 'crm', 'planner'].includes(item?.name);

                                    const seoValue =
                                      (isClient && ele?.accessName === 'seo') || (isSales && item?.name === 'planner') ||
                                        (isLimitedRole && isRestrictedAccess)
                                        ? { value: 'view', label: 'View', icons: <ViewIcons /> }
                                        : { value: 'edit', label: 'Edit', icons: <EditIcons /> };
                                    return (
                                      <tr key={i}>
                                        <td className="form-switch custom-switch" >{item?.display_name}</td>
                                        <td className="form-switch custom-switch text-center">
                                          {ele?.accessName === 'crm' || ele?.accessName === 'seo' || item?.name === 'planner' ?
                                            <SearchSelect
                                              options={accessData || []}
                                              placeholder="Access"
                                              getOptionLabel={(opt) => opt.label}
                                              getOptionValue={(opt) => opt.value}
                                              formatOptionLabel={(option) => (
                                                <div className="access-item">
                                                  {option?.icons}
                                                  <span>{option?.label}</span>
                                                </div>
                                              )}
                                              isSearchable={false}
                                              className="access-select-dropdown"
                                              value={accessItem[item?.name] ?? seoValue}
                                              onChange={(selectedOption) => handleSelectChange(selectedOption, item, ele)}
                                            />
                                            :
                                            <input
                                              type="checkbox"
                                              role="switch"
                                              name={item?.name}
                                              id={`per_${i}${index}`}
                                              className="form-check-input"
                                              onChange={() => handleSelectChange({ value: 'default', label: 'Default', icons: <EditIcons /> }, item, ele, filteredData)}
                                              checked={selectPermissions?.includes(item?.name)}
                                            />
                                          }
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          </>
                        );
                      })}
                    </div>
                  </div>
                </Tab.Pane>
              }
              {currentStep === 3 &&
                <Tab.Pane eventKey="3">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Access to projects</div>
                    <div className='tab-body'>
                      <div className='projects-settings'>
                        <p className='subtitle-block mb-sm-0'>PROJECTS THE ACCOUNT HAS ACCESS TO</p>
                        <button className='btn btn-primary btn-sm' onClick={handleProjectShow}><i className="ri-add-line me-1 font-size-16"></i>Add projects</button>
                      </div>
                      {projectsItem &&
                        <ProjectTable
                          projectsItem={projectsItem}
                          setProjectsItem={setProjectsItem}
                          setSelectedProjects={setSelectedProjects}
                          selectedProjects={selectedProjects}
                        />}
                    </div>
                  </div>
                </Tab.Pane>
              }
              {currentStep === 4 &&
                <Tab.Pane eventKey="4">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Mail Notifications</div>
                    <div className='tab-body'>
                      <div className="form-check form-switch custom-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          role="switch"
                          id="notifications"
                          name='mail_notification'
                          checked={checkNotification ?? addUser?.mail_notification == true ? 1 : 0}
                          onChange={(e) => setCheckNotification(e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="notifications">Allow the user to manage notifications </label>
                      </div>
                      <div className='checkbox-list'>
                        <div className="checkbox checkbox-primary">
                          <input
                            type="checkbox"
                            name="daily_key_ranking"
                            id="daily_key_ranking"
                            className="form-check-input"
                            checked={mailNotification?.daily_key_ranking == true ? 1 : 0}
                            onChange={handleCheckNotification}
                          />
                          <label htmlFor="daily_key_ranking">Daily Keyword Ranking</label>
                        </div>
                        {/* <div className="checkbox checkbox-primary">
                        <input
                          type="checkbox"
                          name="weekly_key_ranking"
                          id="weekly_key_ranking"
                          className="form-check-input"
                          checked={mailNotification?.weekly_key_ranking == true ? 1 : 0}
                          onChange={handleCheckNotification}
                        />
                        <label htmlFor="weekly_key_ranking">Weekly Keyword Ranking</label>
                      </div> */}
                        <div className="checkbox checkbox-primary">
                          <input
                            type="checkbox"
                            name="google_ads_daily_report"
                            id="google_ads_daily_report"
                            className="form-check-input"
                            checked={mailNotification?.google_ads_daily_report == true ? 1 : 0}
                            onChange={handleCheckNotification}
                          />
                          <label htmlFor="google_ads_daily_report">Google Ads Daily Notifications</label>
                        </div>
                        {/* <div className="checkbox checkbox-primary">
                        <input
                          type="checkbox"
                          name="google_ads_weekly_report"
                          id="google_ads_weekly_report"
                          className="form-check-input"
                          checked={mailNotification?.google_ads_weekly_report == true ? 1 : 0}
                          onChange={handleCheckNotification}
                        />
                        <label htmlFor="google_ads_weekly_report">Google Ads Weekly Notifications</label>
                      </div> */}
                        <div className="checkbox checkbox-primary">
                          <input
                            type="checkbox"
                            name="seo_audi_report"
                            id="seo_audi_report"
                            className="form-check-input"
                            checked={mailNotification?.seo_audi_report == true ? 1 : 0}
                            onChange={handleCheckNotification}
                          />
                          <label htmlFor="seo_audi_report">On Page Audit Notifications</label>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
              }
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
      <div className='user-modal-footer'>
        <Row>
          <Col className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
            <Row>
              <Col lg={4} xl={3}></Col>
              <Col lg={8} xl={9}>
                <div className='card-footer user-management-flow'>
                  <div className='previous-btn'>
                    <button className='btn btn-secondary btn-sm min-100' onClick={handleCancel}>Cancel</button>
                    {currentStep !== 1 && <button onClick={handlePrevious} className='btn btn-secondary btn-sm min-100'>Previous</button>}
                  </div>
                  {currentStep < 4 && <button className='btn btn-primary btn-sm min-100' onClick={handleNext}>Next</button>}
                  {currentStep === 4 && <button className='btn btn-primary btn-sm min-100' type="submit" onClick={handleAddUser} disabled={isProcessing}>
                    Apply {isProcessing && <Spinner size='sm' className="ms-2" />}
                  </button>}
                  {userInfo?.parent_id ?
                    <ConnectAdminModal
                      show={exitLimit}
                      onHide={handleConnectClose}
                    /> :
                    exitLimit ? <LimitCard onClose={setExitLimit} /> : ''
                  }
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
      <Modal backdropClassName="backdrop-overly" className="add-team-modal" size={'lg'} show={projectShow} onHide={handleProjectClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add projects {selectedProjects?.length > 0 && `(${selectedProjects?.length} selected)`}</h5>
            <button type="button" className="btn-close" onClick={handleProjectClose}></button>
          </div>
          <div className='modal-body'>
            <AddProjectModal
              projects={projectDataList}
              setSelectedProjects={setSelectedProjects}
              selectedProjects={selectedProjects}
              projectLoading={false}
              setProjectsItem={setProjectsItem}
            />
          </div>
          <div className='modal-footer'>
            <button className='btn btn-secondary btn-sm min-100' onClick={handleProjectClose}>Cancel</button>
            <button className='btn btn-primary btn-sm min-100' onClick={() => { setProjectShow(false); setProjectsItem(selectedProjects) }}>Apply</button>
          </div>
        </>
      </Modal>
    </>
  );
};

export default AddUserModalList;
