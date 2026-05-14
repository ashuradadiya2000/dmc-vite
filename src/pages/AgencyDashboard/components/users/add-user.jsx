import React, { useEffect, useState } from 'react';
import { Modal, Spinner } from 'react-bootstrap';
import { errorToast, isArrayValid, LoadingMessage, TeamRoleData } from '../../../../helper';
import { toast } from 'react-toastify';
import { UserAssignExistsUser, UserExistsUser } from '../../../../services/agency-dashboard';
import AvatarImg from '../../../../assets/images/default-avatar.png';
import SearchSelect from '../../../../components/select';

const AddUserModal = ({ show, onHide, updateItem, fetchUserList }) => {
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [existsUser, setExistsUser] = useState([]);
  const [allExistsUser, setAllExistsUser] = useState([]);
  const [selectService, setSelectService] = useState('');

  useEffect(() => {
    if (updateItem?.id === null || updateItem?.id === '' || updateItem?.id === undefined) return;
    if (show) {
      fetchExistsUser();
      setSelectService('');
    }
  }, [updateItem?.id, show]);

  const fetchExistsUser = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('projectId', updateItem?.id);
      const { data, status } = await UserExistsUser(formData);
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          full_name: `${item?.first_name} ${item?.last_name}`,
          role: item?.roles[0]?.name === 'sub_assign_user' ? 'admin' : item?.roles[0]?.name,
          ...item
        })) || [];
        setExistsUser(arrList);
        setAllExistsUser(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const filteredUsers = existsUser?.filter((user) => {
    const lowerSearchText = searchText?.toLowerCase() || "";
    return (
      user?.name?.toLowerCase().includes(lowerSearchText) ||
      user?.email?.toLowerCase().includes(lowerSearchText)
    );
  }) || [];

  const handleAssignExistsUser = async (item, index) => {
    try {
      setIsLoading(index);
      const formData = new FormData();
      formData.append('project_id', updateItem?.id);
      formData.append('user_id', item?.id);
      const { data, status } = await UserAssignExistsUser(formData);
      if (status === 200) {
        toast.success(data?.message);
        await fetchUserList();
        onHide();
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      errorToast(error);
    }
  }

  const handleServiceChange = (obj) => {
    setSelectService(obj);
    if (allExistsUser?.length > 0) {
      const filteredList = obj?.value === 'all' ? allExistsUser : allExistsUser?.filter((item) => item?.role === obj?.value);
      setExistsUser(filteredList ?? []);
      setSearchText("");
    }
  };

  return (
    <Modal
      backdropClassName="backdrop-overly"
      className="agency-modal agancy-add-user-popup"
      show={show}
      onHide={onHide}
      size={'md'}
      centered
    >
      <div className="modal-body pt-3">
        <div className="searchbar-block mb-2">
          <input
            type="search"
            placeholder="Search User"
            value={searchText}
            className="form-control"
            onChange={handleSearchChange}
          />
        </div>
        <div className='user-role-dropdown'>
          <SearchSelect
            options={TeamRoleData?.filter(role => !['client', 'admin'].includes(role?.value)) || []}
            getOptionLabel={(opt) => opt.label}
            getOptionValue={(opt) => opt.value}
            onChange={(obj) => {
              handleServiceChange(obj);
            }}
            value={selectService ?? ''}
            placeholder="Account type"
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
                    <img src={item?.profile_url || AvatarImg} alt={item?.full_name} />
                  </div>
                  <div className="user-content">
                    <strong>{item?.full_name}</strong>
                    <span>{item?.email}</span>
                  </div>
                  <button className='btn btn-add' onClick={() => handleAssignExistsUser(item, i)} disabled={isLoading === i}>
                    {isLoading === i ? <Spinner size='sm' /> : <i className="ri-add-circle-fill"></i>}
                  </button>
                </div>
              ))
            ) : (
              <p className="text-muted text-center mb-0">No users found.</p>
            )}
          </div>
        )}
        <div className="action-block mt-3">
          <button className='btn btn-secondary btn-sm' onClick={onHide}>Cancel</button>
        </div>
      </div>
    </Modal>
  );
};

export default AddUserModal;
