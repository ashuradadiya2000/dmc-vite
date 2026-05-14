import { useState } from 'react'
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { useNavigate } from 'react-router-dom';
import { Dropdown } from 'react-bootstrap';
import CustomTable from '../../components/table';
import CustomToggleList from '../../components/table/custom-toggle-list';
import { useDispatch, useSelector } from 'react-redux';
import { ProjectCountryList } from '../../services/projects';
import ReactCountryFlag from 'react-country-flag';
import { AddProjectBtn, clearProjectStorage, errorToast, getSearchEngineIcon, isArrayValid, menuLocalStorageset, modifyExportRankingDashboard, PermissionsList, safeBtoa, UrlTooltip } from '../../helper';
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO } from '../../redux/constants/actionTypes';
import CommonExportData from '../../components/export-alldashboard';

const DashboardTable = ({ loading, data, searchValue, handleSearchChange, handleShowUpdate, handleShowProjectPage, handleClearSearch, setSortValue }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [countryList, setCountryList] = useState(null);
  const { userPermissions } = useSelector((state) => state?.user);
  const storedArrayList = localStorage.getItem('ranking_dashboard');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    if (item?.is_ranking_setup == 1) {
      localStorage.setItem('project_name', btoa(item?.url));
      localStorage.setItem("menu_item", 'detail');
      navigate(`/project/${btoa(item?.id)}/detail`);
    } else {
      navigate(`/project/${btoa(item?.id)}/detail`);
      localStorage.removeItem('project_name');
    }
  };

  const hasValidPermission = PermissionsList?.some(permission => userPermissions?.includes(permission));
  const handleRankingNavigation = (obj, row) => {
    const menu_item = localStorage.getItem('menu_item');
    localStorage.setItem('toggle_menu', true);
    localStorage.setItem('table_name', btoa(obj?.id));
    localStorage.setItem('project_title', safeBtoa(obj?.title));
    if (obj?.url) {
      dispatch({ type: SAVE_DATE_INFO, payload: { start: null, end: null, customlist: null, custom: false } });
      dispatch({ type: SAVE_LOCATION_INFO, payload: { selectedLocation: null } });
      menuLocalStorageset();
      localStorage.setItem('project_name', btoa(obj?.url));
      localStorage.setItem('chart_active', 'average');
      localStorage.setItem('seo_available', obj?.is_seo_available);
      if (obj?.is_seo_available == 1) {
        const crawl_limit = [{ value: obj?.seo_crawl_limit, label: obj?.seo_crawl_limit }];
        localStorage.setItem("selected_limit", JSON.stringify(crawl_limit));
      } else {
        localStorage.removeItem("selected_limit");
      }
      localStorage.setItem('seo_audit_available', obj?.seo_status);
      if (obj?.seo_status == 1) {
        const crawl_limit = [{ value: obj?.seo_limit, label: obj?.seo_limit }];
        localStorage.setItem("audit_selected_limit", JSON.stringify(crawl_limit));
      } else {
        localStorage.removeItem("audit_selected_limit");
      }
      clearProjectStorage();
      if (hasValidPermission) {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}?uniqueId=${row?.uniqueId}`);
      } else {
        navigate(`/project/${btoa(obj?.id)}/${menu_item}?uniqueId=${row?.uniqueId}`);
      }
    } else {
      navigate(`/project/${btoa(obj?.id)}/connections`);
    }
  };

  const columns = [
    {
      dataField: 'title',
      text: 'Project Title',
      hidden: parsedArrayList?.title === true ? true : false,
      headerStyle: () => {
        return { minWidth: 380 };
      },
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
      },
      formatter: (_, item) => {
        return (
          <UrlTooltip value={item?.url} title={item?.title} onClick={() => handleComplete(item)} />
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
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.top_position_keyword === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.is_ranking_setup == 0 ? <button className='connect-link' disabled={!userPermissions?.includes('add_project') || !userPermissions?.includes('keyword_ranking')} onClick={() => handleShowUpdate(item)}>Setup <img src={require('../../assets/images/connect-plane.png')} alt="" /></button> : item?.top_position_keyword ? item?.top_position_keyword : '-'}
          </>
        )
      }
    },
    {
      dataField: 'keyword_total',
      text: 'All Keywords',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.keyword_total === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.is_ranking_setup == 1 && item?.keyword_total ? item?.keyword_total : '-'}</>
        )
      }
    },
    {
      dataField: 'avg_position',
      text: 'Avg. position',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.avg_position === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.is_ranking_setup == 1 && item?.avg_position ? item?.avg_position : '-'}</>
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
            {item?.is_ranking_setup == 1 ?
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
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.serp_feature === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.is_ranking_setup == 1 && item?.serp_feature ? item?.serp_feature : '-'}</>
        )
      }
    },
    {
      dataField: 'se_progress',
      text: 'SE Progress ',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.se_progress === true ? true : false,
      formatter: (_, item) => {
        return (
          item?.is_ranking_setup == 1 ? <div className='text-nowrap'>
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

  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        <>
          <table className="table custom-table">
            <tbody>
              {isArrayValid(countryList)?.map((el, i) => {
                return (
                  <tr key={i}>
                    <td className='expand-cell'></td>
                    <td width='30px'></td>
                    <td width="480px">
                      <div className='country-name'>
                        <div className='google-icon'>
                          {getSearchEngineIcon(el?.search_engine)}
                        </div>
                        <div className="se-flag">
                          <ReactCountryFlag countryCode={el?.country_code} svg title={el?.country_code}
                            style={{
                              width: "16px",
                              height: "16px",
                            }}
                          />
                        </div>
                        <div className='region-name' onClick={() => handleRankingNavigation(row, el)}>{el?.location}</div>
                      </div>
                    </td>
                    <td width="188px">{el?.top_position_keyword}</td>
                    <td width="188px">-</td>
                    <td width="188px">-</td>
                    <td width="271px">-</td>
                    <td width="188px">-</td>
                    <td width="188px">
                      <div className='text-nowrap'>
                        <div className="progress table-progress me-2">
                          <div className="progress-bar positive" role="progressbar" style={{ width: `${el?.se_progress}%`, backgroundColor: `#2d023d`, }} aria-valuenow={el?.se_progress} aria-valuemin="0" aria-valuemax="100" ></div>
                        </div>
                        {el?.se_progress}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      );
    },
    showExpandColumn: true,
    expandHeaderColumnRenderer: () => "",
    expandColumnRenderer: ({ expanded }) => {
      if (expanded) {
        return <i className="ri-arrow-down-s-line"></i>;
      }
      return <i className="ri-arrow-right-s-line"></i>;
    },
    onExpand: async (row) => {
      try {
        const { data, status } = await ProjectCountryList(row?.id);
        if (status === 200) {
          setCountryList(data?.data);
        }
      } catch (error) {

        errorToast(error);
      }
    },
  };

  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data?.data?.sort((a, b) => a.is_setup - b.is_setup) || []}
        columns={columns}
        columnToggle
      >
        {
          props => (
            <>
              <div className='title-list-block flex-wrap'>
                <h5 className='mb-0'>Ranking Overview</h5>
                <div className='searchbar-block ms-auto search-with-icon'>
                  <input
                    type='text'
                    className="form-control"
                    placeholder="Search..."
                    value={searchValue ?? ''}
                    onChange={handleSearchChange}
                  />
                  <button onClick={handleClearSearch} style={{ opacity: searchValue?.length > 0 ? 1 : 0 }} className='search-clear-btn'><i className="ri-close-line"></i></button>
                </div>
                <div className='download-column-block'>
                  <CommonExportData
                    csvdata={data?.data || []}
                    modifier={modifyExportRankingDashboard}
                    pageName="ranking"
                  />
                  <AddProjectBtn onClick={handleShowProjectPage} />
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
                  expandRow={expandRow}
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
