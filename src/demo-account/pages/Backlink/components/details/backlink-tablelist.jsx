import React, { useEffect, useState } from 'react'
import CustomTable from '../../../../../components/table';
import CustomToggleList from '../../../../../components/table/custom-toggle-list';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Dropdown, Nav, Spinner, Tab } from 'react-bootstrap';
import { DisavowIcons, ToxicIcons } from '../../../../../components/icons/icons';
import { Link } from 'react-router-dom';
import BacklinkTableFilter from './backlink-table-filter';
import moment from 'moment';
import ExportDisavowData from '../../../../../components/backlink/backlink-disavow';
import TablePagination from '../../../../../components/table/table-pagination';
import ReadMore from '../../../../../components/read-more';
import DomainTableList from './domain-tablelist';
import { AnchorTabData, backlinksDisavowData, backlinksTabData, domainDisavowTabData, toxicTabData } from '../data';
import { LoadingMessage } from '../../../../../helper';

const BacklinkTableList = ({ filterData, activeTab }) => {
  const { SearchBar } = Search;
  const [showFilter, setShowFilter] = useState(false);
  const storedArrayList = localStorage.getItem('backlink_table');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [dataList, setDataList] = useState("");
  const [loading, setLoading] = useState(false);
  const [mainFilter, setMainFilter] = useState({});
  const [filterList, setFilterList] = useState({});
  const [showExport, setShowExport] = useState(false);
  const [disdisavowActiveTab, setDisdisavowActiveTab] = useState('backlinks_page');
  const backlink_tab = localStorage.getItem("backlink_tab");

  useEffect(() => {
    if (activeTab === 'toxic') {
      setDataList(toxicTabData);
    } else if (activeTab === 'referring') {
      setDataList(AnchorTabData);
    } else if (activeTab === 'disavow' && disdisavowActiveTab === "backlinks_page") {
      setDataList(backlinksDisavowData);
    } else {
      setDataList(backlinksTabData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [backlinksTabData, activeTab]);

  const transformData = (data) => {
    const transformedData = {};
    for (const key in data) {
      if (Array.isArray(data[key])) {
        transformedData[key] = data[key]?.map(item => item?.value);
      } else if (typeof data[key] === 'object' && data[key] !== null) {
        transformedData[key] = data[key].value;
      } else {
        transformedData[key] = data[key];
      }
    }
    return transformedData;
  };

  const convertValue = (value, trueOption, falseOption) => {
    if (value === trueOption) return true;
    if (value === falseOption) return false;
    return '';
  };

  const handleFilter = () => {
    ['anchor_text', 'domain_trust', 'domain_zone','dofollow_nofollow']?.forEach(key => localStorage.removeItem(key));
    setShowFilter(false);
    const transformedData = transformData(filterList);
    const finalData = {
      ...transformedData,
      ...(transformedData?.dofollow_nofollow && {
        dofollow_nofollow: convertValue(transformedData.dofollow_nofollow, "Dofollow", "Nofollow")
      }),
      ...(transformedData?.broken_backlink_pages && {
        broken_backlink_pages: convertValue(transformedData.broken_backlink_pages, "Broken", "Non-broken")
      }),
    };
    setMainFilter(finalData);
  };

  const columns = [
    {
      dataField: 'url_from',
      text: 'Link Page',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      hidden: parsedArrayList?.url_from === true ? true : false,
      headerStyle: () => {
        return { minWidth: '320px', width: '320px' };
      },
      formatter: (_, item) => {
        return (
          <>
            <span className='backlink-url'>
              {item?.url_from}
              {item?.url_from ? <Link to={item?.url_from} target='_blank' className='custom-tooltip'>
                <i className="ri-link"></i>
                <span className="hover-tooltip">{item?.url_from}</span>
              </Link> : ''}
            </span>
          </>
        )
      },
    },
    {
      dataField: 'domain_from_rank',
      text: 'Domain Score',
      headerClasses: 'text-center',
      classes: 'text-center',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.domain_from_rank === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.domain_from_rank ? item?.domain_from_rank : 0}</>
        )
      },
    },
    {
      dataField: 'backlink_spam_score',
      text: 'Toxic Score',
      headerClasses: 'text-center',
      classes: 'text-center',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.backlink_spam_score === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.backlink_spam_score ? item?.backlink_spam_score : 0}</>
        )
      },
    },
    {
      dataField: 'anchor',
      text: 'Anchor Text',
      sort: true,
      headerStyle: () => {
        return { minWidth: '200px', width: '200px' };
      },
      hidden: parsedArrayList?.anchor === true ? true : false,
      formatter: (_, item) => {
        return (
          <span className='anchor-text'>{item?.anchor ? <ReadMore text={item?.anchor} maxLength={20} /> : '-'}</span>
        )
      },
    },
    {
      dataField: 'url_to',
      text: 'Landing Page',
      sort: true,
      hidden: parsedArrayList?.url_to === true ? true : false,
      headerStyle: () => {
        return { minWidth: '250px', width: '250px' };
      },
      formatter: (_, item) => {
        return (
          <>
            <span className="backlink-url">
              {item?.url_to}
              {item?.url_to ? <Link to={item?.url_to} target='_blank' className='custom-tooltip'>
                <i className="ri-link"></i>
                <span className="hover-tooltip">{item?.url_to}</span>
              </Link> : ''}
            </span>
          </>
        )
      },
    },
    {
      dataField: 'first_seen',
      text: 'First Seen',
      classes: 'white-space',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.first_seen === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.first_seen ? moment(item?.first_seen)?.format("YYYY-MM-DD") : '-'}</>
        )
      },
    },
    {
      dataField: 'last_seen',
      text: 'last Seen',
      classes: 'white-space',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.last_seen === false ? false : true,
      formatter: (_, item) => {
        return (
          <>{item?.last_seen ? moment(item?.last_seen)?.format("YYYY-MM-DD") : '-'}</>
        )
      },
    },
    {
      dataField: 'item_type',
      text: 'type',
      classes: 'white-space',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.item_type === false ? false : true,
      formatter: (_, item) => {
        return (
          <>{item?.item_type ? item?.item_type : '-'}</>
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
              <button className={`me-2 p-1 ${item?.is_toxic === true ? 'is_toxic' : ''}`} style={{ '--color': item?.is_toxic === true ? '#F1D41A' : '#C4C4C4' }}>
                <ToxicIcons />
              </button>
              <button className={`p-1 ${item?.is_disavow === true ? 'is_disavow' : ''}`} style={{ '--color': item?.is_disavow === true ? '#D91F1F' : '#C4C4C4' }}>
                <DisavowIcons />
              </button>
            </div>
          </>
        )
      },
    },
  ];

  const ToxicColumns = [
    {
      dataField: 'domain_from_rank',
      text: 'Domain Auth. Score',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      sort: true,
      headerStyle: () => {
        return { minWidth: '180px', width: '180px' };
      },
      hidden: parsedArrayList?.domain_from_rank === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.domain_from_rank ? item.domain_from_rank : 0}
          </>
        )
      },
    },
    {
      dataField: 'backlink_spam_score',
      text: 'Toxic Score',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.backlink_spam_score === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.backlink_spam_score ? item?.backlink_spam_score : 0}</>
        )
      },
    },
    {
      dataField: 'domain_from',
      text: 'Referring Domain',
      sort: true,
      headerClasses: 'toxic-width',
      headerStyle: () => {
        return { minWidth: '200px', width: '200px' };
      },
      hidden: parsedArrayList?.domain_from === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <span className="backlink-url">
              {item?.domain_from}
              {item?.domain_from ? <Link to={item?.domain_from} target='_blank' className='custom-tooltip'>
                <i className="ri-link"></i>
                <span className="hover-tooltip">{item?.domain_from}</span>
              </Link> : ''}
            </span>
          </>
        )
      },
    },
    {
      dataField: 'url_from',
      text: 'Source URL',
      sort: true,
      headerClasses: 'toxic-width',
      headerStyle: () => {
        return { minWidth: '250px', width: '250px' };
      },
      hidden: parsedArrayList?.url_from === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <span className="backlink-url">
              {item?.url_from}
              {item?.url_from ? <Link to={item?.url_from} target='_blank' className='custom-tooltip'>
                <i className="ri-link"></i>
                <span className="hover-tooltip">{item?.url_from}</span>
              </Link> : ''}
            </span>
          </>
        )
      },
    },
    {
      dataField: 'page_from_title',
      text: 'Source Page Title',
      sort: true,
      headerClasses: 'toxic-width',
      headerStyle: () => {
        return { minWidth: '200px', width: '200px' };
      },
      hidden: parsedArrayList?.page_from_title === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <span className='anchor-text'>{item?.page_from_title ? <ReadMore text={item?.page_from_title} maxLength={20} /> : '0'}</span>
          </>
        )
      },
    },
    {
      dataField: 'url_to',
      text: 'Target URL',
      sort: true,
      headerClasses: 'toxic-width',
      headerStyle: () => {
        return { minWidth: '200px', width: '200px' };
      },
      hidden: parsedArrayList?.url_to === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <span className="backlink-url">
              {item?.url_to}
              {item?.url_to ? <Link to={item?.url_to} target='_blank' className='custom-tooltip'>
                <i className="ri-link"></i>
                <span className="hover-tooltip">{item?.url_to}</span>
              </Link> : ''}
            </span>
          </>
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
              <button className={`me-2 p-1 ${item?.is_toxic === true ? 'is_toxic' : ''}`} style={{ '--color': item?.is_toxic === true ? '#F1D41A' : '#C4C4C4' }}>
                <ToxicIcons />
              </button>
              <button className={`p-1 ${item?.is_disavow === true ? 'is_disavow' : ''}`} style={{ '--color': item?.is_disavow === true ? '#D91F1F' : '#C4C4C4' }}>
                <DisavowIcons />
              </button>
            </div>
          </>
        )
      },
    },
  ];

  const DomainColumns = [
    {
      dataField: 'domain_from_rank',
      text: 'Domain Score',
      headerClasses: 'ps-4',
      classes: 'ps-4',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.domain_from_rank === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.domain_from_rank ? item?.domain_from_rank : 0}</>
        )
      },
    },
    {
      dataField: 'domain_from',
      text: 'Domain',
      sort: true,
      headerStyle: () => {
        return { minWidth: '200px', width: '200px' };
      },
      hidden: parsedArrayList?.domain_from === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.domain_from ? item?.domain_from : 0}</>
        )
      },
    },
    {
      dataField: 'backlink_counts',
      text: 'backlinks',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.backlink_counts === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.backlink_counts ? item?.backlink_counts : 0}</>
        )
      },
    },
    {
      dataField: 'domain_from_ip',
      text: 'IP Address',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.domain_from_ip === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.domain_from_ip ? item?.domain_from_ip : 0}</>
        )
      },
    },
    {
      dataField: 'domain_from_country',
      text: 'country',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.domain_from_country === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.domain_from_country ? item?.domain_from_country : 0}</>
        )
      },
    },
    {
      dataField: 'first_seen',
      text: 'First Seen',
      classes: 'white-space',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.first_seen === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.first_seen ? moment(item?.first_seen)?.format("YYYY-MM-DD") : '-'}</>
        )
      },
    },
    {
      dataField: 'last_seen',
      text: 'Last Seen',
      classes: 'white-space',
      sort: true,
      headerStyle: () => {
        return { minWidth: '150px', width: '150px' };
      },
      hidden: parsedArrayList?.last_seen === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.last_seen ? moment(item?.last_seen)?.format("YYYY-MM-DD") : '-'}</>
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

  const defaultSorted = [
    {
      dataField: 'backlink_spam_score',
      order: 'desc'
    }
  ];

  const tableId = 'backlink_table';
  const { pagination } = TablePagination(dataList, tableId, 10);

  return (
    <>
      {showFilter && <BacklinkTableFilter handleFilter={handleFilter} filterData={filterData} setFilterList={setFilterList} filterList={filterList} />}

      {activeTab === 'disavow' ? <Tab.Container id="left-tabs-example" defaultActiveKey='backlinks_page' activeKey={disdisavowActiveTab} onSelect={(key) => setDisdisavowActiveTab(key)}>
        <Nav variant="pills" className="disavow-tab-column">
          <Nav.Item>
            <Nav.Link eventKey="backlinks_page">Backlinks</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="domain_page">Domains</Nav.Link>
          </Nav.Item>
        </Nav>
        <Tab.Content>
          <Tab.Pane eventKey="backlinks_page">
            <ToolkitProvider
              bootstrap4
              keyField="id"
              data={dataList || []}
              columns={activeTab === 'toxic' ? ToxicColumns : activeTab === 'referring' ? DomainColumns : columns}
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
                              initialHiddenColumns={['last_seen', 'item_type']}
                            />
                          </Dropdown.Menu>
                        </Dropdown>
                        <button className='btn btn-primary btn-sm' onClick={() => { setShowFilter(!showFilter); setMainFilter({}) }}><i className="ri-filter-fill font-size-14 me-1"></i>Filter</button>
                        {/* {activeTab === 'disavow' &&
                        } */}
                        <ExportDisavowData
                          csvdata={dataList}
                          showExport={showExport}
                          setShowExport={setShowExport}
                          mainFilter={mainFilter}
                          page_name={activeTab}
                          txtFile={true}
                        />
                      </div>
                    </div>
                    <div className="gtable backlink-table-list">
                      <CustomTable
                        {...props.baseProps}
                        defaultSorted={defaultSorted}
                        pagination={dataList?.length > 10 ? pagination : ''}
                        noDataIndication={loading ? <LoadingMessage /> : backlink_tab === 'disavow' ? 'Nothing to Disavow – Add if You want Any!' : 'No Data Found'}
                      />
                    </div>
                  </>
                )
              }
            </ToolkitProvider>
          </Tab.Pane>
          <Tab.Pane eventKey="domain_page">
            <DomainTableList
              data={domainDisavowTabData}
              handleFilter={handleFilter}
              loading={loading}
              setShowFilter={setShowFilter}
              showFilter={showFilter}
              setMainFilter={setMainFilter}
              mainFilter={mainFilter}
            />
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
        : <ToolkitProvider
          bootstrap4
          keyField="id"
          data={dataList || []}
          columns={activeTab === 'toxic' ? ToxicColumns : activeTab === 'referring' ? DomainColumns : columns}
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
                          initialHiddenColumns={['last_seen', 'item_type']}
                        />
                      </Dropdown.Menu>
                    </Dropdown>
                    <button className='btn btn-primary btn-sm' onClick={() => { setShowFilter(!showFilter); setMainFilter({}) }}><i className="ri-filter-fill font-size-14 me-1"></i>Filter</button>
                    <ExportDisavowData
                      csvdata={dataList}
                      showExport={showExport}
                      setShowExport={setShowExport}
                      page_name='backlink_page'
                      txtFile={true}
                    />
                  </div>
                </div>
                <div className="gtable backlink-table-list">
                  <CustomTable
                    {...props.baseProps}
                    defaultSorted={defaultSorted}
                    pagination={dataList?.length > 10 ? pagination : ''}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>}
    </>
  )
}

export default BacklinkTableList
