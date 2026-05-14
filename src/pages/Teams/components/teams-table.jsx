import CustomTable from "../../../components/table";
import TablePagination from "../../../components/table/table-pagination";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { CommonSearchBar, getPagination } from "../../../helper";

const TeamsManagementTable = ({ teamsItem, setTeamsItem, setSelectedTeams }) => {
  const toggleSelectTeams = (item) => {
    setTeamsItem(teamsItem => teamsItem?.filter((el) => el?.id != item?.id));
    setSelectedTeams(selectedTeams => selectedTeams?.filter((el) => el?.id !== item?.id));
  };

  const columns = [
    {
      dataField: "first_name",
      text: "User Name",
      formatter: (_, item) => {
        return (
          <p>{item?.first_name} {item?.last_name}</p>
        );
      },
    },
    {
      dataField: "last_name",
      hidden: true,
    },
    {
      dataField: "email",
      text: "Email",
      formatter: (_, item) => {
        return (
          <>
            {item?.email ? item?.email : '-'}
          </>
        );
      },
    },
    {
      text: "Action",
      formatter: (_, item) => {
        return (
          <>
            <OverlayTrigger overlay={<Tooltip className="url-tooltip">Delete access</Tooltip>} >
              <button className='icon-delete text-danger' onClick={() => toggleSelectTeams(item)}><i className="ri-delete-bin-line"></i></button>
            </OverlayTrigger>
          </>
        );
      },
    }
  ];

  const tableId = 'user-projects';
  const { pagination } = TablePagination(teamsItem, tableId, 10);

  return (
    <>
      {teamsItem?.length > 0 && <ToolkitProvider
        bootstrap4
        keyField="id"
        data={teamsItem || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <CommonSearchBar searchProps={props.searchProps}/>
              <div className="gtable project-table-list mt-3">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(teamsItem, pagination)}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>}
    </>
  );
};

export default TeamsManagementTable;
