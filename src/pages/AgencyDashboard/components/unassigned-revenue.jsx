import TablePagination from '../../../components/table/table-pagination';
import { getPagination, LoadingMessage } from '../../../helper';
import CustomTable from '../../../components/table';
import ToolTipCustom from '../../../components/tooltip';
import { UnassignedRevenueIcons } from '../../../components/icons/icons';

const UnassignedRevenue = ({ data, loading, handleModalShow }) => {
  const columns = [
    {
      dataField: 'title',
      text: 'Projects',
      formatter: (_, item) => {
        return (
          <span className='text-capitalize' style={{ cursor: "pointer" }} onClick={() => handleModalShow('unassigned_overview', "unassigned")}>{item?.title ? item?.title?.replaceAll('_', ' ') : '-'}</span>
        )
      },
    },
    {
      dataField: 'totalrevenue',
      text: <>Unassigned Revenue <ToolTipCustom values="Unassigned Revenue" icons={<i className="ri-information-line"></i>} /></>,
      formatter: (_, item) => {
        return (
          <span style={{ "--color": "#00A355" }}>₹0</span>
        )
      },
    }
  ];

  const tableId = 'unassigned_revenue';
  const { pagination } = TablePagination(data, tableId, 10);
  return (
    <>
      <div className='card card-body'>
        <div className='title-block'>
          <div className='icons'><UnassignedRevenueIcons /></div><span className='icons-title'>Unassigned Revenue</span>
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
    </>
  )
}

export default UnassignedRevenue
