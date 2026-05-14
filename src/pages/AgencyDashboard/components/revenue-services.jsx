import TablePagination from '../../../components/table/table-pagination';
import { formatMoney, getPagination, LoadingMessage } from '../../../helper';
import CustomTable from '../../../components/table';
import ToolTipCustom from '../../../components/tooltip';
import AgencyNewDateRangePicker from '../datepicker/agency-datepicker';
import { RevenueServicesIcons } from '../../../components/icons/icons';
import { servicesColor } from '../defultdata';

const RevenueServices = ({ data, handleOnClick, loading, dateList, dateRange, customDate, handleModalShow, setSelectedDate }) => {
  const tableId = 'revenue_services';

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
      dataField: 'totalServiceAmount',
      text: 'Total service Revenue',
      formatter: (_, item) => {
        return (
          <span className='label-block'>₹{item?.totalServiceAmount ? formatMoney(item?.totalServiceAmount) : '0'}</span>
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
    //   dataField: 'monthlyRecRevenue',
    //   text: <>MRR <ToolTipCustom values="Monthly Recurring Revenue" icons={<i className="ri-information-line"></i>} /></>,
    //   formatter: (_, item) => {
    //     return (
    //       <span style={{ "--color": "#00A355" }}>₹{item?.monthlyRecRevenue ? formatMoney(item?.monthlyRecRevenue) : '0'}</span>
    //     )
    //   },
    // },
    // {
    //   dataField: 'newRevenue',
    //   text: <>NR <ToolTipCustom values="New Revenue" icons={<i className="ri-information-line"></i>} /></>,
    //   formatter: (_, item) => {
    //     return (
    //       <span style={{ "--color": "#8F29E7" }}>₹{item?.newRevenue ? formatMoney(item?.newRevenue) : '0'}</span>
    //     )
    //   },
    // },
    // {
    //   dataField: 'lostRevenue',
    //   text: <>LR <ToolTipCustom values="Lost Revenue" icons={<i className="ri-information-line"></i>} /></>,
    //   formatter: (_, item) => {
    //     return (
    //       <span style={{ "--color": "#EF2222" }}>₹{item?.lostRevenue ? formatMoney(item?.lostRevenue) : '0'}</span>
    //     )
    //   },
    // }
  ];

  const { pagination } = TablePagination(data, tableId, 10);
  return (
    <div className='card card-body'>
      <div className='title-block'>
        <div className='icons'><RevenueServicesIcons /></div><span className='icons-title'>Revenue by services</span>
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

export default RevenueServices
