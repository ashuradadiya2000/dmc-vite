import { useState } from 'react'
import { CommonSearchBar, formatMoney } from '../../../helper';
import CustomTable from '../../../components/table';
import SearchSelect from '../../../components/select';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { useSelector } from 'react-redux';

const TeamCard = ({ loading, teamDataList, setTeamDataList, allTeamData, servicesList, loadingServices }) => {
  const [selectService, setSelectService] = useState('');
  const { role } = useSelector((state) => state?.user);

  const handleServiceChange = (obj) => {
    setSelectService(obj);
    if (allTeamData?.length > 0) {
      const filtered = obj?.value === 'all' ? allTeamData : allTeamData?.filter((item) => item?.service?.toLowerCase?.() === obj?.value?.toLowerCase?.());
      setTeamDataList(filtered);
    }
  };

  const serviceOption = [
    { label: 'All Service', value: 'all' },
    ...servicesList
  ]

  const columns = [
    {
      dataField: 'name',
      text: 'Team Name',
      formatter: (_, item) => {
        return (
          <div className='team-user-block'>
            {/* <div className='img-block'>
              <img src={item?.profile_url ? item?.profile_url : AvatarImg} alt="" />
            </div> */}
            <div className='content-block text-capitalize white-space'>
              <h6>{item?.name ? item?.name : '-'}</h6>
            </div>
          </div>
        )
      },
    },
    {
      dataField: 'last_name',
      text: 'Team Name',
      hidden: true
    },
    {
      dataField: 'total_number_projects',
      text: 'Total Numbers of Projects',
      formatter: (_, item) => {
        return (
          <>{item?.total_number_projects ? item?.total_number_projects : '-'} Total Project</>
        )
      },
    },
    {
      dataField: 'service',
      text: 'Services',
      formatter: (_, item) => {
        return (
          <span className='text-uppercase'>{item?.service ? item?.service?.replaceAll('_', ' ') : '-'} </span>
        )
      },
    },
    {
      dataField: 'income',
      text: 'Income',
      hidden: role === 'team_leader' ? true : false,
      formatter: (_, item) => {
        return (
          <span>Income <span className='income-text ms-2'>₹ {item?.income ? formatMoney(item?.income) : '0'}</span></span>
        )
      },
    }
  ];

  return (
    <>
      <div className='card card-body pb-0 pt-3' style={{ '--bgcolor': '#FF8C3A' }}>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={teamDataList || []}
          columns={columns}
          columnToggle
          search
        >
          {
            props => (
              <>
                <div className='title-list-block flex-wrap'>
                  <div className='title-block mb-0'>Teams
                    {/* <div className="days-name ms-auto mb-0 d-md-none">{dateRange && dateRange?.label}</div> */}
                  </div>
                  <CommonSearchBar searchProps={props.searchProps} className="ms-auto" />
                  <div className='team-dropdown text-uppercase'>
                    <SearchSelect
                      options={serviceOption || []}
                      getOptionLabel={(opt) => opt.label}
                      getOptionValue={(opt) => opt.value}
                      onChange={(obj) => {
                        handleServiceChange(obj);
                      }}
                      value={selectService ?? ''}
                      placeholder="Select Services"
                      isLoading={loadingServices}
                    />
                  </div>
                </div>
                <div className="team-table">
                  <CustomTable
                    {...props.baseProps}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </div>
    </>
  )
}

export default TeamCard
