import { useState } from 'react';
import CustomTable from '../../../components/table';
import { Badge } from 'react-bootstrap';
import { errorToast, getFaviconUrl, getSearchEngineIcon, isArrayValid, LoadingMessage, menuLocalStorageset, PermissionsList, safeBtoa } from '../../../helper';
import { toast } from 'react-toastify';
import { ProjectCountryList } from '../../../services/projects';
import ReactCountryFlag from 'react-country-flag';
import { useNavigate } from 'react-router-dom';
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO } from '../../../redux/constants/actionTypes';
import { useDispatch, useSelector } from 'react-redux';
import ToolTipCustom from '../../../components/tooltip';

const ListTable = ({ data, handleKeywordRankingNavigation, handleActive, handleShowUpdate, handleShowDeleteModal, handleShowAdd, loading, searchValue, handleSearchChange }) => {
  const [countryList, setCountryList] = useState(null);
  const { role, userPermissions } = useSelector((state) => state?.user);
  const menu_item = localStorage.getItem('menu_item')
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const projectData = isArrayValid(data?.data)?.map(item => ({
    ...item?.user,
    ...item
  }));

  const handleRankingNavigation = (row) => {
    localStorage.setItem('toggle_menu', true);
    if (row?.url) {
      dispatch({ type: SAVE_DATE_INFO, payload: { start: null, end: null, customlist: null, custom: false } });
      dispatch({ type: SAVE_LOCATION_INFO, payload: { selectedLocation: null } });
      localStorage.setItem('project_name', btoa(row?.url));
      localStorage.setItem('table_name', btoa(row?.id));
      localStorage.setItem('project_title', safeBtoa(row?.title));
      localStorage.setItem('chart_active', 'average');
      menuLocalStorageset();
      const hasValidPermission = PermissionsList?.some(permission => userPermissions?.includes(permission));
      if (hasValidPermission) {
        navigate(`/project/${btoa(row?.id)}/${menu_item}`);
      } else {
        navigate(`/project/${btoa(row?.id)}/${menu_item}`);
      }
    };
  }

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      id: 1,
      formatter: (e, item, index) => {
        return index + 1;
      },
      headerStyle: () => {
        return { width: 40, minWidth: 40 };
      },
    },
    {
      dataField: 'title',
      text: 'Company Name',
      id: 2,
      formatter: (_, item) => {
        return (
          <><span className="blue text-capitalize" style={{ cursor: 'pointer' }} onClick={() => handleKeywordRankingNavigation(item)} >
            {item?.title}
          </span></>
        );
      },
      headerStyle: () => {
        return { width: 300, minWidth: 300 };
      },
    },
    {
      dataField: 'email',
      text: 'Client Name',
      id: 3,
      formatter: (_, item) => {
        return (
          <><span className='name'>{item?.email}</span> {item?.user?.is_active == 1 && <Badge bg="success">Active</Badge>}{item?.user?.is_active == 0 && <Badge bg="danger">deactive</Badge>}</>
        );
      },
      headerStyle: () => {
        return { width: 300, minWidth: 300 };
      },
      hidden: role !== "super_admin",
    },
    {
      id: 4,
      dataField: 'se_progress',
      text: <>SE Progress <ToolTipCustom values="SE Progress displays the percentage of updated keyword rankings. A score of 100 indicates that all keyword rankings have been updated successfully." /></>,
      formatter: (_, item) => {
        return (
          <div className='text-nowrap'>
            <div className="progress table-progress me-2">
              <div className="progress-bar positive" role="progressbar" style={{ width: `${item?.se_progress}%`, backgroundColor: `#2d023d`, }} aria-valuenow={item?.se_progress} aria-valuemin="0" aria-valuemax="100" ></div>
            </div>
            {item?.se_progress}
          </div>
        );
      },
      headerStyle: () => {
        return { width: 150, minWidth: 150 };
      },
    },
    {
      id: 5,
      dataField: 'keyword_total',
      text: <>Keywords <ToolTipCustom values="The total number of keywords" /></>,
      formatter: (_, item) => {
        return (
          <>{item?.keyword_total}</>
        );
      },
      headerStyle: () => {
        return { width: 150, minWidth: 150 };
      },
    },
    {
      id: 6,
      dataField: 'top_position_keyword',
      text: <>Top 5 / 10 /30 <ToolTipCustom values="The total number of keywords ranking in the top 5/10/30 position search results" /></>,
      formatter: (_, item) => {
        return (
          <>{item?.top_position_keyword}</>
        );
      },
      headerStyle: () => {
        return { width: 150, minWidth: 150 };
      },
    },
    {
      id: 6,
      dataField: 'url',
      text: 'Website Url',
      formatter: (_, item) => {
        return (
          <>
            {item?.url ? <span className="project-url" onClick={() => handleKeywordRankingNavigation(item)}>
              {item?.url && (<img src={getFaviconUrl(item?.url)} title={item?.url} alt={item?.url} />)}
              <span className="ms-2">{item?.url}</span>
            </span> : '-'}
          </>
        );
      },
    },
    {
      id: 7,
      dataField: 'is_active',
      text: 'Active',
      formatter: (_, item) => {
        return (
          <>
            <div className={role === "super_admin" ? "form-check form-switch custom-switch disabled" : "form-check form-switch custom-switch"}>
              <input className="form-check-input"
                type="checkbox"
                role="switch"
                onChange={() => handleActive(item?.id)}
                checked={item?.is_active == 1 ? true : false}
                disabled={role === "super_admin"}
              />
            </div>
          </>
        );
      },
      headerStyle: () => {
        return { width: 150, minWidth: 150 };
      },
    },
    // {
    //   id: 8,
    //   dataField: 'api_pull_day',
    //   text: 'Frequency',
    //   formatter: (_, item) => {
    //     return (
    //       <span className='text-capitalize'>{item?.api_pull_day ? item?.api_pull_day : "-"}</span>
    //     );
    //   },
    //   headerStyle: () => {
    //     return { width: 150, minWidth: 150 };
    //   },
    // },
    {
      id: 9,
      dataField: '',
      text: 'Actions',
      hidden: role === "super_admin" ? true : false,
      formatter: (_, item) => {
        return (
          <div className="d-flex project-btn">
            <button className={role === "super_admin" ? "me-2 p-1 text-primary disabled" : "me-2 p-1 text-primary"} disabled={!userPermissions?.includes('add_project') || role === "super_admin"} onClick={() => handleShowUpdate(item?.id)} style={{ border: 0 }} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className={role === "super_admin" ? "text-danger p-1 disabled" : "text-danger p-1"} disabled={!userPermissions?.includes('add_project') || role === "super_admin"} onClick={() => handleShowDeleteModal(item?.id, item?.title)} style={{ border: 0 }} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
      headerStyle: () => {
        return { width: 150, minWidth: 150 };
      },
    },
  ];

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
                    <td width="40px"></td>
                    <td width="300px">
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
                        <div className='region-name' onClick={() => handleRankingNavigation(row)}>{el?.location}</div>
                      </div>
                    </td>
                    {role == "super_admin" ? <td width="300px">-</td> : ""}
                    <td width="150px">
                      <div className='text-nowrap'>
                        <div className="progress table-progress me-2">
                          <div className="progress-bar positive" role="progressbar" style={{ width: `${el?.se_progress}%`, backgroundColor: `#2d023d`, }} aria-valuenow={el?.se_progress} aria-valuemin="0" aria-valuemax="100" ></div>
                        </div>
                        {el?.se_progress}
                      </div>
                    </td>
                    <td width="150px">-</td>
                    <td width="150px">{el?.top_position_keyword}</td>
                    <td>-</td>
                    <td width="150px">-</td>
                    <td width="150px">-</td>
                    <td width="150px">-</td>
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
      <div className='title-list-block'>
        <h4 className="g-title">Projects</h4>
        <div className='searchbar-block'>
          <input
            type='search'
            className="form-control"
            placeholder="Search..."
            value={searchValue ?? ''}
            onChange={handleSearchChange}
          />
        </div>
        {/* <div className='action-btn'>
          <button type="button" className="btn btn-primary btn-sm" disabled={!userPermissions?.includes('add_project')} onClick={handleShowAdd}>
            <i className="ri-add-line align-middle me-2"></i> Add Project
          </button>
        </div> */}
      </div>
      <div className="gtable project-expand-table">
        <CustomTable
          bootstrap4
          keyField="id"
          data={projectData || []}
          columns={columns}
          expandRow={expandRow}
          noDataIndication={loading ? <LoadingMessage /> : <>No Data Found <span className="blue" style={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={handleShowAdd}>
            Adding a project
          </span></>}
        />
      </div>
    </>
  );
};

export default ListTable;
