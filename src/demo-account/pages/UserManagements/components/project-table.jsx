import React from "react";
import CustomTable from "../../../../components/table";
import TablePagination from "../../../../components/table/table-pagination";
import { Link } from "react-router-dom";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import ToolkitProvider, { Search } from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { getFaviconUrl } from "../../../../helper";

const ProjectTable = ({ projectsItem, setProjectsItem, setSelectedProjects, userRole }) => {
  const { SearchBar } = Search;

  const toggleSelectProject = (item) => {
    if (userRole?.roles[0]?.['name'] !== "admin"|| userRole?.roles[0]?.['name'] !== "sub_admin" || userRole?.roles[0]?.['name'] !== "sub_assign_user") {
      setProjectsItem(projectsItem => projectsItem?.filter((el) => el?.id != item?.id));
      setSelectedProjects(selectedProjects => selectedProjects?.filter((el) => el?.id !== item?.id));
    }
  };

  const columns = [
    {
      dataField: "title",
      text: "PROJECT NAME",
      formatter: (_, item) => {
        return (
          <div className="project-item">
            <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />
            <p>{item?.title}</p>
          </div>
        );
      },
    },
    {
      dataField: "url",
      text: "PROJECT URL",
      formatter: (_, item) => {
        return (
          <>
            <Link to={item?.url} target="_blank"> {item?.url} </Link>
          </>
        );
      },
    },
    {
      dataField: "url",
      formatter: (_, item) => {
        return (
          <>
            <OverlayTrigger overlay={<Tooltip className="url-tooltip">Delete access</Tooltip>} >
              <button className={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_admin" || userRole?.roles[0]?.name === "sub_assign_user" ? 'icon-delete text-danger disabled' : 'icon-delete text-danger'} disabled={userRole?.roles[0]?.name === "admin" || userRole?.roles[0]?.name === "sub_admin" || userRole?.roles[0]?.name === "sub_assign_user"} onClick={() => toggleSelectProject(item)}><i className="ri-delete-bin-line"></i></button>
            </OverlayTrigger>
          </>
        );
      },
    }
  ];

  const tableId = 'user-projects';
  const { pagination } = TablePagination(projectsItem, tableId, 10);

  return (
    <>
      {projectsItem?.length > 0 && <ToolkitProvider
        bootstrap4
        keyField="id"
        data={projectsItem || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='searchbar-block'>
                <SearchBar {...props.searchProps} />
              </div>
              <div className="gtable project-table-list mt-3">
                <CustomTable
                  {...props.baseProps}
                  pagination={pagination}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>}
    </>
  );
};

export default ProjectTable;
