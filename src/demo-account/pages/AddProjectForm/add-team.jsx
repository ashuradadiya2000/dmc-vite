import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap'
import { errorToast, isArrayValid } from '../../../helper'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import CountryCard from './country-card'
import { useNavigate } from 'react-router-dom'
import { subUserData } from './data'

const AddTeamModal = ({ setStep, countryList, setProjectPageShow }) => {
  const navigate = useNavigate()
  const [subUserList, setSubUserList] = useState([]);
  const [userLoading, setUserLoading] = useState(false);
  const [selectSubUser, setSelectSubUser] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const { userPermissions } = useSelector((state) => state?.user);
  const table_name = localStorage.getItem('table_name');
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const arrList = isArrayValid(subUserData)?.map(item => ({
      full_name: `${item?.first_name} ${item?.last_name}`,
      ...item
    })) || [];
    setSubUserList(arrList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSelectProject = (item) => {
    if (selectSubUser.includes(item)) {
      setSelectSubUser(selectSubUser?.filter((el) => el !== item));
    } else {
      setSelectSubUser([...selectSubUser, item]);
    }
  };
  const handleSelectAll = () => {
    if (selectSubUser?.length === subUserList?.length) {
      setSelectSubUser([]);
    } else {
      setSelectSubUser(subUserList);
    }
  };
  const handleAssignUser = async () => {
    try {
      setLoading(true);
      const userArr = isArrayValid(selectSubUser)?.map(item => item?.id);
      setStep('project_modal');
      setProjectPageShow(false);
      if (userPermissions.includes('keyword_ranking')) {
        navigate(`/demo/project/${table_name}/detail`)
        setTimeout(() => {
          navigate(window.location.pathname)
        }, 200);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
      errorToast(error);
    }
  };
  return (
    <>
      <CountryCard
        countryList={countryList}
      />
      <div className='add-card-block'>
        <div className="mb-3">
          <div className='searchbar-block mb-3'>
            <input
              type="search"
              className="form-control"
              placeholder='Search'
              value={searchValue?.trimStart()}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>
          <div className='projects-list'>
            {userLoading ? <div className="google-loading"><Spinner animation="border" size='sm' variant="secondary" /></div> : <>
              <div className={`project-list-item selectall-project ${selectSubUser?.length === subUserList?.length ? 'active' : ''}`} onClick={() => handleSelectAll(subUserList)}>
                <div className="project-item">
                  <i className="ri-stack-line me-2"></i>All Users<div className="project-item-count">{subUserList?.length > 0 && subUserList?.length}</div>
                  <span className='icon-check'><i className="ri-check-line"></i></span>
                </div>
              </div>
              {isArrayValid(subUserList?.filter((name) => name?.full_name?.match(new RegExp(searchValue, "i"))) || [])?.map((item, i) => {
                return (
                  <>
                    <div className={`project-list-item ${selectSubUser.includes(item) ? 'active' : ''} ${selectSubUser?.length === subUserList?.length ? 'disabled' : ''}`} key={i} onClick={() => toggleSelectProject(item)}>
                      <div className="project-item">
                        <p>{item?.full_name}</p>
                        <span className='icon-check'><i className="ri-check-line"></i></span>
                      </div>
                    </div>
                  </>
                );
              })}
            </>}
          </div>
        </div>
        <div className='add-card-btn'>
          <button className='btn btn-secondary min-100' type="submit" onClick={() => setStep('competitors_modal')}> Go Back </button>
          <button className='btn btn-primary btn-sm' onClick={handleAssignUser} disabled={selectSubUser?.length == 0 || loading}> Submit {loading && <Spinner size='sm' className="ms-2" />}</button>
        </div>
      </div>
    </>
  )
}

export default AddTeamModal
