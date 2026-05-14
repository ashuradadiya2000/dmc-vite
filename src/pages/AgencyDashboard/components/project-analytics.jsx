import { CustomChartSelectBox, groupByPeriod, mergeDataByPeriod, MultiSelectDropdown, periodDateList, ProjectHealthData, ProjectStatus, ProjectStatusList, RevenueStatus, } from "../defultdata";
import { useEffect, useState } from "react";
import { calculateSum, CrmSelectMenu, errorToast, formatCash, formatMoney, isArrayValid, LoadingMessage, } from "../../../helper";
import moment from "moment";
import { GetAgProjectAnalytic, GetProjectAnalytics } from "../../../services/agency-dashboard";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ProjectAnalyticsIcons } from "../../../components/icons/icons";
import { Modal } from "react-bootstrap";
import RecurringProjectsModal from "./recurring-projects-modal";
import { useLocation } from "react-router-dom";

const ProjectAnalytics = ({ handleNavigation }) => {
  const [selectProjectStatus, setSelectProjectStatus] = useState(ProjectStatusList[0]);
  const [loading, setLoading] = useState(false);
  const [analyticsAllData, setAnalyticsAllData] = useState([]);
  const [allData, setAllData] = useState([]);
  const [selectStatus, setSelectStatus] = useState([]);
  const [selectServices, setSelectServices] = useState([]);
  const [selectTeams, setSelectTeams] = useState([]);
  const [selectHealth, setSelectHealth] = useState([]);
  const [selectDateRange, setSelectDateRange] = useState(periodDateList?.length > 0 ? periodDateList[2] : []);
  const location = useLocation();
  const search = new URLSearchParams(location.search);

  useEffect(() => {
    if (selectDateRange) {
      AgProjectAnalytic(selectDateRange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectDateRange]);

  useEffect(() => {
    if (search.get('checkagoverview') === '1') {
      setTimeout(() => {
        AgProjectAnalytic(selectDateRange);
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const AgProjectAnalytic = async (dateRange) => {
    try {
      setLoading(true);
      if (dateRange?.startDate && dateRange?.endDate) {
        const { data, status } = await GetAgProjectAnalytic(moment(dateRange?.startDate)?.format('YYYY-MM-DD'), moment(dateRange?.endDate)?.format('YYYY-MM-DD'));
        if (status === 200) {
          const dataList = Object.values(groupByPeriod(data?.data)).flat();
          setAnalyticsAllData(dataList);
          const arrData = data?.data && Object.values(data?.data).flat();
          setAllData(arrData);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const serviceOptions = allData?.length > 0 ? [
    { label: "All", value: "all" },
    ...Array.from(new Set(allData?.map(item => item?.service)))?.map(service => ({
      label: service?.replace(/_/g, " ").toUpperCase(),
      value: service
    }))
  ] : [];

  const teamOptions = allData?.length > 0 ? [
    { label: "All", value: "all", id: "all" },
    ...Array.from(new Map(allData.map((item) => [item?.id, { label: item?.name, value: item?.name, id: item?.id }])).values()
    ),
  ] : [];

  useEffect(() => {
    let filtered = [...allData];

    // Filter by teams if selected
    if (selectTeams?.length && !selectTeams?.includes("all")) {
      filtered = filtered?.filter((el) => selectTeams?.includes(el?.name));
    }

    // Filter by health status if selected
    if (selectHealth?.length && !selectHealth?.includes("all")) {
      filtered = filtered?.filter((el) =>
        selectHealth.includes(el?.atRiskProject > 0 ? "at_risk" : "on_track")
      );
    }

    // Filter by services (always apply this last to ensure only selected services remain)
    if (selectServices?.length && !selectServices?.includes("all")) {
      filtered = filtered?.filter((el) => selectServices?.includes(el?.service));
    }

    // Merge by period after all filtering
    filtered = mergeDataByPeriod(filtered, "period");

    setAnalyticsAllData(filtered);
  }, [selectServices, selectTeams, selectHealth]);

  const selectedData = {
    'projects': ProjectStatus,
    'revenue': RevenueStatus,
  }

  const currentStatusKey = selectProjectStatus?.value;
  const selectedList = selectedData?.[currentStatusKey] ?? [];

  const totalProject = allData?.length > 0 ? Object.values(allData.reduce((acc, item) => { acc[item.project_id] = item; return acc; }, {})) : [];

  const totalMonthlyRevenue = calculateSum(allData?.map(el => el?.monthlyRecRevenue ?? 0));
  const totalNewRevenue = calculateSum(allData?.map(el => el?.newRevenue ?? 0));
  const totalRevenue = totalMonthlyRevenue + totalNewRevenue

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const dataStatus = calculateSum((payload ?? []).map((el) => el?.value));
      if (dataStatus > 0) {
        return (
          <div className="custom-apaxchart-tooltip">
            <div className="apexcharts-tooltip-title">
              {moment(payload[0]?.payload?.period)?.format("MMM YYYY")}
            </div>
            {isArrayValid(payload)?.map((item, i) => {
              const labelObj = (selectedList ?? []).find((el) => el?.value !== "all" && el?.value === item?.name);
              return (
                item?.value > 0 && <div className="apexcharts-tooltip-series-group" key={i} >
                  <span className="apexcharts-tooltip-marker" style={{ "--bg-color": item?.color }} ></span>
                  <div className="apexcharts-tooltip-text">
                    <div className="apexcharts-tooltip-y-group">
                      <span className="apexcharts-tooltip-text-y-label">{labelObj?.label}: </span>
                      <span className="apexcharts-tooltip-text-y-value">{formatMoney(item?.value) ?? 0}</span>
                    </div>
                  </div>
                </div>
              );
            })
            }
          </div>
        );
      }
    }
    return null;
  };

  const [projectModal, setProjectModal] = useState(false);

  const [projectItems, setProjectItems] = useState([]);
  const [loadingModal, setLoadingModal] = useState(false);
  const [projectKey, setProjectKey] = useState("projects");
  const [projectkeys, setProjectkeys] = useState("");
  const [dateRangekeys, setDateRangekeys] = useState("");

  const handleModalClose = () => {
    setProjectModal(false);
  }

  const handleModalShow = (dateRange, key) => {
    setDateRangekeys(dateRange);
    setProjectkeys(key);
    setProjectItems([]);
    if (key) {
      GetAnalyticsProjectsList(dateRange, key);
    }
    setProjectModal(true);
  };

  const GetAnalyticsProjectsList = async (dateRange, statusKey) => {
    try {
      setLoadingModal(true);
      let payload = {
        datePeriod: dateRange,
        projectStatus: statusKey,
        services: selectServices?.includes("all") ? ['all'] : selectServices?.map((el) => el),
        teamIds: selectTeams?.includes("all") ? ['all'] : teamOptions?.filter((el) => selectTeams?.includes(el?.value))?.map((el) => el.id)
      };
      const { data, status } = await GetProjectAnalytics(payload);
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map((item, index) => ({
          index: index + 1,
          ...item
        }));
        setProjectItems(arrList);
      }
      setLoadingModal(false);
    } catch (error) {
      setLoadingModal(false);
      errorToast(error);
    }
  };

  return (
    <>
      <div className={`card card-body project-analytics-card`}>
        <div className='title-block'>
          <div className='icons'><ProjectAnalyticsIcons /></div><span className='icons-title text-capitalize'>{selectProjectStatus?.value} Analytics</span>
        </div>
        <div className="select-menu-group mb-4">
          <div className='title-block mb-0' style={{ '--bgcolor': selectProjectStatus?.color }}>
            {/* <div className='icons'>{selectProjectStatus?.icons}</div> */}
            <div>
              <span className='icons-title'>
                <CrmSelectMenu
                  customLabel={true}
                  customArrow={true}
                  customCss={true}
                  className="invoice-select-dropdown project-analytics-dropdown"
                  options={ProjectStatusList || []}
                  value={selectProjectStatus ?? ''}
                  onChange={(obj) => {
                    setSelectProjectStatus(obj);
                    setProjectKey(obj?.value);
                  }}
                  isSearchable={false}
                />
              </span>
              <div className="project-total-count">{selectProjectStatus?.value === 'projects' ? totalProject?.length > 0 && formatMoney(totalProject?.length) : totalRevenue ? <>₹ {formatMoney(totalRevenue)}</> : 0}</div>
            </div>
          </div>
          {selectProjectStatus?.value && (
            <MultiSelectDropdown
              options={selectedData[selectProjectStatus.value] || []}
              label={`${selectProjectStatus.label} Status`}
              id={`${selectProjectStatus.value}-status`}
              onChange={setSelectStatus}
              className="ms-auto"
            />
          )}

          {serviceOptions?.length > 0 ? <MultiSelectDropdown options={serviceOptions} label="Services" id="services" onChange={setSelectServices} /> : ''}

          {teamOptions?.length > 0 ? <MultiSelectDropdown options={teamOptions} id="team" label="Team" onChange={setSelectTeams} /> : ''}

          <MultiSelectDropdown options={ProjectHealthData} label="Project Health" id="project-health" onChange={setSelectHealth} />

          <CustomChartSelectBox
            options={periodDateList || []}
            value={selectDateRange ?? ''}
            onChange={(el) => setSelectDateRange(el)}
            placeholder="Select daterange"
          />
        </div>
        {loading ? <LoadingMessage className='page-loading' /> : analyticsAllData?.length === 0 ? <div className='page-loading'>No Data Found</div> : selectStatus?.length > 0 ?
          <div className="analytics-chart-wrapper">
            <ResponsiveContainer width="100%" height={291}>
              <BarChart
                data={analyticsAllData}
                margin={{
                  top: 0,
                  right: 0,
                  left: -15,
                  bottom: 0,
                }}
              >
                <CartesianGrid stroke="#e0e0e0" vertical={false} />
                <XAxis stroke="#e0e0e0" tick={{ fill: "#8d8d8d", fontSize: 12 }} tickLine={false} axisLine={false} dataKey="period" tickFormatter={(date) => moment(date).format("MMM YYYY")} />
                <YAxis stroke="#e0e0e0" tick={{ fill: "#8d8d8d", fontSize: 12 }} tickLine={false} axisLine={true} allowDecimals={false} tickFormatter={(value) => formatCash(value)} />
                <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                <Legend
                  formatter={(value) => {
                    const legendName = selectedData[selectProjectStatus.value]?.find((el) => el?.value === value);
                    return (
                      <span style={{ color: "#333", fontWeight: 500 }}>
                        {legendName?.label || value}
                      </span>
                    );
                  }}
                />
                {isArrayValid(selectedList)?.filter((el) => el?.value !== "all")?.map((item, index) => {
                  const hasNonZero = analyticsAllData?.some((el) => el[item?.value] > 0);
                  return (
                    selectStatus?.includes(item?.value) && hasNonZero && <Bar
                      key={index}
                      dataKey={item?.value}
                      fill={item?.color}
                      barSize={18}
                      onClick={(data) => {
                        handleModalShow(data?.period, item?.key);
                      }}
                    />
                  )
                })}
              </BarChart>
            </ResponsiveContainer>
          </div> : <div className='page-loading'>{analyticsAllData?.length > 0 ? 'No Data Found' : 'No Status Selected'}</div>}
      </div>
      <Modal scrollable={true} backdrop="static" keyboard={false} className="agency-overview-modal" size={'xl'} show={projectModal} onHide={handleModalClose} centered>
        <>
          <RecurringProjectsModal handleClose={handleModalClose} data={projectItems} loading={loadingModal} projectKey={projectKey} handleModalShow={handleModalShow} selectedCard={dateRangekeys} teamItem={projectkeys} handleNavigation={handleNavigation}/>
        </>
      </Modal>
    </>
  )
}

export default ProjectAnalytics
