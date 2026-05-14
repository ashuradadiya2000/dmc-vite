import React, { useState } from 'react'
import CustomTable from '../../../../../components/table';
import CustomToggleList from '../../../../../components/table/custom-toggle-list';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Dropdown,Spinner  } from 'react-bootstrap';
import { DisavowIcons } from '../../../../../components/icons/icons';
import { Link} from 'react-router-dom';
import moment from 'moment';
import ExportDisavowData from '../../../../../components/backlink/backlink-disavow';
import TablePagination from '../../../../../components/table/table-pagination';
import { LoadingMessage } from '../../../../../helper';

const DomainTableList = ({ data,setShowFilter,showFilter,setMainFilter,loading }) => {
  const { SearchBar } = Search;
  const storedArrayList = localStorage.getItem('backlink_table');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [showExport, setShowExport] = useState(false);
  const columns = [
    {
      dataField: 'domain',
      text: 'domain',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      hidden: parsedArrayList?.domain === true ? true : false,
      headerStyle: () => {
        return { minWidth: '320px', width: '320px' };
      },
      formatter: (_, item) => {
        return (
          <>
            <span className='backlink-url'>
              {item?.domain}
              {item?.domain ? <Link to={item?.domain} target='_blank' className='custom-tooltip'>
                <i className="ri-link"></i>
                <span className="hover-tooltip">{item?.domain}</span>
              </Link> : ''}
            </span>
          </>
        )
      },
    },
    {
      dataField: 'domain_from_rank',
      text: 'domain Score',
      hidden: parsedArrayList?.domain_from_rank === true ? true : false,
      headerStyle: () => {
        return { minWidth: '320px', width: '320px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.domain_from_rank ? item?.domain_from_rank : 0}
          </>
        )
      },
    },
    {
      dataField: 'backlink_count',
      text: 'backlink',
      hidden: parsedArrayList?.backlink_count === true ? true : false,
      headerStyle: () => {
        return { minWidth: '320px', width: '320px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.backlink_count ? item?.backlink_count : 0}
          </>
        )
      },
    },
    {
      dataField: 'first_seen',
      text: 'First Seen',
      classes: 'white-space',
      sort: true,
      hidden: parsedArrayList?.first_seen === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.first_seen ? moment(item?.first_seen)?.format("YYYY-MM-DD") : '-'}</>
        )
      },
    },
    {
      dataField: 'id',
      text: 'Activity',
      hidden: parsedArrayList?.id === true ? true : false,
      headerStyle: () => {
        return { minWidth: '100px', width: '100px' };
      },
      formatter: (_, item) => {
        return (
          <>
            <div className='white-space custom-action-btn'>
              <button className={`p-1 ${item?.is_disavow === true ? 'is_disavow' : ''}`} style={{ '--color': item?.is_disavow === true ? '#D91F1F' : '#C4C4C4' }}>
                <DisavowIcons />
              </button>
            </div>
          </>
        )
      },
    },
  ];

  const tableId = 'domain_backlink_table';
  const { pagination } = TablePagination(data, tableId, 10);
  
  return (
    <>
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
              <div className='title-list-block'>
                <div className='searchbar-block'>
                  <SearchBar
                    {...props.searchProps}
                  />
                </div>
                <div className='download-column-block ms-auto'>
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
                  <button className='btn btn-primary btn-sm' onClick={() => { setShowFilter(!showFilter); setMainFilter({}) }}><i className="ri-filter-fill font-size-14 me-1"></i>Filter</button>
                  <ExportDisavowData
                    csvdata={data}
                    showExport={showExport}
                    setShowExport={setShowExport}
                    page_name='domain_page'
                    txtFile={true}
                  />
                </div>
              </div>
              <div className="gtable backlink-table-list">
                <CustomTable
                  {...props.baseProps}
                  pagination={data?.length > 10 ? pagination : ''}
                  noDataIndication={loading ? <LoadingMessage /> : 'Nothing to Disavow – Add if You want Any!'}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
    </>
  )
}

export default DomainTableList
