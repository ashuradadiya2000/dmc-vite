import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { isArrayValid, LoadingMessage } from '../../../../../helper';
import AvatarImg from '../../../../../assets/images/default-avatar.png';
import { AssignExistsUser } from './data';

const AddUserModal = ({ show, handleClose }) => {
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const filteredUsers = AssignExistsUser?.filter((user) => {
    const lowerSearchText = searchText?.toLowerCase() || "";
    return (
      user?.name?.toLowerCase().includes(lowerSearchText) ||
      user?.email?.toLowerCase().includes(lowerSearchText)
    );
  }) || [];

  return (
    <Modal
      backdropClassName="backdrop-overly"
      className="agency-modal agancy-add-user-popup"
      show={show}
      onHide={handleClose}
      size={'md'}
      centered
    >
      <div className="modal-body pt-3">
        <div className="searchbar-block">
          <input
            type="search"
            placeholder="Search User"
            value={searchText}
            className="form-control"
            onChange={handleSearchChange}
          />
        </div>
        {loading ? (
          <LoadingMessage className="page-loading" />
        ) : (
          <div className='user-item-list'>
            {filteredUsers?.length > 0 ? (
              isArrayValid(filteredUsers)?.map((item, i) => (
                <div className="user-items" key={item?.id || i} >
                  <div className="user-img">
                    <img src={item?.profile_url || AvatarImg} alt={item?.first_name} />
                  </div>
                  <div className="user-content">
                    <strong>{item?.first_name} {item?.last_name}</strong>
                    <span>{item?.email}</span>
                  </div>
                  <button className='btn btn-add'><i className="ri-add-circle-fill"></i></button>
                </div>
              ))
            ) : (
              <p className="text-muted text-center mb-0">No users found.</p>
            )}
          </div>
        )}
        <div className="action-block mt-3">
          <button className='btn btn-secondary btn-sm' onClick={handleClose}>Cancel</button>
        </div>
      </div>
    </Modal>
  );
};

export default AddUserModal;
