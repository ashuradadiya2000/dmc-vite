import TablePagination from '../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../components/table';
import { CommonSearchBar, getPagination } from '../../helper';
import AvatarImg from "../../assets/images/default-avatar.png";

const TeamModals = ({ data, loading, handleClose }) => {
  const columns = [
    {
      dataField: "fullName",
      text: "Team",
      formatter: (_, item) => (
        <div className='team-img-name'><img src={item?.profile_url ? item?.profile_url : AvatarImg} alt={item?.fullName} />{item?.fullName}</div>
      ),
    },
    {
      dataField: "email",
      text: "Email I’D",
      formatter: (_, item) => (
        <span>{item?.email}</span>
      ),
    },
    // {
    //   dataField: "totalprojects",
    //   text: "Total Projects",
    //   formatter: (_, item) => item?.totalprojects ? item?.totalprojects : '-',
    // },
    // {
    //   dataField: "recurring",
    //   text: <span style={{ "--color": "#00A355" }}>Recurring</span>,
    //   formatter: (_, item) => <span style={{ "--color": "#00A355" }}>{item?.recurring}</span>,
    // },
    // {
    //   dataField: "onboard",
    //   text: <span style={{ "--color": "#8F28E7" }}>Onboard</span>,
    //   formatter: (_, item) => <span style={{ "--color": "#8F28E7" }}>{item?.onboard}</span>,
    // },
    // {
    //   dataField: "paused",
    //   text: <span style={{ "--color": "#FED402" }}>Paused</span>,
    //   formatter: (_, item) => <span style={{ "--color": "#FED402" }}>{item?.paused}</span>,
    // },
    // {
    //   dataField: "active",
    //   text: 'Active',
    //   formatter: (_, item) => <span style={{ "--color": "#00A355" }}>{item?.active}</span>,
    // },
    // {
    //   dataField: "inactive",
    //   text: 'Inactive',
    //   formatter: (_, item) => <span style={{ "--color": "#F00404" }}>{item?.inactive}</span>,
    // },
  ];

  const tableId = 'manager_team_insight';
  const { pagination } = TablePagination(data, tableId, 10);
  return (
    <>
      <div className='modal-body agency-dashboard-overview'>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={data || []}
          columns={columns}
          search
          columnToggle
        >
          {
            props => (
              <>
                <div className='title-list-block flex-wrap'>
                  <h5 className='mb-0'>Team Member</h5>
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
    </>
  )
}

export default TeamModals