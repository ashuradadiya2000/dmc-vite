import CustomTable from '../../../components/table';
import { Link, useNavigate } from 'react-router-dom';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { errorToast, formatMoney, isArrayValid } from '../../../helper';
import ExportActiveClient from '../../../components/export-dashboard/active-client';
import IpAddressRow from './ip-address-row';
import { Dropdown } from 'react-bootstrap';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import ExportPendingClient from '../../../components/export-dashboard/pending-client';
import useMediaQuery from '../../../helper/useMediaQuery';
import StatusRow from './status-row';
import { DashboardColumns } from '../../../services/common';
import DashboardCustomToggleList from './dashboard-custom-toggle-list';
import { useSelector } from 'react-redux';
import getSymbolFromCurrency from 'currency-symbol-map';

const ActiveTable = ({ data, country, handleDeleteShow, loading, setActiveClient, activeClient, setSelectClient, selectClient, setSelected, selected, setSortValue, setColumnValue, setCheckedAll, checkedAll, handleSubscriptionsShow, activeTab, columnsList, setToggles, toggles, fetchClient }) => {
  const isMobile = useMediaQuery(1200);
  const navigate = useNavigate();
  const storedArrayList = localStorage.getItem(`${activeTab || "client"}_table`);
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);
  const locationCurrency = ipLocationInfo && ipLocationInfo?.currency?.toLowerCase()

  const handleShowUpdate = (id, fullName) => {
    navigate(`/transaction-history/${id}/${btoa(fullName)}`)
  };

  const filterClientData = activeTab === 'pending' ? data?.data : isArrayValid(data?.data)?.map((item) => {
    const extractPlanDetails = (planKey) => {
      const plan = item?.user_sub_details?.find(
        (sub) => sub?.sub_category?.default_name === planKey
      );
      return {
        ...plan
      };
    };

    const seoPlan = extractPlanDetails('seo');
    const socialPlan = extractPlanDetails('social_and_ads');
    const digitalPlan = extractPlanDetails('digital');
    return {
      ...item,
      // SEO Plan Details
      seo_cat_id: seoPlan.sub_cat_id ?? null,
      seo_plan: seoPlan.sub_name ?? null,
      seo_price: seoPlan.amount ?? null,
      seo_is_free: seoPlan.is_free ?? null,
      seo_purchase_date: seoPlan.sub_purchase_date ?? null,
      seo_expiry_date: seoPlan.sub_expiry_date ?? null,
      seo_is_active: seoPlan.is_active ?? null,

      // Social & Ads Plan Detail ?? nulls
      social_ads_cat_id: socialPlan.sub_cat_id ?? null,
      social_ads_plan: socialPlan.sub_name ?? null,
      social_ads_is_free: socialPlan.is_free ?? null,
      social_ads_price: socialPlan.amount ?? null,
      social_ads_purchase_date: socialPlan.sub_purchase_date ?? null,
      social_ads_expiry_date: socialPlan.sub_expiry_date ?? null,
      social_ads_is_active: socialPlan.is_active ?? null,

      // Digital Plan Detail ?? nulls
      digital_cat_id: digitalPlan.sub_cat_id ?? null,
      digital_plan: digitalPlan.sub_name ?? null,
      digital_is_free: digitalPlan.is_free ?? null,
      digital_price: digitalPlan.amount ?? null,
      digital_purchase_date: digitalPlan.sub_purchase_date ?? null,
      digital_expiry_date: digitalPlan.sub_expiry_date ?? null,
      digital_is_active: digitalPlan.is_active ?? null,
    };
  });

  const columns = [
    {
      dataField: 'first_name',
      text: 'first Name',
      sort: true,
      classes: "ps-3",
      headerClasses: "ps-3",
      hidden: !toggles?.first_name,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        let fullName = item?.first_name + ' ' + item?.last_name
        return (
          <span className="client-name" onClick={() => handleShowUpdate(item?.id, fullName)}>
            {item?.first_name}
          </span>
        );
      },
    },
    {
      dataField: 'email',
      text: 'Email ID',
      sort: true,
      hidden: !toggles?.email,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        return (
          <>
            <Link to={`mailto:${item?.email}`}>{item?.email}</Link>
          </>
        );
      },
    },
    {
      dataField: 'phone',
      text: 'Phone',
      hidden: !toggles?.phone,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.phone ? (<span> {item?.phone_code ? item?.phone_code?.startsWith("+") ? item?.phone_code : `+${item?.phone_code}` : ''} {item?.phone} </span>) : ('-')}
          </>
        );
      },
    },
    {
      dataField: 'signup_ip',
      text: 'IP address',
      hidden: !toggles?.signup_ip,
      formatter: (_, item) => {
        return (
          <>
            <IpAddressRow item={item} />
          </>
        );
      },
    },
    {
      dataField: 'projects_count',
      text: 'Projects',
      sort: true,
      hidden: !toggles?.projects_count,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.projects_count ? item?.projects_count : '-'}
          </>
        );
      },
    },
    {
      dataField: 'keyword_count',
      text: 'Keywords',
      sort: true,
      hidden: !toggles?.keyword_count,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.keyword_count ? item?.keyword_count : '-'}
          </>
        );
      },
    },
    {
      dataField: 'audit_count',
      text: 'Audit Limit',
      hidden: !toggles?.audit_count,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.audit_count ? item?.audit_count : 0}
          </>
        );
      },
    },
    {
      dataField: 'backlink_count',
      text: 'Backlink Limit',
      hidden: !toggles?.backlink_count,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.backlink_count ? item?.backlink_count : 0}
          </>
        );
      },
    },
    {
      dataField: 'seo_plan',
      text: 'SEO Plan',
      hidden: !toggles?.seo_plan,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.seo_plan ? item?.seo_plan : '-'}
          </>
        );
      },
    },
    {
      dataField: 'social_ads_plan',
      text: 'Social and Ads Plan',
      hidden: !toggles?.social_ads_plan,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.social_ads_plan ? item?.social_ads_plan : '-'}
          </>
        );
      },
    },
    {
      dataField: 'digital_plan',
      text: 'Digital Plan',
      hidden: !toggles?.digital_plan,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.digital_plan ? item?.digital_plan : '-'}
          </>
        );
      },
    },
    {
      text: 'SEO Plan Price',
      dataField: 'seo_price',
      hidden: !toggles?.seo_price,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <> {item?.seo_cat_id ? <>{getSymbolFromCurrency(locationCurrency)}{item?.seo_price ? formatMoney(item?.seo_price) : 0}</> : '-'}</>
        );
      },
    },
    {
      dataField: 'social_ads_price',
      text: 'Social and Ads Plan Price',
      hidden: !toggles?.social_ads_price,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.social_ads_cat_id ? <>{getSymbolFromCurrency(locationCurrency)}{item?.social_ads_price ? formatMoney(item?.social_ads_price) : 0}</> : '-'}</>
        );
      },
    },
    {
      dataField: 'digital_price',
      text: 'Digital Plan Price',
      hidden: !toggles?.digital_price,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.digital_cat_id ? <>{getSymbolFromCurrency(locationCurrency)}{item?.digital_price ? formatMoney(item?.digital_price) : 0}</> : '-'}</>
        );
      },
    },
    {
      dataField: 'seo_purchase_date',
      text: 'SEO Plan Pur. date',
      hidden: !toggles?.seo_purchase_date,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.seo_is_free === 1 ? '-' : item?.seo_purchase_date ? moment(item?.seo_purchase_date).format("DD MMM YYYY") : '-'}
          </>
        );
      },
    },
    {
      dataField: 'social_ads_purchase_date',
      text: 'Social and Ads Plan Pur. date',
      hidden: !toggles?.social_ads_purchase_date,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.social_ads_is_free === 1 ? '-' : item?.social_ads_purchase_date ? moment(item?.social_ads_purchase_date).format("DD MMM YYYY") : '-'}
          </>
        );
      },
    },
    {
      dataField: 'digital_purchase_date',
      text: 'Digital Plan Pur. date',
      hidden: !toggles?.digital_purchase_date,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.digital_is_free === 1 ? '-' : item?.digital_purchase_date ? moment(item?.digital_purchase_date).format("DD MMM YYYY") : '-'}
          </>
        );
      },
    },
    {
      dataField: 'seo_expiry_date',
      text: 'SEO Plan exp. date',
      hidden: !toggles?.seo_expiry_date,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.seo_expiry_date ? moment(item?.seo_expiry_date).format("DD MMM YYYY") : '-'}
          </>
        );
      },
    },
    {
      dataField: 'social_ads_expiry_date',
      text: 'Social and Ads exp. date',
      hidden: !toggles?.social_ads_expiry_date,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.social_ads_expiry_date ? moment(item?.social_ads_expiry_date).format("DD MMM YYYY") : '-'}
          </>
        );
      },
    },
    {
      dataField: 'digital_expiry_date',
      text: 'Digital Plan exp. date',
      hidden: !toggles?.digital_expiry_date,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.digital_expiry_date ? moment(item?.digital_expiry_date).format("DD MMM YYYY") : '-'}
          </>
        );
      },
    },
    {
      dataField: 'seo_is_active',
      text: 'SEO Plan Status',
      hidden: !toggles?.seo_is_active,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            <span className={item?.seo_is_active == 1 ? 'is-status-active' : 'is-status-deactive'}>
              {item?.seo_is_active == 1 ? 'Active' : 'Deactive'}
            </span>
          </>
        );
      },
    },
    {
      dataField: 'social_ads_is_active',
      text: 'Social and Ads Plan Status',
      hidden: !toggles?.social_ads_is_active,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            <span className={item?.social_ads_is_active == 1 ? 'is-status-active' : 'is-status-deactive'}>
              {item?.social_ads_is_active == 1 ? 'Active' : 'Deactive'}
            </span>
          </>
        );
      },
    },
    {
      dataField: 'digital_is_active',
      text: 'Digital Plan Status',
      hidden: !toggles?.digital_is_active,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            <span className={item?.digital_is_active == 1 ? 'is-status-active' : 'is-status-deactive'}>
              {item?.digital_is_active == 1 ? 'Active' : 'Deactive'}
            </span>
          </>
        );
      },
    },
    {
      dataField: 'country_id',
      text: 'Country',
      hidden: !toggles?.country_id,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return <>{country?.find((el) => el?.id == item?.country_id)?.name ?? '-'}</>;
      },
    },
    {
      dataField: 'created_at',
      text: 'Signup Date',
      sort: true,
      hidden: !toggles?.created_at,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.created_at ? <>{moment(item?.created_at).format("DD/MM/YYYY")}</> : '-'}
          </>
        );
      },
    },
    {
      dataField: 'is_active',
      text: 'Status',
      hidden: !toggles?.is_active,
      formatter: (_, item) => {
        return (
          <>
            <StatusRow
              item={item}
              fetchClient={fetchClient}
            />
          </>
        );
      },
    },
    {
      text: 'Action',
      dataField: 'id',
      hidden: !toggles?.id,
      formatter: (_, item) => {
        return (
          <>
            <button className="text-danger p-1 d-flex" onClick={() => handleDeleteShow(item?.id)} title="Delete" style={{ border: 0 }}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </>
        );
      },
    },
  ];

  const pendingColumns = [
    {
      dataField: 'first_name',
      text: 'first Name',
      sort: true,
      hidden: parsedArrayList?.first_name === true ? true : false,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        return (
          <span className="client-name">
            {item?.first_name}
          </span>
        );
      },
    },
    {
      dataField: 'email',
      text: 'Email ID',
      sort: true,
      hidden: parsedArrayList?.email === true ? true : false,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        return (
          <>
            <Link to={`mailto:${item?.email}`}>{item?.email}</Link>
          </>
        );
      },
    },
    {
      dataField: 'phone',
      text: 'Phone',
      hidden: parsedArrayList?.phone === true ? true : false,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.phone ? (<span> {item?.phone_code ? item?.phone_code : ''} {item?.phone} </span>) : ('-')}
          </>
        );
      },
    },
    {
      dataField: 'signup_ip',
      text: 'IP address',
      hidden: parsedArrayList?.signup_ip === false ? false : true,
      formatter: (_, item) => {
        return (
          <>
            <IpAddressRow item={item} />
          </>
        );
      },
    },
    {
      dataField: 'profile_url',
      text: 'Logo',
      hidden: parsedArrayList?.profile_url === true ? true : false,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.profile_url ? <img src={item?.profile_url} alt="logo" className="gtl" /> : '-'}
          </>
        );
      },
    },
    {
      dataField: 'country_id',
      text: 'Country',
      hidden: parsedArrayList?.country_id === true ? true : false,
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return <>{country?.find((el) => el?.id == item?.country_id)?.name ?? '-'}</>;
      },
    },
    {
      dataField: 'created_at',
      text: 'Signup Date',
      sort: true,
      hidden: parsedArrayList?.created_at === true ? true : false,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.created_at ? <>{moment(item?.created_at).format("DD/MM/YYYY")}</> : '-'}
          </>
        );
      },
    },
    {
      text: 'Action',
      dataField: 'id',
      hidden: parsedArrayList?.id === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <button className="text-danger p-1 d-flex" onClick={() => handleDeleteShow(item?.id)} title="Delete" style={{ border: 0 }}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </>
        );
      },
    },
  ];

  const handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      if (activeClient && activeClient?.length > 0) {
        setActiveClient([...activeClient, row]);
        setSelected([...selected, row?.id])
      } else {
        setSelected([row?.id])
        setActiveClient([row]);
      }
      if (!selectClient.includes(row?.id)) {
        setSelectClient([...selectClient, row?.id])
      }
    } else {
      setSelectClient(selectClient?.filter((j) => j != row?.id));
      setActiveClient(activeClient?.filter((x) => x.id !== row?.id));
      setSelected(selected.filter((x) => x !== row.id))
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    const ids = rows;
    setCheckedAll(isSelect)
    if (isSelect && ids?.length > 0) {
      const all = ids?.map((el) => el?.id);
      setSelected(all);
      setActiveClient(ids);
      setSelectClient(ids?.map((el) => el?.id))
    } else {
      setSelected([]);
      setActiveClient([]);
      setSelectClient([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    // clickToSelect: true,
    selected: selected,
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };

  const handleColumnToggle = async (dataField, hidden) => {
    try {
      if (dataField) {
        const payload = {
          column_key: dataField,
          is_visible: hidden
        };
        const { data, status } = await DashboardColumns(payload);
        if (status === 200) {
          // setColumnsList(data?.data);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };
  return (
    <>
      {toggles && Object.keys(toggles)?.length > 0 && (
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={filterClientData || []}
          columns={activeTab === 'pending' ? pendingColumns : columns}
          search
          columnToggle
        >
          {
            props => (
              <>
                <div className='title-list-block card-title-list'>
                  <h5 className='text-capitalize mb-0 flex-grow-1'>User Details</h5>
                  {isMobile && <>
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
                  <Dropdown className="status-dropdown text-end" autoClose="outside">
                    <Dropdown.Toggle id={`${activeTab}_dropdown`} className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                    <Dropdown.Menu className='analytics-dropdown-menu'>
                      {activeTab === 'pending' ?
                        <CustomToggleList
                          {...props.columnToggleProps}
                          tableId={`${activeTab || 'client'}_table`}
                          initialHiddenColumns={['signup_ip']}
                        />
                        :
                        <DashboardCustomToggleList
                          tableId={`${activeTab || "client"}_table`}
                          maindata={columnsList}
                          onColumnToggle={(colKey, isVisible) => {
                            parsedArrayList[colKey] = isVisible;
                            localStorage.setItem(`${activeTab || "client"}_table`, JSON.stringify(parsedArrayList));
                            setToggles({ ...parsedArrayList });
                            handleColumnToggle(colKey, isVisible);
                          }}
                          superAdmin={activeTab !== "pending"}
                        />
                      }

                    </Dropdown.Menu>
                  </Dropdown>
                </div>
                <div className="gtable card-table-block">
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
      )}
    </>
  );
};

export default ActiveTable;
