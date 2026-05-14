import TablePagination from '../../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../../components/table';
import { calculateSum, CommonSearchBar, formatMoney, getPagination, isArrayValid, UrlTooltip } from '../../../helper';
import { servicesColor } from '../defultdata';
import moment from 'moment';
import ProjectSettingModal from './project-setting';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import ToolTipCustom from '../../../components/tooltip';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { Dropdown } from 'react-bootstrap';
import { ColoumnsIcon } from '../../../components/icons/icons';

const RevenueModal = ({ data, handleClose, loading, projectKey, handleModalShow, selectedCard, handleNavigation }) => {
  const { userPermissions } = useSelector((state) => state?.user);
  const [projectRow, setProjectRow] = useState("");
  const [show, setShow] = useState(false);

  const titleData = {
    recurring: { title: "Monthly Recurring", bgColor: "#E8FFF2", color: "#009950", },
    onboard: { title: "New", bgColor: "#F4E8FF", color: "#8F29E7", },
    paused: { title: "Lost", bgColor: "#FFEEEE", color: "#E10404", },
  }
  const localStorageKey = titleData?.[projectKey]?.title?.toLowerCase()?.replaceAll(" ", "_");

  const storedArrayList = localStorage.getItem(`card_${localStorageKey}`);
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleProjectShow = (item) => {
    setShow(true);
    setProjectRow(item);
  };

  const handleProjectClose = () => {
    setShow(false);
  };

  const columns = [
    {
      id: 1,
      dataField: "index",
      text: "Sr. No.",
      hidden: parsedArrayList?.index === true ? true : false,
      headerStyle: { width: 30, minWidth: 30 },
      formatter: (_, item) => (
        <span>{item?.index}.</span>
      ),
    },
    {
      id: 2,
      dataField: "title",
      text: "Company Name",
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => (
        <><UrlTooltip value={item?.url} title={item?.title} onClick={() => handleNavigation(item)} /></>
      ),
    },
    {
      id: 3,
      dataField: "service",
      text: "Service",
      hidden: parsedArrayList?.service === true ? true : false || projectKey === "unassigned" ? true : false,
      headerStyle: { width: 280, minWidth: 280 },
      formatter: (_, item) => {
        return (
          <span className='gap-1 flex-wrap'>
            {item?.project_budgets?.length > 0 ? isArrayValid(item?.project_budgets)?.map((el, i) => {
              let colors = servicesColor?.find(ele => ele?.value === el?.service);
              if (!colors) {
                if (!data[el?.service]) {
                  const nextColor = servicesColor[Object.keys(data).length % servicesColor.length];
                  data[el?.service] = nextColor;
                }
                colors = data[el?.service];
              }
              return (
                <span className="service-badge text-uppercase" key={i} style={{ "--color": colors?.color, "--bg-color": colors?.bgColor }}>{el?.service?.replaceAll('_', ' ')}</span>
              );
            }) : '-'}
          </span>
        );
      },
    },
    {
      id: 4,
      dataField: "sales_person",
      text: "Sales Person",
      hidden: parsedArrayList?.sales_person === true ? true : false,
      formatter: (_, item) => item?.sales_person ? <span>{item?.sales_person}</span> : 'N/A',
    },
    {
      id: 5,
      dataField: "start_date",
      text: "Start Date",
      sort: true,
      hidden: parsedArrayList?.start_date === true ? true : false,
      formatter: (_, item) => item?.start_date ? moment(item?.start_date)?.format("DD MMM YY") : 'N/A',
    },
    {
      id: 6,
      dataField: "totalRevenue",
      text: "Revenue",
      sort: true,
      hidden: parsedArrayList?.totalRevenue === true ? true : false || projectKey === "unassigned" ? true : false,
      formatter: (_, item) => {
        return item?.totalRevenue ? <>₹{formatMoney(item?.totalRevenue)}</> : 'N/A'
      },
    },
    {
      id: 8,
      dataField: "id",
      text: "Action",
      hidden: parsedArrayList?.id === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className="d-flex project-btn">
            <button className="me-2 p-1 text-primary" style={{ border: 0 }} disabled={!userPermissions?.includes("add_project")} onClick={() => handleProjectShow(item)} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const allServices = data?.length > 0 ? data?.flatMap(el => el?.project_budgets) : [];
  const uniqueServices = [...new Set(allServices?.map(item => item?.service))];

  if (uniqueServices?.length > 0) {
    uniqueServices?.forEach(service => {
      columns.push({
        id: 7,
        dataField: service,
        hidden: parsedArrayList?.service === true ? true : false,
        text: service?.replace("_", " ")?.toUpperCase(),
        formatter: (_, row) => {
          const projectService = allServices?.find(item => item?.project_id === row?.id && item?.service === service);
          return projectService ? <>₹{formatMoney(projectService.revenue)}</> : "N/A";
        }
      });
    });
  }

  const tableId = 'revenue_table';
  const { pagination } = TablePagination(data, tableId, 10);
  return (
    <>
      <div className='modal-body agency-dashboard-overview'>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={data || []}
          columns={columns?.sort((a, b) => a.id - b.id)}
          search
          columnToggle
        >
          {
            props => (
              <>
                <div className='title-list-block flex-wrap'>
                  <h5 className='mb-0'>{titleData[projectKey]?.title} Revenue <span className='total-count-value' style={{ "--bgcolor": titleData[projectKey]?.bgColor, "--color": titleData[projectKey]?.color }}>₹ {data?.length > 0 ? formatMoney(calculateSum(data?.map(el => el?.totalRevenue ?? 0))) : 0}</span></h5>
                  <button className='d-flex p-1 text-primary' style={{ border: 0 }} onClick={() => handleModalShow(selectedCard, projectKey)}>
                    <ToolTipCustom values="Refresh Data" className="text-primary d-flex" icons={<i className="ri-refresh-line"></i>} />
                  </button>
                  <Dropdown className="status-dropdown text-end" autoClose="outside" >
                    <Dropdown.Toggle id="projects-analytics-dropdown" className='btn-sm btn-purple-outline'> Columns <ColoumnsIcon /></Dropdown.Toggle>
                    <Dropdown.Menu className="analytics-dropdown-menu">
                      <CustomToggleList
                        {...props.columnToggleProps}
                        tableId={localStorageKey}
                        initialHiddenColumns={[]}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                  <CommonSearchBar searchProps={props.searchProps} className="ms-auto" />
                  <button type="button" className="modal-btn-close" onClick={handleClose}><i className="ri-close-line"></i></button>
                </div>
                <div className="card-table-block">
                  <CustomTable
                    {...props.baseProps}
                    pagination={getPagination(data, pagination)}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </div>

      <ProjectSettingModal
        updateItem={projectRow}
        handleClose={handleProjectClose}
        setProjectUpdate={false}
        fetchProject={false}
        labelItem={false}
        show={show}
      />
    </>
  )
}

export default RevenueModal