import React, { useState } from 'react'
import { isArrayValid } from '../../../../helper';
import { Spinner } from 'react-bootstrap';

const AssignUserProject = ({ subUserList, selectSubUser, setSelectSubUser, userLoading }) => {
  const [searchValue, setSearchValue] = useState("");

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
  return (
    <>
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
    </>
  )
}

export default AssignUserProject
