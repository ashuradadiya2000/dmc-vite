import React, { useEffect, useState } from 'react'
import { formatCash, } from '../../../../helper';
import CustomTable from '../../../../components/table';
import SearchSelect from '../../../../components/select';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';

const TeamCard = () => {
  const { SearchBar } = Search;
  const [tempData, setTeamData] = useState([]);
  const [selectTeam, setSelectTeam] = useState('');
  const [searchValue, setSearchValue] = useState("");

  const teamProjectData = [{
    name: 'Peter Davis',
    role: 'SEO Project Manager',
    projectCount: 15,
    incomeCount: 15000
  },
  {
    name: 'Peter Davis',
    role: 'SEO Project Manager',
    projectCount: 20,
    incomeCount: 20000
  },
  {
    name: 'Peter Davis',
    role: 'Design Head',
    projectCount: 18,
    incomeCount: 25000
  }]

  useEffect(() => {
    setTeamData(teamProjectData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const columns = [
    {
      dataField: 'name',
      text: 'Team Name',
      formatter: (_, item) => {
        return (
          <div className='team-user-block'>
            <div className='img-block'>
              <img src='https://dev.dmcockpit.com/backend/uploads/user/20241026070752.png' alt="" />
            </div>
            <div className='content-block'>
              <h6>{item?.name ? item?.name : '-'}</h6>
              <span>{item?.role ? item?.role : '-'}</span>
            </div>
          </div>
        )
      },
    },
    {
      dataField: 'projectCount',
      text: 'Total Numbers of Projects',
      formatter: (_, item) => {
        return (
          <>{item?.projectCount ? item?.projectCount : '-'} Total Project</>
        )
      },
    },
    {
      dataField: 'incomeCount',
      text: 'Income',
      formatter: (_, item) => {
        return (
          <>Income <span className='income-text'>₹ {item?.incomeCount ? formatCash(item?.incomeCount) : '-'}</span></>
        )
      },
    }
  ];

  const LimitData = [
    { value: 'All Team Members', label: "All Team Members" },
  ]
  return (
    <>
      <div className='card card-body pb-2 pt-3' style={{ '--bgcolor': '#FF8C3A' }}>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={tempData || []}
          columns={columns}
          columnToggle
          search
        >
          {
            props => (
              <>
                <div className='title-list-block flex-wrap'>
                  <div className='title-block mb-0'>Team Member</div>
                  <div className='searchbar-block ms-auto'>
                    <SearchBar
                      {...props.searchProps}
                    />
                  </div>
                  <div className='team-dropdown'>
                    <SearchSelect
                      options={LimitData || ""}
                      getOptionLabel={(opt) => opt.label}
                      getOptionValue={(opt) => opt.label}
                      onChange={(obj) => {
                        setSelectTeam(obj);
                      }}
                      value={selectTeam ?? ''}
                      placeholder="Select Team"
                    />
                  </div>
                  <div className="days-name mb-0">Last 30 Days</div>
                </div>
                <div className="team-table">
                  <CustomTable
                    {...props.baseProps}
                  // loading={loading}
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
