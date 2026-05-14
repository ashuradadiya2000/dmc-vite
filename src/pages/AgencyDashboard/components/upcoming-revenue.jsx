import TablePagination from '../../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { calculateSum, CommonSearchBar, errorToast, formatMoney, getPagination, isArrayValid, LoadingMessage } from '../../../helper';
import CustomTable from '../../../components/table';
import ToolTipCustom from '../../../components/tooltip';
import { ProjectServicesIcons } from '../../../components/icons/icons';
import { GetAgUpComingRevenue } from '../../../services/agency-dashboard';
import { useEffect, useState } from 'react';
import AvatarImg from "../../../assets/images/default-avatar.png";
import SearchableModal from '../../Teams/components/project-user-modal';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const UpcomingRevenue = () => {
  const [loading, setLoading] = useState(false);
  const [dataList, setDataList] = useState([]);
  const [selectedItem, setSelectedItem] = useState([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [searchUserValue, setSearchUserValue] = useState("");
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const { userInfo } = useSelector((state) => state?.userInfo);

  useEffect(() => {
    if (userInfo?.is_active == 1) {
      AgUpComingRevenue();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.is_active]);

  useEffect(() => {
    if (search.get('checkagoverview') === '1') {
      setTimeout(() => {
        AgUpComingRevenue();
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const AgUpComingRevenue = async () => {
    setDataList([]);
    try {
      setLoading(true);
      const { data, status } = await GetAgUpComingRevenue();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map((item, index) => ({
          index: index + 1,
          totalRevenue: calculateSum(item?.project_budgets?.map(el => el?.revenue ?? 0)),
          ...item,
        }));
        setDataList(arrList || []);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const handleShowUser = (item) => {
    setSelectedItem(item?.project_teams);
    setShowUserModal(true);
  };

  const handleCloseUser = () => {
    setSelectedItem([]);
    setShowUserModal(false);
  }

  const columns = [
    {
      id: 1,
      dataField: 'title',
      text: 'Projects',
      formatter: (_, item) => {
        return (
          <span className='text-capitalize' style={{ cursor: "pointer" }} >{item?.title ? item?.title?.replaceAll('_', ' ') : '-'}</span>
        )
      },
    },
    {
      id: 2,
      dataField: "project_teams",
      text: "Team",
      formatter: (_, item) => {
        return <div className="assign-member-list">
          {item?.project_teams?.length > 0 ? <>
            {isArrayValid(item?.project_teams)?.slice(0, 5)?.map((el, i) => {
              return (
                <ToolTipCustom values={<div className="text-capitalize">{el?.name ?? ''}</div>} icons={<img key={i} src={el?.team_profile_url ?? AvatarImg} alt="" />} />
              );
            })}
            <span className="text-primary read-more-list custom-tooltip" onClick={() => handleShowUser(item)}>
              <i className="ri-information-line font-size-16"></i>
              <span className="hover-tooltip">Team List</span>
            </span>
          </> : '-'}
        </div>
      },
    },
    {
      id: 3,
      dataField: 'totalRevenue',
      text: "Upcoming Revenue",
      formatter: (_, item) => {
        return (
          <>{item?.totalRevenue ? <>₹{formatMoney(item?.totalRevenue)}</> : 'N/A'}</>
        )
      },
    }
  ];

  const allServices = dataList?.length > 0 ? dataList?.flatMap(el => el?.project_budgets) : [];
  const uniqueServices = [...new Set(allServices?.map(item => item?.service))];

  if (uniqueServices?.length > 0) {
    uniqueServices?.forEach(service => {
      columns.push({
        id: 6,
        dataField: service,
        text: service?.replace("_", " ")?.toUpperCase(),
        formatter: (_, row) => {
          const projectService = allServices?.find(item => item?.project_id === row?.id && item?.service === service);
          return projectService ? <>₹{formatMoney(projectService.revenue)}</> : "N/A";
        }
      });
    });
  }

  const tableId = 'upcoming_revenue';
  const { pagination } = TablePagination(dataList, tableId, 10);

  const totalRevenue = calculateSum(dataList?.map(el => el?.totalRevenue));

  return (
    <>
      <div className='card card-body'>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={dataList || []}
          columns={columns?.sort((a, b) => a.id - b.id)}
          search
        >
          {
            props => (
              <>
                <div className='title-block'>
                  <div className='icons'><ProjectServicesIcons /></div>
                  <span className='icons-title'>Upcoming Project Revenue</span>
                  <span className="total-count-value gap-2" style={{ "--bgcolor": "#E8FFF2", "--color": "#009950" }} >
                    Total Revenue :  <strong style={{ fontWeight: 600 }}> ₹{totalRevenue ? formatMoney(totalRevenue) : 0}</strong>
                  </span>
                  <span className="total-count-value gap-2" style={{ "--bgcolor": "#E8FFF2", "--color": "#009950" }} >
                    Total Project : <strong style={{ fontWeight: 600 }}>{dataList?.length ?? 0}</strong>
                  </span>
                  <CommonSearchBar searchProps={props.searchProps} className="ms-auto" />
                </div>
                {loading ? <LoadingMessage /> : <>
                  <div className="card-table-block sm-table-scroll">
                    <CustomTable
                      {...props.baseProps}
                      pagination={getPagination(dataList, pagination)}
                      loading={loading}
                    />
                  </div>
                </>}
              </>
            )
          }
        </ToolkitProvider>
      </div>
      <SearchableModal
        backdropClassName="backdrop-overly"
        className="total-user-modal"
        show={showUserModal}
        onHide={handleCloseUser}
        title="Project Team"
        searchValue={searchUserValue}
        setSearchValue={setSearchUserValue}
        selectedItem={selectedItem}
        allLabel="All Users"
        searchKeys={["name"]}
        renderItem={(item) => (
          <div className="project-item">
            <img src={item?.team_profile_url || AvatarImg} alt={item?.name} />
            <div className="name-email">
              <p>{item?.name}</p>
            </div>
          </div>
        )}
      />
    </>
  )
}

export default UpcomingRevenue
