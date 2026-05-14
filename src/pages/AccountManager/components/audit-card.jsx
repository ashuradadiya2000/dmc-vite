import { useEffect, useState } from "react";
import { ProjectProgressCard } from "../data";
import CustomTable from "../../../components/table";
import { CommonSearchBar, errorToast, formatMoney, getPagination, LoadingMessage, UrlTooltip } from "../../../helper";
import TablePagination from "../../../components/table/table-pagination";
import { GetTeamAudit } from "../../../services/manager-dashboard";
import { Dropdown, Modal } from "react-bootstrap";
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { ColoumnsIcon } from "../../../components/icons/icons";
import CustomToggleList from "../../../components/table/custom-toggle-list";

const AuditCard = ({ dateList, selectedTeam }) => {
  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [auditModal, setAuditModal] = useState(false);
  const [selectItem, setSelectItem] = useState([]);
  const localStorageKey = selectItem?.label?.toLowerCase();
  const storedArrayList = localStorage.getItem(`card_${localStorageKey}`);
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleAuditModalClose = () => {
    setAuditModal(false);
  }
  const handleAuditModalShow = (item) => {
    if (item?.data?.length > 0) {
      setSelectItem(item)
      setAuditModal(true);
    }
  }

  useEffect(() => {
    if (dateList && selectedTeam?.id) {
      GetTeamAuditList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, selectedTeam]);

  const GetTeamAuditList = async () => {
    setDataList([])
    try {
      setLoading(true);
      const { data, status } = await GetTeamAudit(selectedTeam?.id);
      if (status === 200) {
        const arrList = {
          ...data?.data,
          projects: [
            ...(data?.data?.crawled ?? []),
            ...(data?.data?.reCrawling ?? []),
            ...(data?.data?.crawling ?? []),
            ...(data?.data?.pending ?? []),
          ],
        };
        setDataList(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const columns = [
    {
      dataField: "url",
      text: "website",
      hidden: parsedArrayList?.url === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <UrlTooltip value={item?.url} title={item?.title} />
          </>
        );
      },
    },
    {
      dataField: "total_errors",
      text: "Error",
      hidden: parsedArrayList?.total_errors === true ? true : false,
      headerStyle: () => {
        return { minWidth: '120px' };
      },
      formatter: (_, item) => <span style={{ "--color": "#EA544D" }}>{item?.total_errors ? formatMoney(item?.total_errors) : 0}</span>,
    },
    {
      dataField: "total_warnings",
      text: "Warning",
      hidden: parsedArrayList?.total_warnings === true ? true : false,
      headerStyle: () => {
        return { minWidth: '120px' };
      },
      formatter: (_, item) => <span style={{ "--color": "#FF9B31" }}>{item?.total_warnings ? formatMoney(item?.total_warnings) : 0}</span>,
    },
    {
      dataField: "total_notice",
      text: "Notices",
      hidden: parsedArrayList?.total_notice === true ? true : false,
      headerStyle: () => {
        return { minWidth: '120px' };
      },
      formatter: (_, item) => <span style={{ "--color": "#6B7982" }}>{item?.total_notice ? formatMoney(item?.total_notice) : 0}</span>,
    },
  ];

  const tableId = 'website_audit';
  const { pagination } = TablePagination(dataList?.projects, tableId, 10);

  return (
    <>
      <div className='card card-body audit-chat-card'>
        {loading ? <LoadingMessage /> : <>
          <div className='card-title-block'>
            <h6><img src={require("../../../assets/images/manager-dashboard/website-audit.png")} />Website Audit</h6>
          </div>
          <div className="row g-3">
            <div className="col-md-6">
              <ProjectProgressCard
                title="Total Projects"
                totalCount={(dataList?.crawled?.length ?? 0) + (dataList?.crawling?.length ?? 0) + (dataList?.pending?.length ?? 0) + (dataList?.reCrawling?.length ?? 0)}
                legendTitle="Website Audit Status"
                progressData={[
                  { label: 'Crawled', value: dataList?.crawled?.length ?? 0, color: '#81dfa2', data: dataList?.crawled },
                  { label: 'Crawling', value: dataList?.crawling?.length ?? 0, color: '#7B11A2', data: dataList?.crawling },
                  { label: 'Pending', value: dataList?.pending?.length ?? 0, color: '#9C9C9C', data: dataList?.pending },
                  { label: 'Recrawling', value: dataList?.reCrawling?.length ?? 0, color: '#ffc107', data: dataList?.reCrawling },
                ]}
                handleShow={handleAuditModalShow}
              />
            </div>
            <div className="col-md-6">
              <div className="card-table-block manager-card-table sm-table-scroll">
                <CustomTable
                  bootstrap4
                  keyField="id"
                  data={dataList?.projects || []}
                  columns={columns}
                  pagination={getPagination(dataList?.projects, pagination)}
                  loading={loading}
                />
              </div>
            </div>
          </div>
        </>}
      </div>
      <Modal backdrop="static" keyboard={false} className="agency-overview-modal" size={'xl'} show={auditModal} onHide={handleAuditModalClose} centered>
        <div className='modal-body agency-dashboard-overview'>
          <ToolkitProvider
            bootstrap4
            keyField="id"
            data={selectItem?.data || []}
            columns={columns}
            search
            columnToggle
          >
            {
              props => (
                <>
                  <div className='title-list-block flex-wrap'>
                    <h5 className='mb-0'>
                      {selectItem?.label ?? ''} Projects
                      <span className="total-count-value" style={{ "--bgcolor": selectItem?.color + '1a', "--color": selectItem?.color }}>
                        Total {selectItem?.data?.length || 0} Projects
                      </span>
                    </h5>
                    {selectItem?.data?.length > 0 ? <Dropdown className="status-dropdown text-end" autoClose="outside" >
                      <Dropdown.Toggle id="projects-analytics-dropdown" className='btn-sm btn-purple-outline'> Columns <ColoumnsIcon /></Dropdown.Toggle>
                      <Dropdown.Menu className="analytics-dropdown-menu">
                        <CustomToggleList
                          {...props.columnToggleProps}
                          tableId={`card_${localStorageKey}`}
                          initialHiddenColumns={[]}
                        />
                      </Dropdown.Menu>
                    </Dropdown> : ''}
                    <CommonSearchBar searchProps={props.searchProps} className="ms-auto" />
                    <button type="button" className="modal-btn-close" onClick={handleAuditModalClose}><i className="ri-close-line"></i></button>
                  </div>
                  <div className="card-table-block">
                    <CustomTable
                      {...props.baseProps}
                      pagination={getPagination(selectItem?.data, pagination)}
                    />
                  </div>
                </>
              )
            }
          </ToolkitProvider>
        </div>
      </Modal>
    </>
  )
}

export default AuditCard
