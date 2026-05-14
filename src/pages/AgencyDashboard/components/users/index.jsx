import React, { useEffect, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import CustomTable from '../../../../components/table'; // Your custom table component
import AddUserModal from './add-user';
import InviteUsersModal from './invite-users';
import { ProjectAssignUserDelete, ProjectUserList } from '../../../../services/agency-dashboard';
import { toast } from 'react-toastify';
import AvatarImg from '../../../../assets/images/default-avatar.png';
import DeleteModal from '../../../../components/common-modal/delete-modal';
import TablePagination from '../../../../components/table/table-pagination';
import { errorToast, getPagination } from '../../../../helper';

const ProjectUsers = ({ updateItem }) => {
  const [users, setUsers] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [modalShow, setModalShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [userListItems, setUserListItems] = useState('');

  const handleShowDelete = (item) => {
    setUserListItems(item);
    setShowDelete(true);
  };
  const handleCloseDelete = () => {
    setShowDelete(false);
    setUserListItems('');
  }
  const handleAddUserClose = () => {
    setShowPopup(false);
  }
  const handleUsersClose = () => {
    setModalShow(false);
  }
  useEffect(() => {
    if (updateItem?.id === null || updateItem?.id === '' || updateItem?.id === undefined) return;
    fetchUserList();
  }, [updateItem?.id]);

  const fetchUserList = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('project_id', updateItem?.id);
      const { data, status } = await ProjectUserList(formData);
      if (status === 200) {
        setUsers(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  const handleDeleteuser = async () => {
    try {
      setLoadingDelete(true);
      const formData = new FormData();
      formData.append('projectId', updateItem?.id);
      formData.append('userId', userListItems?.id);
      const { data, status } = await ProjectAssignUserDelete(formData);
      if (status === 200) {
        setUsers(prev => prev?.filter(item => item?.id !== userListItems?.id));
        setShowDelete(false);
        setUserListItems('');
        toast.success(data?.message);
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);

    }
  };

  const columns = [
    {
      dataField: 'name',
      text: 'Users',
      formatter: (_, item) => (
        <div className="user-items">
          <div className='user-img'>
            <img src={item?.profile_url || AvatarImg} alt='' />
          </div>
          <div className='user-content'>
            <strong>{item?.first_name} {item?.last_name}</strong>
            <span>{item?.email}</span>
          </div>
        </div>
      ),
    },
    {
      dataField: 'userType',
      text: 'User Type',
      formatter: (_, item) => {
        const userRoles = item?.roles?.length > 0 ? item?.roles[0]?.name : ''
        return <h6 className="'primary-text mb-0 text-capitalize text-nowrap">{userRoles ? userRoles?.replaceAll("_", " ") : '-'}</h6>
      },
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return <>
          <div className="d-flex project-btn">
            <button className='text-danger p-1' style={{ border: 0 }} onClick={() => handleShowDelete(item)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        </>
      },
    },
  ];

  const tableId = 'users_list';
  const { pagination } = TablePagination(users, tableId, 10);
  return (
    <>
      <div className='tab-content-block'>
        <div className='tab-title project-user-wrap'>
          <span>Users</span>
          <div className='project-btn-wrap'>
            <button className="btn btn-add-user" onClick={() => setShowPopup(true)}>
              <img src={require('../../../../assets/images/agency-icons/add-user.png')} alt="invite-user" />
              <span>Add User</span>
            </button>
            <button className="btn btn-invite" onClick={() => setModalShow(true)}>
              <img src={require('../../../../assets/images/agency-icons/invite-user.png')} alt="invite-user" />
              <span>Invite User</span>
            </button>
          </div>
        </div>
        <div className='tab-body'>
          <div className="project-user-wrap">
            <CustomTable
              bootstrap4
              keyField="id"
              data={users || []}
              columns={columns}
              pagination={getPagination(users, pagination)}
              loading={loading}
            />
            {/* <div className="project-btn-wrap user-modal-footer">
              <button className="btn btn-add-user" onClick={() => setShowPopup(true)}>
                <img src={require('../../../../assets/images/agency-icons/add-user.png')} alt="invite-user" />
                <span>Add User</span>
              </button>
              <button className="btn btn-invite" onClick={() => setModalShow(true)}>
                <img src={require('../../../../assets/images/agency-icons/invite-user.png')} alt="invite-user" />
                <span>Invite User</span>
              </button>
            </div> */}
          </div>
        </div>
      </div>
      <InviteUsersModal
        show={modalShow}
        onHide={handleUsersClose}
        updateItem={updateItem}
        fetchUserList={fetchUserList}
      />
      <AddUserModal
        show={showPopup}
        updateItem={updateItem}
        onHide={handleAddUserClose}
        fetchUserList={fetchUserList}
      />
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='User'
        btnComponent={<button type="button" onClick={handleDeleteuser} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ProjectUsers;
