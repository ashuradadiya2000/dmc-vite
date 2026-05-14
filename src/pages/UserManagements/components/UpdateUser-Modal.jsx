import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { UpdateUserDetail, userDataShow, GetPermissionsList } from '../../../services/user-management';
import { Col, Modal, Nav, Row, Spinner, Tab, } from 'react-bootstrap';
import { emailRegex, errorToast, getFaviconUrl, isArrayValid } from '../../../helper';
import ProjectTable from './project-table';
import { useSelector } from 'react-redux';
import ProjectTableAdmin from './project-table-admin';
import { IconsProvider } from '../../../components/icons/icons';
import SearchSelect from '../../../components/select';
import { AccountPermissions, ClientPermissions, ExecutivePermissions, ManagerPermissions, SalesPermissions, StaffContributorPermissions, SubAdminPermissions, ViewPermissions } from './data';

const UpdateUserModalList = ({ itemId, fetchUserList, setUpdateShow, roleData, roleLoading, userRole }) => {
  const { token, role } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [permissionData, setPermissionData] = useState([]);
  const [allPermissions, setAllPermissions] = useState([]);
  const [allMainPermissions, setAllMainPermissions] = useState([]);
  const [selectDesignation, setSelectDesignation] = useState("");
  const [defaultDesignation, setDefaultDesignation] = useState("");
  const [projectShow, setProjectShow] = useState(false);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [projectsList, setProjectsList] = useState([]);
  const [projectsItem, setProjectsItem] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectPermissions, setSelectPermissions] = useState([]);
  const [checkNotification, setCheckNotification] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [selectAllPermissions, setSelectAllPermissions] = useState([]);
  const [defaultAllPermissions, setDefaultAllPermissions] = useState([]);
  const [accessItem, setAccessItem] = useState([{ value: 'edit', label: 'Edit', icons: <IconsProvider.EditIcons /> }]);
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const [teamProjectList, setTeamProjectList] = useState([]);
  const [mailNotification, setMailNotification] = useState({
    daily_key_ranking: false,
    google_ads_daily_report: false,
    seo_audi_report: false,
  });
  const [updateUser, setUpdateUser] = useState({
    first_name: null,
    last_name: null,
    email: null,
    // department: null,
    // service: null,
    password: null,
    designation: null,
    permissions: null,
    project_ids: null,
    notifications: {
      daily_key_ranking: null,
      // weekly_key_ranking:null,
      google_ads_daily_report: null,
      // google_ads_weekly_report: null,
      seo_audi_report: null,
    },
    mail_notification: null,
    errors: null,
  });

  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, itemId]);

  const fetchById = async () => {
    try {
      var { data, status } = await userDataShow(itemId);
      if (status === 200) {
        const dataList = data?.data || '';
        await fetchPermissionsList(dataList?.permissionList);
        setTeamProjectList(projectDataList);
        setUpdateUser(dataList);
        setCheckNotification(dataList?.mail_notification == 1 ? true : false);
        setMailNotification({
          daily_key_ranking: dataList?.user_notification?.daily_key_ranking == 1 ? true : false,
          // weekly_key_ranking: dataList?.user_notification?.weekly_key_ranking == 1 ? true : false,
          google_ads_daily_report: dataList?.user_notification?.google_ads_daily_report == true ? 1 : 0,
          // google_ads_weekly_report:dataList?.user_notification?.google_ads_weekly_report == true ? 1 : 0,
          seo_audi_report: dataList?.user_notification?.seo_audi_report == true ? 1 : 0,
        })
        if (Array.isArray(dataList?.desiganation) && dataList?.desiganation?.length > 0) {
          setSelectDesignation({ value: dataList?.desiganation[0]?.toLowerCase(), label: dataList?.desiganation[0] });
          setDefaultDesignation({ value: dataList?.desiganation[0]?.toLowerCase(), label: dataList?.desiganation[0] });
        }
        if (Array.isArray(dataList?.permissionList) && dataList?.permissionList?.length > 0) {
          setSelectPermissions(dataList?.permissionList);
          const outputData = dataList?.permissionList?.reduce((acc, item) => {
            let value = 'edit';
            let label = 'Edit';
            let icons = <IconsProvider.EditIcons />;
            if (item.startsWith('view_')) {
              value = 'view';
              label = 'View';
              icons = <IconsProvider.ViewIcons />;
            }
            acc[item] = { value, label, icons };
            return acc;
          }, {});
          setAccessItem(outputData);
        }
        if (Array.isArray(dataList?.project_assigns) && dataList?.project_assigns?.length > 0) {
          setProjectsList(dataList?.project_assigns);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const fetchPermissionsList = async (itemList) => {
    try {
      const { data, status } = await GetPermissionsList();
      if (status === 200) {
        const currentList = data?.data && Object.entries(data?.data)?.map(([accessName, values]) => {
          return {
            accessName,
            accessData: values?.sort((a, b) => a.name_position - b.name_position)
          };
        })?.filter((item) => item?.accessName !== "ai");
        setPermissionData(currentList);
        const allPermissionName = currentList?.flatMap(item => item?.accessData?.map(accessItem => accessItem?.name));
        const defaultPermission = allPermissionName?.filter(el => el && !el.startsWith("view_"));
        setAllPermissions(defaultPermission);
        const mainPermissionName = currentList?.map(el => el?.accessName);
        setAllMainPermissions(mainPermissionName);
        const filteredData = currentList?.filter(parent => parent.accessName !== "crm" && parent.accessName !== "seo")?.map(parent => ({
          ...parent,
          accessData: parent?.accessData?.filter(ele => !ele?.name?.startsWith("view_"))
        }));
        const updatedSelectAllPermissions = [];
        filteredData?.forEach(item => {
          if (item?.accessData && item?.accessData?.length > 0) {
            const len = item?.accessData.length;
            const count = item?.accessData.filter(ele => itemList?.includes(ele?.name)).length;
            if (len === count) {
              updatedSelectAllPermissions.push(item?.accessName);
            }
          }
        });
        setSelectAllPermissions(updatedSelectAllPermissions);
        setDefaultAllPermissions(updatedSelectAllPermissions);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    const matchedProjects = projectsList?.map(item => {
      const project = teamProjectList?.find(project => project?.id == item?.project_id);
      if (project) {
        return {
          itemId: item?.id,
          ...project
        };
      }
      return null;
    }).filter(Boolean);
    setSelectedProjects(matchedProjects);
    setProjectsItem(matchedProjects);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teamProjectList, projectsList]);

  const handleProjectClose = () => {
    setProjectShow(false);
  }
  const handleProjectShow = () => {
    setProjectShow(true);
  }

  const handleNext = () => {
    const errors = validateCurrentStep(updateUser);
    if (Object.keys(errors).length === 0) {
      setCurrentStep(prevStep => prevStep + 1);
    } else {
      setUpdateUser(prevAddUser => ({ ...prevAddUser, errors: errors }));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prevStep => prevStep - 1);
  };

  const handleTabChange = (eventKey) => {
    setCurrentStep(parseInt(eventKey));
  };

  const validateCurrentStep = (userData) => {
    const errors = {};
    switch (currentStep) {
      case 1:
        if (userRole?.roles[0]?.name !== "admin" || userRole?.roles[0]?.name !== "sub_admin" || userRole?.roles[0]?.name !== "sub_assign_user") {
          if (!selectDesignation) {
            errors.designation = 'Please select your designation.';
          }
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
        break;
      case 2:
        if (!selectPermissions || selectPermissions?.length == 0) {
          errors.permissions = 'Please select your permissions!';
          toast.error('Please select your permissions!');
        }
        break;
      case 3:
        if (userRole?.roles[0]?.name !== "admin" && userRole?.roles[0]?.name !== "sub_admin" && userRole?.roles[0]?.name !== "sub_assign_user") {
          if (!projectsItem || projectsItem?.length == 0) {
            errors.project_ids = 'Please select your project!';
            toast.error('Please select your project!');
          }
        }
        break;
      default:
        break;
    }
    return errors;
  };

  const handleUpdateUser = async () => {
    try {
      const errors = validateCurrentStep();
      if (Object.keys(errors).length === 0) {
        setIsProcessing(true);
        const projectsArr = isArrayValid(projectsItem)?.map(item => ({ id: item?.itemId ?? null, project_id: item?.id }));
        const payload = {
          first_name: updateUser?.first_name,
          last_name: updateUser?.last_name,
          email: updateUser?.email,
          designation: userRole?.roles[0]?.name === "admin" ? 'admin' : role === 'sub_admin' && userRole?.roles[0]?.name === "sub_admin" ? 'sub_admin' : userRole?.roles[0]?.name === "sub_assign_user" ? 'sub_assign_user' : selectDesignation?.value,
          permissions: selectPermissions ?? [],
          parent_id: userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id,
          project_ids: userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_assign_user" ? null : projectsArr,
          notifications: {
            id: updateUser?.user_notification?.id ? updateUser?.user_notification?.id : null,
            daily_key_ranking: mailNotification?.daily_key_ranking == true ? 1 : 0,
            // weekly_key_ranking:mailNotification?.weekly_key_ranking == true ? 1 : 0,
            google_ads_daily_report: mailNotification?.google_ads_daily_report == true ? 1 : 0,
            // google_ads_weekly_report:mailNotification?.google_ads_weekly_report == true ? 1 : 0,
            seo_audi_report: mailNotification?.seo_audi_report == true ? 1 : 0
          },
          mail_notification: checkNotification ?? updateUser?.mail_notification == true ? 1 : 0,
        }
        var { data, status } = await UpdateUserDetail(itemId, payload);
        if (status === 200) {
          await fetchUserList();
          toast.success(data?.message);
          setUpdateShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
    } catch (error) {
      errorToast(error);
    }
    setIsProcessing(false);
  };

  const handleChangeFields = (e) => {
    const { name, value } = e.target;
    setUpdateUser(prevAddUser => ({
      ...prevAddUser,
      [name]: value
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
      [item.name]: selectedOption || { value: 'edit', label: 'Edit', icons: <IconsProvider.EditIcons /> },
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
    setUpdateUser({});
    setUpdateShow(false);
  };

  const toggleSelectProject = (project) => {
    const projectId = project?.id;
    if (selectedProjects.some((ele) => ele?.id === projectId)) {
      setSelectedProjects(selectedProjects.filter((el) => el.id !== projectId));
    } else {
      setSelectedProjects([...selectedProjects, project]);
    }
  };
  const handleSelectAll = () => {
    if (selectedProjects?.length === teamProjectList?.length) {
      setSelectedProjects([]);
    } else {
      setSelectedProjects(teamProjectList);
    }
  };
  const handleCheckNotification = (e) => {
    const { name, checked } = e.target;
    setMailNotification(prevCheckboxes => ({
      ...prevCheckboxes,
      [name]: checked
    }));
  };

  const accessData = [
    { value: 'edit', label: "Edit", icons: <IconsProvider.EditIcons /> },
    { value: 'view', label: "View", icons: <IconsProvider.ViewIcons /> },
    { value: 'no_access', label: "No Access", icons: <IconsProvider.NoAccessIcons /> },
  ]

  const handleDesignation = (obj) => {
    setSelectDesignation(obj);
    if (obj?.value === defaultDesignation?.value) {
      setSelectPermissions(updateUser?.permissionList);
      setSelectAllPermissions(defaultAllPermissions);
      return;
    }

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
                            value={updateUser?.first_name ?? ''}
                            onChange={handleChangeFields}
                            name="first_name"
                          />
                          {updateUser?.errors && <small className="text-danger">{updateUser?.errors?.first_name}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Last name <span className="text-danger">*</span></label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter last Name"
                            value={updateUser?.last_name ?? ''}
                            onChange={handleChangeFields}
                            name="last_name"
                          />
                          {updateUser?.errors && <small className="text-danger">{updateUser?.errors?.last_name}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Email <span className="text-danger">*</span></label>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={updateUser?.email ?? ''}
                            onChange={handleChangeFields}
                            name="email"
                          />
                          {updateUser?.errors && <small className="text-danger">{updateUser?.errors?.email}</small>}
                        </div>
                        <div className="form-group col-md-6 col-xl-6">
                          <label className="form-label">Role<span className="text-danger">*</span></label>
                          <SearchSelect
                            options={roleData || []}
                            placeholder="Select Role"
                            className="text-capitalize"
                            getOptionLabel={(opt) => opt.label}
                            getOptionValue={(opt) => opt.value}
                            formatOptionLabel={(option) => (
                              <div className="access-item">
                                <span>{option?.label}</span>
                              </div>
                            )}
                            isLoading={roleLoading}
                            value={selectDesignation}
                            onChange={(el) => handleDesignation(el)}
                            maxMenuHeight={80}
                            menuPlacement="auto"
                            menuPortalTarget={document.body}
                            isDisabled={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_assign_user" || role === 'sub_admin' && userRole?.roles[0]?.name === "sub_admin"}
                          />
                          {updateUser?.designation && <small className="text-danger">{updateUser?.errors?.designation}</small>}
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
                        const defaultPermissionList = ele?.accessData?.filter(el => el.name && !el.name?.startsWith("view_"))?.filter(el => el?.name !== 'white_label');
                        const isLimitedRole = ["manager", "executive"].includes(selectDesignation?.value);
                        const restrictedNames = ["api", "project_restore"];
                        const isclientRole = ["client", "staff", "contributor", "accounts", "sales"].includes(selectDesignation?.value);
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
                                      disabled={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_assign_user"}
                                    />
                                  </div>
                                }
                              </p>
                              <table className='table'>
                                <thead>
                                  <tr>
                                    <th>Permissions</th>
                                    <th className='text-center'>{ele?.accessName?.startsWith("access_") ? 'Edit' : ''} Access</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {isArrayValid(filteredData)?.map((item, i) => {
                                    return (
                                      // "sub_admin",
                                      <tr key={i} className={["admin", "sub_assign_user"].includes(userRole?.roles[0]?.name) ? "checkbox disabled" : "checkbox"}>
                                        <td className="form-switch custom-switch" >{item?.display_name}</td>
                                        <td className="form-switch custom-switch text-center">
                                          {ele?.accessName === 'crm' || ele?.accessName === 'seo' || item?.name === 'planner' ? (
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
                                              value={
                                                accessItem[item.name] ??
                                                accessData.find((el) =>
                                                  el.value === (selectPermissions?.includes(`view_${item.name}`) ? 'view' : 'no_access')
                                                ) ?? { value: 'no_access', label: 'No Access', icons: <IconsProvider.NoAccessIcons /> }
                                              }
                                              onChange={(selectedOption) => handleSelectChange(selectedOption, item, ele)}
                                              isDisabled={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_assign_user"}
                                            />
                                          ) :
                                            <input
                                              type="checkbox"
                                              role="switch"
                                              name={item?.name}
                                              id={`per_${i}${index}`}
                                              className="form-check-input"
                                              onChange={() => handleSelectChange({ value: 'default', label: 'Default', icons: <IconsProvider.EditIcons /> }, item, ele, filteredData)}
                                              checked={selectPermissions?.includes(item?.name)}
                                              disabled={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_assign_user"}
                                            />}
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
                        <button className='btn btn-primary btn-sm' onClick={handleProjectShow} disabled={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_assign_user" || role === "sub_admin" && userRole?.roles[0]?.name === "sub_admin" || teamProjectList?.length === 0}><i className="ri-add-line me-1 font-size-16"></i>Add projects</button>
                      </div>
                      {projectsItem?.length > 0 &&
                        <ProjectTable
                          projectsItem={projectsItem}
                          setProjectsItem={setProjectsItem}
                          setSelectedProjects={setSelectedProjects}
                          selectedProjects={selectedProjects}
                          userRole={userRole}
                        />
                      }
                      {["admin", "sub_assign_user"].includes(userRole?.roles?.[0]?.name) && (
                        <ProjectTableAdmin
                          data={teamProjectList}
                          projectsItem={projectsItem}
                          setProjectsItem={setProjectsItem}
                          setSelectedProjects={setSelectedProjects}
                          selectedProjects={selectedProjects}
                          userRole={userRole}
                        />
                      )}

                    </div>
                  </div>
                </Tab.Pane>
              }
              {currentStep === 4 &&
                <Tab.Pane eventKey="4">
                  <div className='tab-content-block'>
                    <div className='tab-title'>Mail Notifications</div>
                    <div className='tab-body'>
                      {/* <div className={`form-check form-switch custom-switch ${userRole?.roles[0]?.name === "admin" ? "disabled" : ""}`}> */}
                      <div className="form-check form-switch custom-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          role="switch"
                          id="notifications"
                          name='mail_notification'
                          checked={checkNotification ?? updateUser?.mail_notification == true ? 1 : 0}
                          onChange={(e) => setCheckNotification(e.target.checked)}
                        // disabled={userRole?.roles[0]?.name === "admin"}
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
                          // disabled={userRole?.roles[0]?.name === "admin"}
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
                          // disabled={userRole?.roles[0]?.name === "admin"}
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
                          // disabled={userRole?.roles[0]?.name === "admin"}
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
                          // disabled={userRole?.roles[0]?.name === "admin"}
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
                          // disabled={userRole?.roles[0]?.name === "admin"}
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
                <div className='card-footer'>
                  <div className='previous-btn'>
                    <button className='btn btn-secondary btn-sm min-100' onClick={handleCancel}>Cancel</button>
                    {currentStep !== 1 && <button onClick={handlePrevious} className='btn btn-secondary btn-sm min-100'>Previous</button>}
                  </div>
                  {currentStep < 4 && <button className='btn btn-primary btn-sm min-100' onClick={handleNext}>Next</button>}
                  {currentStep === 4 && <button className='btn btn-primary btn-sm min-100' type="button" onClick={handleUpdateUser} disabled={isProcessing}>
                    Submit {isProcessing && <Spinner size='sm' className="ms-2" />}
                  </button>}
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
      <Modal backdropClassName="backdrop-overly" className="add-team-modal" size={'lg'} show={projectShow} onHide={handleProjectClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add projects {selectedProjects?.length > 0 && `(${selectedProjects.length} selected)`}</h5>
            <button type="button" className="btn-close" onClick={handleProjectClose}></button>
          </div>
          <div className='modal-body'>
            <div className='searchbar-block'>
              <input
                type="search"
                className="form-control"
                placeholder='Search'
                value={searchValue?.trimStart()}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>
            <div className='projects-list'>
              <>
                <div className={`project-list-item selectall-project ${selectedProjects?.length === teamProjectList?.length && 'active'}`} onClick={() => handleSelectAll(teamProjectList)} >
                  <div className="project-item">
                    <i className="ri-stack-line me-2"></i>All Projects<div className="project-item-count">{teamProjectList?.length > 0 && teamProjectList?.length}</div>
                    <span className='icon-check'><i className="ri-check-line"></i></span>
                  </div>
                </div>
                {isArrayValid(teamProjectList?.filter(({ url, title }) => [url, title].some(val => val?.toLowerCase().includes(searchValue?.toLowerCase() || ''))) || [])?.map((item, i) => {
                  const isActive = selectedProjects?.find((el) => el?.id == item?.id);
                  return (
                    <>
                      <div
                        className={`project-list-item ${isActive ? 'active' : ''} ${selectedProjects?.length === teamProjectList?.length ? 'disabled' : ''}`}
                        key={i}
                        onClick={() => toggleSelectProject(item)}
                      >
                        <div className="project-item">
                          <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />
                          <p>{item?.title}<span className="project-subtext">{item?.url ? <>({item?.url})</> : ''}</span></p>
                          <span className='icon-check'><i className="ri-check-line"></i></span>
                        </div>
                      </div>
                    </>
                  );
                })}
              </>
            </div>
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

export default UpdateUserModalList;
