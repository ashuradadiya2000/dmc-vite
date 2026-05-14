import { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap'
import { errorToast, isArrayValid, navigateApiCall, TeamRoleData } from '../../helper'
import { useSelector } from 'react-redux'
import { ProjectAssignUser, ProjectSubUser } from '../../services/common'
import { toast } from 'react-toastify'
import CountryCard from './country-card'
import { useNavigate } from 'react-router-dom'
import SearchSelect from '../../components/select'

const AddTeamModal = ({ setStep, countryList, setProjectPageShow, setCountriesList }) => {
  const navigate = useNavigate()
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [subUserList, setSubUserList] = useState([]);
  const [allTeamData, setAllTeamData] = useState([]);
  const [userLoading, setUserLoading] = useState(false);
  const [selectSubUser, setSelectSubUser] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const { userPermissions } = useSelector((state) => state?.user);
  const table_name = localStorage.getItem('table_name');
  const [loading, setLoading] = useState(false);
  const connect_setup_project = localStorage.getItem('connect_setup_project');
  const [selectService, setSelectService] = useState('');

  useEffect(() => {
    if (userPermissions?.includes('team_and_users') && userInfo) {
      getSubUser(userInfo?.id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const getSubUser = async (userId) => {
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

  const project_key = localStorage.getItem('project_key');

  const handleAssignUser = async () => {
    try {
      if (selectSubUser?.length > 0) {
        setLoading(true);
        const userArr = isArrayValid(selectSubUser)?.map(item => item?.id);
        const payload = {
          user_ids: userArr ?? []
        };
        const { data, status } = await ProjectAssignUser(atob(table_name), payload);
        if (status === 200) {
          setStep('project_modal');
          toast.success(data?.message);
          setProjectPageShow(false);
          if (project_key === 'project_setting_key') {
            setCountriesList(true);
            navigateApiCall(navigate);
          } else if (connect_setup_project === 'true') {
            navigate(`/project/${table_name}/detail?checkproject=1`)
            setTimeout(() => {
              navigateApiCall(navigate);
              localStorage.removeItem('connect_setup_project')
            }, 200);
          } else {
            navigate(`/project/${table_name}/connections?checkproject=1`)
            setTimeout(() => {
              navigateApiCall(navigate);
            }, 200);
          }
        }
      } else {
        setProjectPageShow(false);
        if (project_key === 'project_setting_key') {
          setCountriesList(true);
          navigate(window.location.pathname + '?checkproject=1')
          setTimeout(() => {
            navigateApiCall(navigate);
          }, 200);
        } if (connect_setup_project === 'true') {
          navigate(`/project/${table_name}/detail?checkproject=1`)
          setTimeout(() => {
            navigateApiCall(navigate);
            localStorage.removeItem('connect_setup_project')
          }, 200);
        } else {
          navigate(`/project/${table_name}/connections?checkproject=1`)
          setTimeout(() => {
            navigateApiCall(navigate);
          }, 200);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);       
      errorToast(error);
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
      <CountryCard
        countryList={countryList}
      />
      <div className='add-card-block'>
        <div className="mb-3">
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
                return (
                  <>
                    <div className={`project-list-item ${selectSubUser.includes(item) ? 'active' : ''} ${selectSubUser?.length === subUserList?.length ? 'disabled' : ''}`} key={i} onClick={() => toggleSelectProject(item)}>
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
        </div>
        <div className='add-card-btn'>
          <button className='btn btn-secondary min-100' type="submit" onClick={() => setStep('competitors_modal')}> Go Back </button>
          <button className='btn btn-primary btn-sm' onClick={handleAssignUser} disabled={loading}> Submit {loading && <Spinner size='sm' className="ms-2" />}</button>
        </div>
      </div>
    </>
  )
}

export default AddTeamModal
