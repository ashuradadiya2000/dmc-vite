import React from 'react';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import TablePagination from '../../../../components/table/table-pagination';
import CustomTable from '../../../../components/table';
import { formatCash, getFaviconUrl, modifyExportConsoleDashboard } from '../../../../helper';
import GoogleSearchDatePicker from './datepicker';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import CommonExportData from '../../../../components/export-alldashboard';

const projectAllData = [
  {
    "gs_site_url": "https://www.demo.com/",
    "id": "b2e86950-deba-4e55",
    "title": "Demo",
    "url": "https://www.demo.com",
    "project_con_token_count": 1,
    "project_con_token": {
      "id": 153,
      "project_id": "b2e86950-deba-4e55",
      "gs_site_url": "https://www.demo.com/"
    },
    "metrics_click": 45,
    "metrics_impressions": 100,
    "metrics_ctr": 78,
    "metrics_position": 98,
    "prevGSCData": [
      {
        "dimensionType": "2024-10-10",
        "clicks": 20,
        "ctr": 0.0016151174997981103,
        "impressions": 12383,
        "position": 50.84624081401922
      },
      {
        "dimensionType": "2024-10-11",
        "clicks": 10,
        "ctr": 0.0008564576909900651,
        "impressions": 11676,
        "position": 50.43687906817403
      },
      {
        "dimensionType": "2024-10-12",
        "clicks": 13,
        "ctr": 0.0012093023255813954,
        "impressions": 10750,
        "position": 52.37786046511628
      },
      {
        "dimensionType": "2024-10-13",
        "clicks": 26,
        "ctr": 0.002207505518763797,
        "impressions": 11778,
        "position": 53.28179656987604
      },
      {
        "dimensionType": "2024-10-14",
        "clicks": 47,
        "ctr": 0.00332649161299455,
        "impressions": 14129,
        "position": 51.03439733880671
      },
      {
        "dimensionType": "2024-10-15",
        "clicks": 53,
        "ctr": 0.0040066525551859695,
        "impressions": 13228,
        "position": 50.829679467795586
      },
      {
        "dimensionType": "2024-10-16",
        "clicks": 40,
        "ctr": 0.0031034215222282566,
        "impressions": 12889,
        "position": 49.18364496857786
      },
      {
        "dimensionType": "2024-10-17",
        "clicks": 32,
        "ctr": 0.002526847757422615,
        "impressions": 12664,
        "position": 50.59428300694883
      }
    ],
    "positionleanth": 8,
    "positionSum": 0,
    "ctrPercentage": 0
  }
];


const DashboardTable = ({ loading, loadingToken, setLoading, setDateList, handleShowAdd }) => {
  const navigate = useNavigate();
  const { SearchBar } = Search;

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    navigate(`/demo/project/${btoa(item?.id)}/google-console`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.project_con_token_count === 1 && item?.gs_site_url) {
      localStorage.setItem('site_property', item?.gs_site_url);
      localStorage.setItem("menu_item", 'google-console');
    } else if (item?.gs_site_url === null) {
      localStorage.removeItem('site_property');
    }
  };

  const columns = [
    {
      dataField: 'title',
      text: 'Project Title',
      formatter: (_, item) => (
        <div className='audit-title-url'>
          <span className='url'>
            <span onClick={() => handleComplete(item)}>{item?.url && <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />} {item?.title}</span>
            {item?.url ? <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }} className='custom-tooltip'>
              <i className="ri-link"></i>
              <span className="hover-tooltip">{item?.url}</span>
            </Link> : ''}
          </span>
        </div>
      )
    },
    {
      dataField: 'gs_site_url',
      text: 'Site URL',
      formatter: (_, item) => (
        <>
          {item?.gs_site_url ? item?.gs_site_url : ''}
        </>
      )
    },
    {
      dataField: 'metrics_click',
      text: 'Url Clicks',
      formatter: (_, item) => {
        return item?.project_con_token_count === 0 ? '-' : item?.metrics_click ? formatCash(item?.metrics_click) : 0;
      }
    },
    {
      dataField: 'metrics_impressions',
      text: 'Impressions',
      formatter: (_, item) => {
        return item?.project_con_token_count === 0 ? '-' : item?.metrics_impressions ? formatCash(item?.metrics_impressions) : 0;
      }
    },
    {
      dataField: 'metrics_ctr',
      text: 'Avg. CTR',
      formatter: (_, item) => {
        return item?.project_con_token_count === 0 ? '-' : item?.metrics_ctr ? `${item.metrics_ctr}%` : 0;
      }
    },
    {
      dataField: 'metrics_position',
      text: 'Avg. Position',
      formatter: (_, item) => {
        return item?.project_con_token_count === 0 ? '-' : item?.metrics_position ? formatCash(item?.metrics_position?.toFixed(1)) : 0;
      }
    },
  ];

  const selectRow = {
    mode: "checkbox",
  };

  const tableId = 'console_dashboard';
  const { pagination } = TablePagination(projectAllData, tableId, 10);

  return (
    <ToolkitProvider
      bootstrap4
      keyField="id"
      data={projectAllData || []}
      columns={columns}
      search
      columnToggle
    >
      {
        props => (
          <>
            <div className='title-list-block flex-wrap'>
              <h5 className='mb-0'>Google Console</h5>
              <div className='searchbar-block ms-auto'>
                <SearchBar {...props.searchProps} />
              </div>
              <div className='daterange-picker'>
                <GoogleSearchDatePicker
                  gsearchConsole={true}
                  callback={(start, end) => {
                    setDateList({ start, end });
                    setLoading(true);
                  }}
                />
              </div>
              <div className='download-column-block'>
                <CommonExportData
                  csvdata={projectAllData || []}
                  modifier={modifyExportConsoleDashboard}
                  pageName="console"
                />
                <button type="button" className="btn btn-yellow btn-sm project-btn" onClick={handleShowAdd}>
                  <i className="ri-add-line align-middle me-2"></i> Add Project
                </button>
                <Dropdown className="status-dropdown text-end" autoClose="outside">
                  <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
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
            <div className="gtable audit-table-list">
              <CustomTable
                {...props.baseProps}
                selectRow={selectRow}
                pagination={pagination}
                loading={loading}
              />
            </div>
          </>
        )
      }
    </ToolkitProvider>
  );
}

export default DashboardTable;
