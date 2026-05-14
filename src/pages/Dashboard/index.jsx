import { useEffect, useRef, useState } from 'react';
import Login from '../auth/login';
import { useSelector } from 'react-redux';
import { clientDelete, getAllClient, getAllCountryList, GetDashboardColumns } from '../../services/common';
import { toast } from 'react-toastify';
import { CheckSubscription, errorToast, isArrayValid } from '../../helper';
import ActiveTable from './components/active-table';
import { Modal, Nav, Spinner, Tab } from 'react-bootstrap';
import ClientStatus from './components/client-status';
import { useDebounce } from '../../components/debounce';
import CustomPagination from '../../components/custom-pagination';
import AssignplanModal from './assignplan-modal';
import DeleteModal from '../../components/common-modal/delete-modal';
import { Link } from 'react-router-dom';
import PaymentActivityChart from './components/payment-activity-chart';
import SaleRevenue from './components/sale-revenue';
import ExportPendingClient from '../../components/export-dashboard/pending-client';
import ExportActiveClient from '../../components/export-dashboard/active-client';
import useMediaQuery from '../../helper/useMediaQuery';

export default function Dashboard() {
  const isMobile = useMediaQuery(1200);
  const [client, setClient] = useState([]);
  const [activeClient, setActiveClient] = useState([]);
  const [country, setCountry] = useState([]);
  const { varified, expired } = CheckSubscription();
  const { islogged } = useSelector((state) => state?.user);
  const [showClientId, setShowClientId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [clientModalDelete, setClientModalDelete] = useState(false);
  const [searchValue, setSearchValue] = useState(null);
  const [rowParPage, setRowParPage] = useState(localStorage.getItem('dashboard_page'));
  const [parPage, setParPage] = useState(localStorage.getItem('per_page'));
  const handleDeleteClose = () => setClientModalDelete(false);
  const [activeTab, setActiveTab] = useState("active");
  const [selectClient, setSelectClient] = useState([]);
  const [sortValue, setSortValue] = useState('desc');
  const [columnValue, setColumnValue] = useState('created_at');
  const [showSubscriptions, setShowSubscriptions] = useState(false);
  const [deleteloading, setDeleteLoading] = useState(false);
  const menu_item = localStorage.getItem('menu_item');
  const [checkedAll, setCheckedAll] = useState(false);
  const [columnsList, setColumnsList] = useState([]);
  const [selected, setSelected] = useState([]);

  const handleDeleteShow = (id) => {
    setShowClientId(id);
    setClientModalDelete(true)
  };

  const handleSubscriptionsClose = () => setShowSubscriptions(false);
  const handleSubscriptionsShow = () => setShowSubscriptions(true);

  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      handleSearchProject(searchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  useEffect(() => {
    if (expired && varified) {
      GetColumnsList();
      fetchClient();
      localStorage.setItem('per_page', "1");
      localStorage.setItem('dashboard_page', rowParPage ?? "10");
      localStorage.setItem('client_name', "active");
      if (!menu_item) {
        localStorage.setItem("menu_item", 'detail');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified]);

  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (columnValue && sortValue) {
      handleSorting();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortValue, columnValue]);

  const fetchClient = async () => {
    await getAllCountries();
    try {
      setLoading(true);
      const { data, status } = await getAllClient(rowParPage ?? "10", "", "", columnValue, sortValue);
      if (status === 200) {
        setClient(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleChangePage = async (label) => {
    setClient([]);
    setSearchValue([]);
    localStorage.setItem('per_page', label)
    try {
      setLoading(true);
      setParPage(label)
      if (label) {
        const { status, data } = await getAllClient(rowParPage ?? "10", "", label ?? parPage, columnValue, sortValue);
        if (status === 200) {
          setClient(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  const handleSearchProject = async (e) => {
    try {
      if (e?.length > 0) {
        setSearchValue(e);
        const { status, data } = await getAllClient(rowParPage ?? "10", e, "", columnValue, sortValue);
        if (status === 200) {
          setClient(data?.data);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  }

  const handleSearchChange = (e) => {
    if (!e.target.value) {
      fetchClient();
    }
    setSearchValue(e.target.value);
  };

  const handleShowRowParPage = async (val) => {
    setClient([]);
    setSearchValue([]);
    localStorage.setItem('dashboard_page', val);
    try {
      setLoading(true);
      setRowParPage(val);
      const { data, status } = await getAllClient(val, searchValue, "", columnValue, sortValue)
      if (status === 200) {
        setClient(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }

  const onChangeTab = (e) => {
    setClient([]);
    setActiveTab(e);
    setSearchValue(null);
    localStorage.setItem('per_page', "1");
    handleChangePage(localStorage.getItem('per_page'));
    localStorage.setItem('client_name', e);
    if (selectClient?.length > 0) {
      document.querySelector('.selection-cell-header').click();
    }
    setSelected([]);
  }

  const handleSorting = async () => {
    setClient([]);
    try {
      setLoading(true);
      const { status, data } = await getAllClient(rowParPage ?? "10", "", "", columnValue, sortValue);
      if (status === 200) {
        setClient(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  const getAllCountries = async () => {
    try {
      const { data, status } = await getAllCountryList();
      if (status === 200) {
        setCountry(data?.data?.countries);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handleDeleteClient = async () => {
    setSearchValue([]);
    try {
      setDeleteLoading(true);
      const { data, status } = await clientDelete(showClientId);
      if (status === 200) {
        toast.success(data?.message);
        await fetchClient();
        setClientModalDelete(false)
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      errorToast(error);
    }
  }

  const PaginationFooter = ({ rowParPage, handleShowRowParPage, data, handleChangePage }) => (
    <div className='row g-3 align-items-center mt-1'>
      <div className='col-md-6'>
        <div className='show-pagination-block'>
          <select className="form-control form-select" value={rowParPage} onChange={(e) => handleShowRowParPage(e.target.value)} >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
            <option value="0">Show All</option>
          </select>
        </div>
      </div>
      <div className='col-md-6'>
        <CustomPagination data={data} handleChangePage={handleChangePage} />
      </div>
    </div>
  );

  const tabConfig = [
    {
      key: 'active',
      title: 'Active Client',
      data: client?.activeUsers,
    },
    {
      key: 'deactive',
      title: 'Deactive Client',
      data: client?.deactivatedUsers,
    },
    {
      key: 'pending',
      title: 'Pending Client',
      data: client?.pendingUsers,
    },
  ];

  const tableId = `${activeTab ?? 'client'}_table`;
  const [toggles, setToggles] = useState("");

  const GetColumnsList = async () => {
    try {
      const { data, status } = await GetDashboardColumns();
      if (status === 200) {
        if (data?.data?.length > 0) {
          setColumnsList(data?.data);
          const outputdata = data?.data?.reduce((acc, item) => {
            acc[item.column_key] = item.is_visible;
            return acc;
          }, {});
          localStorage.setItem(`${tableId}`, JSON.stringify(outputdata));
          setToggles(outputdata);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const tableProps = { country, handleDeleteShow, loading, setActiveClient, activeClient, setSelectClient, selectClient, setSelected, selected, setSortValue, setColumnValue, setCheckedAll, checkedAll, handleSubscriptionsShow, activeTab, columnsList, setToggles, toggles };

  return (
    <>
      {islogged ? (
        <>
          <h4 className="page-main-title">Overview</h4>
          <div className="breadcrumb">
            <li><Link to="/">Dashboard</Link></li>
            <li>Overview</li>
          </div>
          <div className='client-status mb-5'>
            <ClientStatus />
          </div>
          <PaymentActivityChart />
          <SaleRevenue />
          <div className='dashboard-table-block'>
            <Tab.Container defaultActiveKey={activeTab} activeKey={activeTab} onSelect={onChangeTab}>
              <div className='title-list-block card-title-list flex-wrap'>
                <Nav variant="pills" className='nav-tabs-custom-1'>
                  {isArrayValid(tabConfig)?.map(({ key, title }) => (
                    <Nav.Item>
                      <Nav.Link eventKey={key}>{title}</Nav.Link>
                    </Nav.Item>
                  ))}
                </Nav>
                <div className='searchbar-block'>
                  <input
                    type='search'
                    className="form-control"
                    placeholder="Search..."
                    value={searchValue ?? ''}
                    onChange={handleSearchChange}
                  />
                </div>
                {!isMobile && <>
                  {activeTab === 'pending' ? <ExportPendingClient
                    csvdata={activeClient}
                    defaultData={activeClient}
                    checkedAll={checkedAll}
                    selectClient={selectClient}
                  /> : <ExportActiveClient
                    csvdata={activeClient}
                    defaultData={activeClient}
                    checkedAll={checkedAll}
                    selectClient={selectClient}
                  />}

                  <button type="button" onClick={handleSubscriptionsShow} className="btn btn-primary btn-sm">Assign Plan</button>
                </>}
              </div>
              <Tab.Content>
                {isArrayValid(tabConfig)?.map(({ key, data }) => (
                  <Tab.Pane eventKey={key}>
                    <ActiveTable {...tableProps} data={data} fetchClient={fetchClient} />
                    <PaginationFooter
                      rowParPage={rowParPage}
                      handleShowRowParPage={handleShowRowParPage}
                      data={data}
                      handleChangePage={handleChangePage}
                    />
                  </Tab.Pane>
                ))}
              </Tab.Content>
            </Tab.Container>
          </div>
        </>
      ) : (
        <Login />
      )}
      <DeleteModal
        backdropClassName="backdrop-overly"
        show={clientModalDelete}
        onHide={handleDeleteClose}
        contentText="Client"
        btnComponent={<button type="button" onClick={handleDeleteClient} disabled={deleteloading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteloading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <Modal
        backdropClassName="backdrop-overly"
        className="delete-keyword-modal"
        show={showSubscriptions}
        onHide={handleSubscriptionsClose}
        size={'lg'}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Assign a Plan</h5>
            <button type="button" className="btn-close" onClick={handleSubscriptionsClose} ></button>
          </div>
          <AssignplanModal
            setShowSubscriptions={setShowSubscriptions}
          />
        </>
      </Modal>
    </>
  );
}
