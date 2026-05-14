import TablePagination from '../../../components/table/table-pagination';
import { CommonSearchBar, errorToast, formatMoney, getPagination, getShortName, isArrayValid } from '../../../helper';
import CustomTable from '../../../components/table';
import ToolTipCustom from '../../../components/tooltip';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Dropdown } from 'react-bootstrap';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { ColoumnsIcon, TeamInsightIcons } from '../../../components/icons/icons';
import { useEffect, useState } from 'react';
import { GetAgTeamInsight } from '../../../services/agency-dashboard';
import moment from 'moment';
import { servicesColor } from '../defultdata';
import AgencyNewDateRangePicker from '../datepicker/agency-datepicker';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const TeamProjectInsight = ({ dateList, dateRange, customDate, handleModalShow, setSelectedDate }) => {
  const [teamInsightData, setTeamInsightData] = useState([]);
  const [loading, setLoading] = useState(false);
  const storedArrayList = localStorage.getItem("team_project_insight");
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const tableId = 'team_project_insight';
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const { userInfo } = useSelector((state) => state?.userInfo);

  useEffect(() => {
    if (dateList && userInfo?.is_active == 1) {
      AgTeamInsight();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, userInfo]);

  useEffect(() => {
    if (search.get('checkagoverview') === '1') {
      setTimeout(() => {
        AgTeamInsight();
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const AgTeamInsight = async (date) => {
    setTeamInsightData([]);
    try {
      setLoading(true);
      const startDate = moment(date?.start || dateList?.start).format("YYYY-MM-DD");
      const endDate = moment(date?.end || dateList?.end).format("YYYY-MM-DD");
      const { data, status } = await GetAgTeamInsight(startDate, endDate);
      if (status === 200) {
        const serviceColorMap = {}; // map for services

        const updatedData = isArrayValid(data?.data).map((item, index) => {
          let colors = servicesColor.find((ele) => ele.value === item.service);
          let totalProject = (item?.recurring ?? 0) + (item?.onboard ?? 0) - (item?.paused ?? 0);;

          if (!colors) {
            // Assign new color round-robin
            const assignedColor =
              servicesColor[Object.keys(serviceColorMap).length % servicesColor.length + 4];

            colors = { value: item.service, ...assignedColor };
            servicesColor.push(colors); // keep servicesColor updated
          }

          // Save mapping for reuse
          serviceColorMap[item.service] = colors;

          return {
            ...item,
            totalProject: totalProject,
            color: colors.color,
            bgColor: colors.bgColor, // add transparency if needed
          };
        });
        setTeamInsightData(updatedData || []);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const columns = [
    {
      dataField: "name",
      text: "Team",
      hidden: parsedArrayList?.name === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className="team-project-block" onClick={() => handleModalShow(tableId, item)}>
            <div className='team-shortname'> {getShortName(item?.name)}</div>
            <div>
              <div className='team-name'>{item?.name}</div>
              {/* <small className='team-email'>{item?.email}</small> */}
            </div>
          </div>
        );
      },
    },
    {
      dataField: "service",
      text: "Service",
      hidden: parsedArrayList?.service === true ? true : false,
      formatter: (_, item) => {
        return (
          <span className="service-badge text-uppercase" style={{ "--color": item?.color, "--bg-color": item?.bgColor }}>{item?.service?.replaceAll('_', ' ')}</span>
        );
      },
    },
    {
      dataField: "activeProjectTotal",
      text: "Active Project Total",
      hidden: parsedArrayList?.activeProjectTotal === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.activeProjectTotal ? item?.activeProjectTotal : 0}</span>
        );
      },
    },
    {
      dataField: "recurring",
      text: <span style={{ "--color": "#00A355" }}>Recurring</span>,
      hidden: parsedArrayList?.recurring === true ? true : false,
      formatter: (_, item) => <span style={{ "--color": "#00A355" }}>{item?.recurring}</span>,
    },
    {
      dataField: "onboard",
      text: <span style={{ "--color": "#8F28E7" }}>Onboard</span>,
      hidden: parsedArrayList?.onboard === true ? true : false,
      formatter: (_, item) => <span style={{ "--color": "#8F28E7" }}>{item?.onboard}</span>,
    },
    {
      dataField: "paused",
      text: <span style={{ "--color": "#E51818" }}>DeActive</span>,
      hidden: parsedArrayList?.paused === true ? true : false,
      formatter: (_, item) => <span style={{ "--color": "#E51818" }}>{item?.paused}</span>,
    },
    {
      dataField: "monthlyRecRevenue",
      text: (<> MRR{" "} <ToolTipCustom values="Monthly Recurring Revenue" icons={<i className="ri-information-line"></i>} /> </>),
      hidden: parsedArrayList?.monthlyRecRevenue === true ? true : false,
      formatter: (_, item) => <span style={{ "--color": "#00A355" }}>₹{formatMoney(item?.monthlyRecRevenue) ?? 0}</span>,
    },
    {
      dataField: "newRevenue",
      text: (<> NR{" "} <ToolTipCustom values="New Revenue" icons={<i className="ri-information-line"></i>} /> </>),
      hidden: parsedArrayList?.newRevenue === true ? true : false,
      formatter: (_, item) => <span style={{ "--color": "#8F29E7" }}>₹{formatMoney(item?.newRevenue) ?? 0}</span>,
    },
    {
      dataField: "lostRevenue",
      text: (<> LR{" "} <ToolTipCustom values="Lost Revenue" icons={<i className="ri-information-line"></i>} /> </>),
      hidden: parsedArrayList?.lostRevenue === true ? true : false,
      formatter: (_, item) => <span style={{ "--color": "#EF2222" }}>₹{formatMoney(item?.lostRevenue) ?? 0}</span>,
    },
    {
      dataField: "onTrack",
      text: <span style={{ "--color": "#3E71D7" }}>On Track Projects</span>,
      hidden: parsedArrayList?.onTrack === true ? true : false,
      formatter: (_, item) => <span style={{ "--color": "#3E71D7" }}>{item?.onTrack}</span>,
    },
    {
      dataField: "atRisk",
      text: <span style={{ "--color": "#F98717" }}>At Risk Projects</span>,
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => <span style={{ "--color": "#F98717" }}>{item?.atRisk}</span>,
    },
  ];

  const { pagination } = TablePagination(teamInsightData, tableId, 10);
  return (
    <div className='card card-body team-insight-card'>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={teamInsightData || []}
        columns={columns}
        search
        columnToggle
      >
        {
          props => (
            <>
              <div className='title-block'>
                <div className='icons'><TeamInsightIcons /></div><span className='icons-title'>Team Project Insight</span>
                <AgencyNewDateRangePicker
                  className="ms-auto"
                  value={dateList}
                  dateRange={dateRange}
                  customSelectDate={customDate}
                  callback={(start, end) => {
                    setSelectedDate(prev => ({
                      ...prev,
                      [tableId]: { start, end }
                    }));
                    AgTeamInsight({ start, end })
                  }}
                />
                <CommonSearchBar searchProps={props.searchProps} />
                <div className='download-column-block'>
                  <Dropdown className="status-dropdown" autoClose="outside">
                    <Dropdown.Toggle id="analytics-dropdown" className='btn-sm btn-purple-outline'> Columns <ColoumnsIcon /></Dropdown.Toggle>
                    <Dropdown.Menu className='analytics-dropdown-menu'>
                      <CustomToggleList
                        {...props.columnToggleProps}
                        tableId={tableId}
                        initialHiddenColumns={[]}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="card-table-block">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(teamInsightData, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
    </div>
  )
}

export default TeamProjectInsight
