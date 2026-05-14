import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import CustomTable from '../../../components/table';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { useSelector } from 'react-redux';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { getFaviconUrl, modifyExportRankingDashboard } from '../../../helper';
import CommonExportData from '../../../components/export-alldashboard';

const DashboardTable = ({ loading, data, handleShowUpdate, handleShowProjectPage }) => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const { userPermissions } = useSelector((state) => state?.user);
  const storedArrayList = localStorage.getItem('ranking_dashboard');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    navigate(`/demo/project/${btoa(item?.id)}/detail`);
    if (item?.is_ranking_setup == 1) {
      localStorage.setItem('project_name', btoa(item?.url));
      localStorage.setItem("menu_item", 'detail');
    } else {
      localStorage.removeItem('project_name');
    }
  };

  const columns = [
    {
      dataField: 'title',
      text: 'Project Title',
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => {
        return (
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
      }
    },
    {
      dataField: 'url',
      text: 'url',
      hidden: parsedArrayList?.url === false ? false : true,
    },
    {
      dataField: 'top_position_keyword',
      text: '	Top 5 / 10 /30',
      hidden: parsedArrayList?.top_position_keyword === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.top_position_keyword ? item?.top_position_keyword : '-'}
          </>
        )
      }
    },
    {
      dataField: 'keyword_total',
      text: 'All Keywords',
      hidden: parsedArrayList?.keyword_total === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.is_ranking_setup === 1 && item?.keyword_total ? item?.keyword_total : '-'}</>
        )
      }
    },
    {
      dataField: 'avg_position',
      text: 'Avg. position',
      hidden: parsedArrayList?.avg_position === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.is_ranking_setup === 1 && item?.avg_position ? item?.avg_position : '-'}</>
        )
      }
    },
    {
      dataField: 'keyword_in_serp',
      text: 'Keyword in SERP',
      hidden: parsedArrayList?.keyword_in_serp === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.is_ranking_setup === 1 ?
              <div className="ranking-performance-bar">
                <div className='performance-bar-count'>
                  <div className='performance-count custom-tooltip'>
                    <span className="greenboxsm"></span>{item?.keyword_in_serp?.positiveKeyword ?? 0}
                    <span className="hover-tooltip">Positive</span>
                  </div>
                  <div className='performance-count custom-tooltip'>
                    <span className="redboxsm"></span>{item?.keyword_in_serp?.negativeKeyword ?? 0}
                    <span className="hover-tooltip">Negative</span>
                  </div>
                  <div className='performance-count custom-tooltip'>
                    <span className="greyboxsm"></span>{item?.keyword_in_serp?.noChangeKeyword ?? 0}
                    <span className="hover-tooltip">No Changes</span>
                  </div>
                </div>
              </div> : '-'}
          </>
        )
      }
    },
    {
      dataField: 'serp_feature',
      text: 'SERP Feature',
      hidden: parsedArrayList?.serp_feature === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.is_ranking_setup === 1 && item?.serp_feature ? item?.serp_feature : '-'}</>
        )
      }
    },
    {
      dataField: 'se_progress',
      text: 'SE Progress ',
      hidden: parsedArrayList?.se_progress === true ? true : false,
      formatter: (_, item) => {
        return (
          item?.is_ranking_setup === 1 ? <div className='text-nowrap'>
            <div className="progress table-progress me-2">
              <div className="progress-bar positive" role="progressbar" style={{ width: `${item?.se_progress}%`, backgroundColor: `#2d023d`, }} aria-valuenow={item?.se_progress} aria-valuemin="0" aria-valuemax="100" ></div>
            </div>
            {item?.se_progress}
          </div> : '-'
        )
      }
    },
  ];
  const selectRow = {
    mode: "checkbox",
  };
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data?.sort((a, b) => a.is_setup - b.is_setup) || []}
        columns={columns}
        columnToggle
        search
      >
        {
          props => (
            <>
              <div className='title-list-block flex-wrap'>
                <h5 className='mb-0'>Ranking Overview</h5>
                <div className='searchbar-block ms-auto'>
                  <SearchBar
                    {...props.searchProps}
                  />
                </div>
                <div className='download-column-block'>
                  <CommonExportData
                    csvdata={data || []}
                    modifier={modifyExportRankingDashboard}
                    pageName="ranking"
                  />
                  <button className='btn btn-yellow btn-sm project-btn' onClick={handleShowProjectPage}><i className="ri-add-line align-middle me-2"></i>Add Project</button>
                  <Dropdown className="status-dropdown text-end" autoClose="outside">
                    <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                    <Dropdown.Menu className='analytics-dropdown-menu'>
                      <CustomToggleList
                        {...props.columnToggleProps}
                        tableId='ranking_dashboard'
                        initialHiddenColumns={['url']}
                        main_dashboard={true}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="gtable audit-table-list ranking-table keyword-table-block">
                <CustomTable
                  {...props.baseProps}
                  selectRow={selectRow}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
    </>
  )
}

export default DashboardTable