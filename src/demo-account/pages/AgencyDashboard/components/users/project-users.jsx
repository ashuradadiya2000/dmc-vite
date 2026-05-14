import React, { useEffect, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import CustomTable from '../../../../../components/table'; // Your custom table component
import AddUserModal from './add-user';
import InviteUsersModal from './invite-users';
import AvatarImg from '../../../../../assets/images/default-avatar.png';
import DeleteModal from '../../../../../components/common-modal/delete-modal';
import TablePagination from '../../../../../components/table/table-pagination';
import { ProjectUserList } from './data';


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
      setUsers(ProjectUserList);
   }, []);

   const serviceColor = {
      'paid_media': 'bg-light-success',
      'social': 'bg-light-blue',
      'seo': 'bg-light-danger',
      // 'Analytics & Traffic': 'bg-light-orange'
   };
   const columns = [
      {
         dataField: 'name',
         text: 'Users',
         formatter: (_, item) => (
            <div className="user-items">
               <div className='user-img'>
                  <img src={item?.profile_picture || AvatarImg} alt='' />
               </div>
               <div className='user-content'>
                  <strong>{item?.first_name} {item?.last_name}</strong>
                  <span>{item?.email}</span>
               </div>
            </div>
         ),
      },
      {
         dataField: 'services',
         text: 'Services',
         formatter: (_, item) => {
            const bgClassName = serviceColor[item?.services] || {};
            return <>
               <span className={`services-badge text-capitalize ${bgClassName}`}>
                  {item?.services ? item?.services?.replaceAll('_', ' ') : "-"}
               </span>
            </>
         },
      },
      {
         dataField: 'userType',
         text: 'User Type',
         formatter: (_, item) => {
            const userRoles = item?.roles?.length > 0 ? item?.roles[0]?.name : ''
            return <h6 className="'primary-text mb-0 text-capitalize">{userRoles ? userRoles?.replaceAll("_", " ") : '-'}</h6>
         },
      },
      {
         dataField: 'department',
         text: 'Department',
         formatter: (_, item) => {
            return <h6 className="'primary-text mb-0">{item?.department ? item?.department : '-'}</h6>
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

   const tableId = 'users-list';
   const { pagination } = TablePagination(users, tableId, 10);
   return (
      <>
         <div className="project-user-wrap">
            <div className="card shadow-sm">
               <div className="card-body table-responsive">
                  <CustomTable
                     bootstrap4
                     keyField="id"
                     data={users || []}
                     columns={columns}
                     pagination={pagination}
                     loading={loading}
                  />
               </div>
            </div>
            <div className="project-btn-wrap">
               <button className="btn btn-add-user" onClick={() => setShowPopup(true)}>
                  <img src={require('../../../../../assets/images/agency-icons/add-user.png')} alt="invite-user" />
                  <span>Add User</span>
               </button>
               <button className="btn btn-invite" onClick={() => setModalShow(true)}>
                  <img src={require('../../../../../assets/images/agency-icons/invite-user.png')} alt="invite-user" />
                  <span>Invite User</span>
               </button>
            </div>
         </div>
         <InviteUsersModal
            show={modalShow}
            onHide={handleUsersClose}
            updateItem={updateItem}
         />
         <AddUserModal
            show={showPopup}
            updateItem={updateItem}
            onHide={handleAddUserClose}
         />
         <DeleteModal
            backdropClassName="backdrop-overly"
            size={'md'}
            show={showDelete}
            onHide={handleCloseDelete}
            contentText='User'
            btnComponent={<button type="button" disabled={loadingDelete} className="btn btn-danger btn-sm">
               Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
            </button>}
         />
      </>
   );
};

export default ProjectUsers;
