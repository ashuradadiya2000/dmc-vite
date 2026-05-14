import { Link } from 'react-router-dom';
import TopPositionsChart from './components/top-positions-chart';
import SummaryTable from './components/summary-table';
import SummaryChart from './components/single-chart';
import LocationDatePicker from '../DatePicker';
import LocationName from '../Details/components/location-name';
import ToolTipCustom from '../../../../components/tooltip';
import PerFormanceSERP from './components/performance-serp';
import GainersLosers from './components/gainers-losers-table';

export default function KeywordRankingSummary() {
  const project_name = 'https://www.demo.com';
  const project_title = 'nectars cove'

  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/projects-dashboard">Dashboard</Link></li>
        <li><Link to={window.location.href}>{project_title}</Link></li>
        <li><Link to={window.location.href}>Rankings</Link></li>
        <li>Summary</li>
      </div>
      <div className="row mb-3">
        <div className="col-md-12 county-date-block">
          <LocationDatePicker
            summaryDate={true}
          />
        </div>
      </div>
      <div className="title-location-block">
        <h4 className="g-title me-0">{project_name ? project_name : ''}</h4>
        <LocationName />
      </div>
      <PerFormanceSERP
      />
      <GainersLosers
      />
      <div className="card card-h-100">
        <div className="card-body">
          <div className="title-block flex-title mb-1">
            <h4 className="g-title">Distribution of Top Positions <ToolTipCustom values="Discover how well your website performs in search engine rankings. Our tool provides valuable insights on the distribution of top positions for keywords across various search engines and time periods." /></h4>
          </div>
          <TopPositionsChart />
        </div>
      </div>
      <SummaryChart />
      <SummaryTable />
    </>
  );
}


