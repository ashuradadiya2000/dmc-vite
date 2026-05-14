import { useState } from 'react'
import { isArrayValid, TeamRoleData } from '../../../helper';
import { Spinner } from 'react-bootstrap';
import SearchSelect from '../../../components/select';

const AssignUserProject = ({ subUserList, selectSubUser, setSelectSubUser, userLoading, teams_modal, allTeamData, setSubUserList }) => {
  const [searchValue, setSearchValue] = useState("");
  const [selectService, setSelectService] = useState('');

  const toggleSelectProject = (item) => {
    if (teams_modal) {
      const projectId = item?.id;
      const isSelected = selectSubUser.some(
        (ele) => ele?.id === projectId || ele?.user_id === projectId
      );
      if (isSelected) {
        const updatedSelection = selectSubUser.filter(
          (el) => el?.id !== projectId && el?.user_id !== projectId
        );
        setSelectSubUser(updatedSelection);
      } else {
        setSelectSubUser([...selectSubUser, item]);
      }
    } else {
      if (selectSubUser.includes(item)) {
        setSelectSubUser(selectSubUser?.filter((el) => el !== item));
      } else {
        setSelectSubUser([...selectSubUser, item]);
      }
    }
  };
  const handleSelectAll = () => {
    if (selectSubUser?.length === subUserList?.length) {
      setSelectSubUser([]);
    } else {
      setSelectSubUser(subUserList);
    }
  };

  const handleServiceChange = (obj) => {
    setSelectService(obj);
    if (allTeamData?.length > 0) {
      const filteredList = obj?.value === 'all' ? allTeamData : allTeamData?.filter((item) => item?.role === obj?.value);
      setSubUserList(filteredList ?? []);
      setSearchValue("");
    }
  };

  return (
    <>
      <div className='searchbar-role-block'>
        <div className='searchbar-block'>
          <input
            type="search"
            className="form-control"
            placeholder='Search'
            value={searchValue?.trimStart()}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
        <div className='user-role-dropdown'>
          <SearchSelect
            options={TeamRoleData?.filter(role => role?.value !== "client") || ""}
            getOptionLabel={(opt) => opt.label}
            getOptionValue={(opt) => opt.label}
            onChange={(obj) => {
              handleServiceChange(obj);
            }}
            value={selectService ?? ''}
            placeholder="Account type"
          />
        </div>
      </div>
      <div className='projects-list'>
        {userLoading ? <div className="google-loading"><Spinner animation="border" size='sm' variant="secondary" /></div> : <>
          <div className={`project-list-item selectall-project ${(subUserList?.length > 0 && selectSubUser?.length > 0) && selectSubUser?.length === subUserList?.length ? 'active' : ''}`} onClick={() => handleSelectAll(subUserList)}>
            <div className="project-item">
              <i className="ri-stack-line me-2"></i>All Users<div className="project-item-count">{subUserList?.length > 0 ? subUserList?.length : 0}</div>
              <span className='icon-check'><i className="ri-check-line"></i></span>
            </div>
          </div>
          {isArrayValid(subUserList?.filter((name) => name?.full_name?.match(new RegExp(searchValue, "i"))) || [])?.map((item, i) => {
            const isActive = teams_modal && selectSubUser?.find((el) => el?.user_id == item?.id);
            return (
              <>
                <div className={`project-list-item ${isActive ? 'active' : ''} ${selectSubUser.includes(item) ? 'active' : ''} ${selectSubUser?.length === subUserList?.length ? 'disabled' : ''}`} key={i} onClick={() => toggleSelectProject(item)}>
                  <div className="project-item">
                    <p>{item?.full_name} <strong style={{ fontWeight: 600 }}>({item?.role?.replaceAll('_', ' ')})</strong></p>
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
