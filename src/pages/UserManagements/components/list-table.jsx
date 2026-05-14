import React, { useEffect, useState } from 'react';
import CustomTable from '../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { RoleList, deleteUser } from '../../../services/user-management';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { useSelector } from 'react-redux';
import TablePagination from '../../../components/table/table-pagination';
import AddUserModalList from './AddUser-Modal';
import UpdateUserModalList from './UpdateUser-Modal';
import DeleteModal from '../../../components/common-modal/delete-modal';
import SearchSelect from '../../../components/select';
import { CommonSearchBar, errorToast, getPagination, isArrayValid, TeamRoleData, textCapitalize } from '../../../helper';
import StatusColumn from './status-column';
import PasswordColumn from './password-column';
import { IconsProvider } from '../../../components/icons/icons';
import ToolTipCustom from '../../../components/tooltip';

const ListTable = ({ data, fetchUserList, show, setShow, loading, handleShow, allTeamData, setUserList, setSelectService, selectService }) => {
  const { role } = useSelector((state) => state?.user);
  const [updateShow, setUpdateShow] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [itemId, setItemId] = useState('');
  const [userRole, setUserRole] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [roleData, setRoleData] = useState([]);
  const [roleLoading, setRoleLoading] = useState([]);
  const handleUpdateClose = () => setUpdateShow(false);
  const handleCloseDelete = () => setShowDelete(false);
  // const [selectService, setSelectService] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const handleShowPassword = (id) => {
    setItemId(id);
    setShowPassword(true);
  };
  const handleClosePassword = () => {
    setShowPassword(false);
    setItemId('');
  }

  const handleServiceChange = (obj) => {
    setSelectService(obj);
    if (allTeamData?.length > 0) {
      const filteredList = obj?.value === 'all' ? allTeamData : allTeamData?.filter((item) => item?.role === obj?.value);
      setUserList(filteredList ?? []);
    }
  };

  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true);
  };
  const handleUpdateShow = (id, item) => {
    setItemId(id);
    setUserRole(item);
    setUpdateShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setItemId('');
  };

  const handleDeleteUser = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await deleteUser(itemId);
      if (status === 200) {
        setShowDelete(false);
        await fetchUserList(data?.data);
        toast.success(data?.message);
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);
    }
  };

  const fetchRoleList = async () => {
    try {
      setRoleLoading(true);
      const { data, status } = await RoleList();
      if (status === 200) {
        const sortedData = data?.data?.reverse();
        const dataList = isArrayValid(sortedData)?.map(option => ({
          value: option?.name?.toLowerCase(),
          label: textCapitalize(option?.name?.replaceAll('_', ' '))
        }));
        const order = ["sub_admin", "client", "manager", "executive", "accounts", "sales", "staff", "contributor"];
        const orderFormat = order?.map((value) =>
          dataList?.find((item) => item?.value === value)
        );
        setRoleData(orderFormat);
      }
      setRoleLoading(false);
    } catch (error) {
      setRoleLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    fetchRoleList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const columns = [
    {
      dataField: 'number_key',
      text: 'NO.',
      classes: "ps-3",
      headerClasses: "ps-3",
      headerStyle: { width: 30, minWidth: 30 },
      formatter: (_, item) => {
        return item?.number_key
      },
    },
    {
      dataField: 'first_name',
      text: 'User',
      formatter: (_, item) => {
        return <span className='text-capitalize'>{item?.first_name}</span>
      },
    },
    {
      dataField: 'email',
      text: 'Email ID',
    },
    {
      dataField: 'role',
      text: 'Account type',
      formatter: (_, item) => {
        return (
          <>{item?.role ? <span className='text-capitalize'>{item?.role === 'sub_assign_user' ? 'Admin' : item?.role?.replaceAll('_', ' ')}</span> : '-'}</>
        );
      },
    },
    {
      dataField: 'password',
      text: <>Password <ToolTipCustom values="Generate New Password" /></>,
      hidden: role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user' || role === 'team_leader' ? false : true,
      formatter: (_, item) => {
        return (
          <span className={`generate-pass-btn ${item?.role === "admin" || item?.role === "sub_assign_user" ? 'disabled' : ''}`}>
            <button className={`p-1 ${item?.role === "admin" || item?.role === "sub_assign_user" ? 'disabled' : ''}`} disabled={item?.role === "admin" || item?.role === "sub_assign_user"} style={{ border: 0 }} onClick={() => handleShowPassword(item?.id)}>
              <IconsProvider.PasswordGenerateIcon />
            </button>
          </span>
        );
      },
    },
    {
      dataField: 'is_active',
      text: 'Status',
      hidden: role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user' ? false : true,
      formatter: (_, item) => {
        return (
          <span className={userInfo?.is_active == 0 || userInfo?.is_active == 3 || item?.role === "admin" || role === "sub_admin" && item?.role === "sub_admin" || item?.role === "sub_assign_user" ? 'disabled' : ''}>
            {item?.is_active == 3 ?
              <span className={item?.is_active == 3 ? 'status-btn pending' : ''}>
                Pending
              </span> :
              <StatusColumn item={item} fetchUserList={fetchUserList} />
            }
          </span>
        );
      },
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <div className='text-nowrap project-btn'>
            {/* role === 'sub_admin' && item?.roles[0]?.name === 'sub_admin' || */}
            <button className="me-2 p-1 text-primary" disabled={role === 'sub_admin' && item?.roles[0]?.name === 'sub_admin' || userInfo?.is_active == 0 || userInfo?.is_active == 3} style={{ border: 0 }} onClick={() => handleUpdateShow(item?.id, item)}>
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className="text-danger p-1" disabled={item?.roles[0]?.name === 'admin' || role === 'sub_admin' && item?.roles[0]?.name === 'sub_admin' || userInfo?.is_active == 0 || userInfo?.is_active == 3} style={{ border: 0 }} onClick={() => handleShowDelete(item?.id)} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const tableId = 'user_management_table';
  const { pagination } = TablePagination(data, tableId, 50);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block team-management-block'>
                <h5 className="g-title">Users</h5>
                <CommonSearchBar searchProps={props.searchProps} placeholder="Search by name or email..." />
                <div className='action-btn'>
                  <div className='account-type-dropdown'>
                    <SearchSelect
                      options={TeamRoleData || ""}
                      getOptionLabel={(opt) => opt.label}
                      getOptionValue={(opt) => opt.label}
                      onChange={(obj) => {
                        handleServiceChange(obj);
                      }}
                      value={selectService ?? ''}
                      placeholder="Account type"
                    />
                  </div>
                  <button type="button" className="btn btn-primary btn-sm ms-auto" disabled={userInfo?.is_active == 0 || userInfo?.is_active == 3} onClick={handleShow}>
                    <i className="ri-add-line align-middle me-2"></i> Add Users
                  </button>
                </div>
              </div>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(data, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>

      <Modal className="add-user-modal" show={show} onHide={handleClose} centered fullscreen fade="false">
        <div className="modal-body">
          <div className='row'>
            <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
              <div className='modal-title'>
                <h4>Add Users</h4>
                <div className='close-icon' onClick={handleClose}>
                  <button type="button" className="btn-close"></button>
                  <span>ESC</span>
                </div>
              </div>
              <AddUserModalList setShow={setShow} fetchUserList={fetchUserList} roleLoading={roleLoading} roleData={roleData} />
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        className="add-user-modal"
        show={updateShow}
        onHide={handleUpdateClose}
        centered fullscreen={true} fade="false"
      >
        <>
          <div className="modal-body">
            <div className='row'>
              <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
                <div className='modal-title'>
                  <h4>Update Users</h4>
                  <div className='close-icon' onClick={handleUpdateClose}>
                    <button type="button" className="btn-close"></button>
                    <span>ESC</span>
                  </div>
                </div>
                <UpdateUserModalList
                  fetchUserList={fetchUserList}
                  setUpdateShow={setUpdateShow}
                  itemId={itemId}
                  roleLoading={roleLoading}
                  roleData={roleData}
                  userRole={userRole}
                />
              </div>
            </div>
          </div>
        </>
      </Modal>

      <Modal backdrop="static" keyboard={false} className="add-features-modal" size={'md'} show={showPassword} onHide={handleClosePassword} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Generate New Password</h5>
            <button type="button" className="btn-close" onClick={handleClosePassword}></button>
          </div>
          <PasswordColumn setShowPassword={setShowPassword} itemId={itemId} />
        </>
      </Modal>

      <DeleteModal
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='User'
        btnComponent={<button type="button" onClick={handleDeleteUser} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ListTable;
