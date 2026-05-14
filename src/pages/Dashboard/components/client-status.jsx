import React, { useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { CheckSubscription,isArrayValid } from '../../../helper';
import { GetStatus } from '../../../services/common';
import { UpDownIcon } from '../../../components/icons/icons';

const ClientStatus = () => {
  const { varified } = CheckSubscription();
  const [statusCount, setStatusCount] = useState([]);

  useEffect(() => {
    if (varified) {
      fetchStatus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [varified])

  const fetchStatus = async () => {
    try {
      const { data, status } = await GetStatus();
      if (status === 200) {
        setStatusCount(data?.data);
      }
    } catch (error) {
       
    }
  };
  const dashboardData = [
    { title: "Total Earnings", value: `₹${statusCount?.billingCosts?.total ?? "0"}`, icon: "earnings", growth: "8.5", color: "#433AE9", bgColor: "#EFF5FF" },
    { title: "Active Clients", value: statusCount?.activeClientCount ?? "0", icon: "active-clients", growth: "8.5", color: "#433AE9", bgColor: "#EFF5FF" },
    { title: "Free Signup", value: statusCount?.activeFreeClientCount ?? "0", icon: "free-signup", growth: "8.5", color: "#433AE9", bgColor: "#EFF5FF" },
    { title: "Paid Signup", value: statusCount?.activePaidClientCount ?? "0", icon: "paid-signup", growth: "8.5", color: "#433AE9", bgColor: "#EFF5FF" },
    { title: "Dataforseo", value: `₹${statusCount?.billingCosts?.dataforseo ?? "0"}`, icon: "dataforseo", growth: "8.5", color: "#E9A63A", bgColor: "#FFF8EF" },
    { title: "AWS Cost", value: `₹${statusCount?.billingCosts?.aws ?? "0"}`, icon: "aws", growth: "8.5", color: "#E9A63A", bgColor: "#FFF8EF" },
    { title: "Hosting Cost", value: `₹${statusCount?.billingCosts?.hosting_cost ?? "0"}`, icon: "hosting", growth: "8.5", color: "#E9A63A", bgColor: "#FFF8EF" },
    { title: "Employees Cost", value: `₹${statusCount?.billingCosts?.employee_cost ?? "0"}`, icon: "employees-cost", growth: "8.5", color: "#E9A63A", bgColor: "#FFF8EF" },
    { title: "Marketing Cost", value: `₹${statusCount?.billingCosts?.marketing_cost ?? "0"}`, icon: "marketing-cost", growth: "8.5", color: "#3AA3E9", bgColor: "#EFFDFF" },
    { title: "AI Earning", value: `₹${statusCount?.totalPlanAmount ?? "0"}`, icon: "ai-earning", growth: "8.5", color: "#3AA3E9", bgColor: "#EFFDFF" },
    { title: "AI Message", value: `₹${statusCount?.totalPlanMessageLimit ?? "0"}`, icon: "ai-message", growth: "8.5", color: "#3AA3E9", bgColor: "#EFFDFF" },
    { title: "Deactive Client", value: statusCount?.inactiveClientCount ?? "0", icon: "inactive-clients", growth: "8.5", color: "#3AA3E9", bgColor: "#EFFDFF" },
  ];

  return (
    <>
      <Row className='g-3 g-lg-4'>
        {/* <Col sm={6} md={4} xl={3}>
          <ClientStatusCard
            title="Active Clients"
            count={statusCount?.activeClientCount ?? "0"}
            iconSrc={ActiveClient}
            altText="Active Clients"
          />
        </Col>
        <Col sm={6} md={4} xl={3}>
          <ClientStatusCard
            title="Inactive Clients"
            count={statusCount?.inactiveClientCount ?? "0"}
            iconSrc={DeActiveClient}
            altText="Inactive Clients"
          />
        </Col>
        <Col sm={6} md={4} xl={3}>
          <ClientStatusCard
            title="Active Paid Clients"
            count={statusCount?.activePaidClientCount ?? "0"}
            iconSrc={PaidClient}
            altText="Active Paid Clients"
          />
        </Col>
        <Col sm={6} md={4} xl={3}>
          <ClientStatusCard
            title="Active Free Clients"
            count={statusCount?.activeFreeClientCount ?? "0"}
            iconSrc={FreeClient}
            altText="Active Free Clients"
          />
        </Col>
        <Col sm={6} md={4} xl={3}>
          <ClientStatusCard
            title="New Clients"
            count={statusCount?.newClientCount ?? "0"}
            iconSrc={NewClient}
            altText="New Clients"
            additionalText="last 30 days"
          />
        </Col>
        <Col sm={6} md={4} xl={3}>
          <ClientStatusCard
            title="New Inactive Clients"
            count={statusCount?.newInactiveClientCount ?? "0"}
            iconSrc={InactiveClient}
            altText="New Inactive Clients"
            additionalText="last 30 days"
          />
        </Col>
        <Col sm={6} md={4} xl={3}>
          <ClientStatusCard
            title="Active Clients Revenue"
            count={statusCount?.activeClientRevenue == 0
              ? `₹ ${statusCount?.activeClientRevenue}`
              : `₹ ${formatMoney(statusCount?.activeClientRevenue ?? "0")}`}
            iconSrc={RevenueClient}
            altText="Active Clients Revenue"
          />
        </Col>
        <Col sm={6} md={4} xl={3}>
          <ClientStatusCard
            title="New Clients Revenue"
            count={statusCount?.newClientRevenue == 0
              ? `₹ ${statusCount?.newClientRevenue}`
              : `₹ ${formatMoney(statusCount?.newClientRevenue ?? "0")}`}
            iconSrc={NewRevenueClient}
            altText="New Clients Revenue"
            additionalText="last 30 days"
          />
        </Col> */}
        {isArrayValid(dashboardData)?.map((item, index) => {
          return (
            <Col sm={6} lg={4} xxl={3} key={index}>
              <div className='card overview-cards' style={{ "--color": item?.color, "--bgcolor": item?.bgColor }}>
                <div className="card-body">
                  <div className='icons'>
                    <img src={require(`../../../assets/images/client-img/${item?.icon}.png`)} alt={item?.title} />
                  </div>
                  <div className='card-content'>
                    <h6>{item?.title}</h6>
                    <div className='title-text'>
                      <h4>{item?.value}</h4>
                      <div className='updown-count'><UpDownIcon fill="#5AD681" />{item?.growth}%</div>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          )
        })}
      </Row>
    </>
  )
}

export default ClientStatus