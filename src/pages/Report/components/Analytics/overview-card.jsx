import { MetricCards } from '../../data';
import { isArrayValid } from '../../../../helper';
import getSymbolFromCurrency from 'currency-symbol-map';

const OverviewCard = ({ data, currentItem }) => {
  const metricTabsList = currentItem?.metric?.length ? currentItem?.metric : [];

  const metricsData = {
    conversions: {
      icon: require("../../../../assets/images/report-builder/conversions.png"),
      description: "Conversions are user actions like purchases, signups, or goal completions.",
    },
    totalUsers: {
      icon: require("../../../../assets/images/report-builder/total-users.png"),
      description: "Total users shows how many people visited your website overall.",
    },
    sessions: {
      icon: require("../../../../assets/images/report-builder/sessions.png"),
      description: "Sessions count each time a user interacts with your site.",
    },
    eventCount: {
      icon: require("../../../../assets/images/report-builder/event-count.png"),
      description: "Event count tracks user actions like clicks, scrolls, or downloads.",
    },
    bounceRate: {
      icon: require("../../../../assets/images/report-builder/bounce-rate.png"),
      description: "Bounce rate measures visitors who leave without interacting with anything.",
    },
    engagedSessions: {
      icon: require("../../../../assets/images/report-builder/engaged-sessions.png"),
      description: "Engaged sessions include visitors who spent meaningful time on site.",
    },
    totalRevenue: {
      icon: require("../../../../assets/images/report-builder/total-revenue.png"),
      description: "Total revenue tracks how much money your website has earned.",
    },
    averageSessionDuration: {
      icon: require("../../../../assets/images/report-builder/session-duration.png"),
      description: "Average session time shows how long users stay on site.",
    },
  };

  return (
    <>
      <div className='row g-3'>
        {isArrayValid(metricTabsList)?.map((item, i) => {
          return (
            <div className='col-md-3' key={i}>
              <MetricCards
                currencyCode={getSymbolFromCurrency(data?.currencyCode)}
                title={item?.label}
                value={item?.value}
                currentValue={data?.currentMetrics?.[item?.value] ?? 0}
                previousValue={data?.previousMetrics?.[item?.value] ?? 0}
                icon={metricsData[item?.value]?.icon}
                description={metricsData[item?.value]?.description}
              />
            </div>)
        })}
      </div>
    </>
  )
}

export default OverviewCard
