import React, { useEffect, useState } from 'react'
import { ProjectAssignUser, ProjectSubUser } from '../../../services/common';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { errorToast, isArrayValid } from '../../../helper';
import { Modal, Spinner } from 'react-bootstrap';
import AssignUserProject from './AssignUserProject';
import { useParams } from 'react-router-dom';

const UserAssignProject = ({ userModalShow, setUserModalShow, setShowCompetitor, competitor_page }) => {
  const { id } = useParams();
  const { userInfo } = useSelector((state) => state);
  const [subUserList, setSubUserList] = useState([]);
  const [allTeamData, setAllTeamData] = useState([]);
  const [selectSubUser, setSelectSubUser] = useState("");
  const [userLoading, setUserLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(null);
  const { userPermissions } = useSelector((state) => state?.user);
  const table_name = localStorage.getItem('table_name');
  useEffect(() => {
    if (userInfo?.userInfo) {
      setUserId(userInfo?.userInfo?.id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.userInfo]);

  useEffect(() => {
    if (userPermissions?.includes('team_and_users') && userId) {
      getSubUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId])
  const getSubUser = async () => {
    try {
      if (userId) {
        setUserLoading(true);
        const { data, status } = await ProjectSubUser(userId, table_name ? atob(table_name) : '');
        if (status === 200) {
          const arrList = isArrayValid(data?.data)?.map(item => ({
            full_name: `${item?.first_name} ${item?.last_name}`,
            role: item?.roles[0]?.name === 'sub_assign_user' ? 'admin' : item?.roles[0]?.name,
            ...item
          })) || [];
          localStorage.setItem("sub_user_list", data?.data?.length);
          setSubUserList(arrList);          
          setAllTeamData(arrList);
        }
        setUserLoading(false);
      }
    } catch (error) {
      setUserLoading(false);
       
      errorToast(error);
    }
  };


  const handleUserClose = () => {
    setSelectSubUser([]);
    setUserModalShow(false);
  }

  const handleAssignUser = async () => {
    try {
      setLoading(true);
      const userArr = isArrayValid(selectSubUser)?.map(item => item?.id);
      const payload = {
        user_ids: userArr ?? []
      };
      const { data, status } = await ProjectAssignUser(atob(id), payload);
      if (status === 200) {
        toast.success(data?.message);
        setUserModalShow(false);
        if (competitor_page) {
          setShowCompetitor(false);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
      errorToast(error);
    }
  };
  return (
    <>
      <Modal backdropClassName="backdrop-overly" className="add-team-modal add-user-modal assign-modal" size={'lg'} show={userModalShow} onHide={handleUserClose} centered fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <div className='row'>
              <div className='col-md-12 col-xl-10 col-xxl-6 justify-content-center mx-auto'>
                <div className='modal-title'>
                  <h4 className='mb-0'>Add User {selectSubUser?.length > 0 && `(${selectSubUser?.length} selected)`}</h4>
                  <div className='close-icon' onClick={handleUserClose}>
                    <button type="button" className="btn-close"></button>
                    <span>ESC</span>
                  </div>
                </div>
                <div className='modal-card-body p-4'>
                  <AssignUserProject
                    subUserList={subUserList}
                    setSubUserList={`setSubUserList`}
                    allTeamData={allTeamData}
                    selectSubUser={selectSubUser}
                    setSelectSubUser={setSelectSubUser}
                    userLoading={userLoading}
                  />
                  <div className="card-footer pb-0">
                    <button className='btn btn-secondary btn-sm min-100 ms-auto' onClick={handleUserClose}>Cancel</button>
                    <button className='btn btn-primary btn-sm min-100 ms-2' onClick={handleAssignUser} disabled={selectSubUser?.length == 0 || loading}> Apply {loading && <Spinner size='sm' className="ms-2" />}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default UserAssignProject