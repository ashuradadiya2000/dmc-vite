import TablePagination from '../../../components/table/table-pagination';
import { formatMoney, getPagination, LoadingMessage } from '../../../helper';
import CustomTable from '../../../components/table';
import AgencyNewDateRangePicker from '../datepicker/agency-datepicker';
import { ProjectServicesIcons } from '../../../components/icons/icons';
import { servicesColor } from '../defultdata';

const ProjectServices = ({ data, handleOnClick, loading, dateList, dateRange, customDate, handleModalShow, setSelectedDate }) => {
  const tableId = 'project_services';

  const columns = [
    {
      dataField: 'service',
      text: 'Services',
      formatter: (_, item, index) => {
        let selected = servicesColor?.find(ele => ele?.value === item?.service);
        if (!selected) {
          selected = servicesColor[index % servicesColor.length];
        }
        return (
          <span className='services-item-name' onClick={() => handleModalShow(tableId, item?.service)}>
            <div className='services-icons'>{selected?.icons}</div>
            {item?.service ? item?.service?.replaceAll("_", " ") : '-'}
          </span>
        )
      },
    },
    {
      dataField: 'totalProject',
      text: 'Total Projects',
      formatter: (_, item) => {
        return (
          <>{item?.totalProject ? <span className='label-block'>{formatMoney(item?.totalProject)}</span> : '0'}</>
        )
      },
    },
    // {
    //   dataField: 'recurring',
    //   text: "Recurring",
    //   formatter: (_, item) => {
    //     return (
    //       <span style={{ "--color": "#00A355" }}>{item?.recurring ? formatMoney(item?.recurring) : '0'}</span>
    //     )
    //   },
    // },
    // {
    //   dataField: 'onboard',
    //   text: "Onboard",
    //   formatter: (_, item) => {
    //     return (
    //       <span style={{ "--color": "#8F29E7" }}>{item?.onboard ? formatMoney(item?.onboard) : '0'}</span>
    //     )
    //   },
    // },
    // {
    //   dataField: 'paused',
    //   text: "Pause",
    //   formatter: (_, item) => {
    //     return (
    //       <span style={{ "--color": "#EF2222" }}>{item?.paused ? formatMoney(item?.paused) : '0'}</span>
    //     )
    //   },
    // }
  ];

  const { pagination } = TablePagination(data, tableId, 10);
  return (
    <div className='card card-body'>
      <div className='title-block'>
        <div className='icons'><ProjectServicesIcons /></div><span className='icons-title'>Project by services</span>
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
            handleOnClick({ start, end }, tableId)
          }}
        />
      </div>
      {loading ? <LoadingMessage /> : <>
        <div className="card-table-block sm-table-scroll">
          <CustomTable
            bootstrap4
            keyField="id"
            data={data || []}
            columns={columns}
            pagination={getPagination(data, pagination)}
            loading={loading}
          />
        </div>
      </>}
    </div>
  )
}

export default ProjectServices
