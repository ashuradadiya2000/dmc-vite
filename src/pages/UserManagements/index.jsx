import { useEffect, useState } from 'react';
import ListTable from './components/list-table';
import { UserListDetail } from '../../services/user-management';
import { CheckSubscription, errorToast, isArrayValid } from '../../helper';
import SocilaMediaExpiredCard from '../../components/expired-card/social-media-card';
import TeamsManagement from '../Teams';
import { Nav, Tab } from 'react-bootstrap';
import { useSelector } from 'react-redux';

const UserManagement = () => {
  const { expired, varified } = CheckSubscription();
  const { role } = useSelector((state) => state?.user);
  const [userList, setUserList] = useState([]);
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const [loading, setLoading] = useState(false);
  const [allTeamData, setAllTeamData] = useState([]);
  const teams = localStorage.getItem('teams');
  const [selectService, setSelectService] = useState('');
  const [activeTab, setActiveTab] = useState('user');

  const fetchUserList = async () => {
    try {
      setLoading(true);
      const { data, status } = await UserListDetail();
      if (status === 200) {
        const sortedData = data?.data && data?.data?.sort((a, b) => {
          const aIsAdmin = a.roles.some(el => role === 'sub_admin' ? el.name === "sub_admin" : el.name === "admin" || el.name === "sub_assign_user");
          const bIsAdmin = b.roles.some(el => role === 'sub_admin' ? el.name === "sub_admin" : el.name === "admin" || el.name === "sub_assign_user");
          if (aIsAdmin === bIsAdmin) {
            return 0;
          }
          return aIsAdmin ? -1 : 1;
        });

        const arrList = isArrayValid(sortedData)?.map((item, index) => ({
          role: item?.roles[0]?.name === 'sub_assign_user' ? 'admin' : item?.roles[0]?.name,
          mainRole: item?.roles[0]?.name,
          number_key: index + 1,
          ...item
        }));
        setAllTeamData(arrList);
        if (selectService) {
          const filteredList = selectService?.value === 'all' ? arrList : arrList?.filter((item) => item?.role === selectService?.value);
          setUserList(filteredList ?? []);
        } else {
          setUserList(arrList);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  useEffect(() => {
    if (expired && varified) {
      fetchUserList();
    }
    if (teams === 'true') {
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {teams === 'false' ? <SocilaMediaExpiredCard /> :
        <>
          <div className="card mb-0">
            <div className="card-body p-4 team-management-tab-block">
              <Tab.Container defaultActiveKey='user' activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
                <div className='link-tab-block'>
                  <Nav variant="pills" className='plan-inner-block'>
                    <Nav.Item>
                      <Nav.Link eventKey="user">Users</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="teams">Teams</Nav.Link>
                    </Nav.Item>
                  </Nav>
                </div>
                <Tab.Content>
                  <Tab.Pane eventKey="user">
                    {activeTab === "user" &&
                      <div className="gtable">
                        <ListTable
                          data={userList}
                          allTeamData={allTeamData}
                          setUserList={setUserList}
                          fetchUserList={fetchUserList}
                          show={show}
                          setShow={setShow}
                          loading={loading}
                          handleShow={handleShow}
                          setSelectService={setSelectService}
                          selectService={selectService}
                        />
                      </div>
                    }
                  </Tab.Pane>
                  <Tab.Pane eventKey="teams">
                    {activeTab === "teams" && <TeamsManagement />}
                  </Tab.Pane>
                </Tab.Content>
              </Tab.Container>
            </div>
          </div>
        </>
      }
    </>
  );
};

export default UserManagement;
