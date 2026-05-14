import React from "react";
import CustomTable from "../../../components/table";
import TablePagination from "../../../components/table/table-pagination";
import { Link } from "react-router-dom";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { CommonSearchBar, getFaviconUrl, getPagination } from "../../../helper";

const ProjectTable = ({ projectsItem, setProjectsItem, setSelectedProjects }) => {

  const toggleSelectProject = (item) => {
    setProjectsItem(prev => prev?.filter(el => el?.id !== item?.id));
    setSelectedProjects(prev => prev?.filter(el => el?.id !== item?.id));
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
              <button className='icon-delete text-danger' onClick={() => toggleSelectProject(item)}><i className="ri-delete-bin-line"></i></button>
            </OverlayTrigger>
          </>
        );
      },
    }
  ];

  const tableId = 'user_projects';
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
              <CommonSearchBar searchProps={props.searchProps} />
              <div className="gtable project-table-list mt-3">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(projectsItem, pagination)}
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
