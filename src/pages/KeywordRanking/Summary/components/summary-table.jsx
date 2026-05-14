import { Tab, Tabs } from 'react-bootstrap';
import ToolTipCustom from '../../../../components/tooltip';
import CommonTable from './common-table';

const SummaryTable = ({ detailsEventsList, loading }) => {
  return (
    <div className="card card-h-100">
      <div className="card-body">
        <h4 className="g-title col-form-label gdl">Pages <ToolTipCustom values="It tracks the URLs of pages that visitors clicked on, providing valuable insights for optimization." /></h4>
        <Tabs defaultActiveKey="topgainers" id="uncontrolled-tab-example" className="tab-navbar-list" >
          <Tab eventKey="topgainers" title="Top Gainers">
            <div className="mt-10">
              <div className="gtable serp-table">
                <CommonTable tabKey="topgainers" data={detailsEventsList?.keywordTopGainerHref} loading={loading} />
              </div>
            </div>
          </Tab>
          <Tab eventKey="toplosers" title="Top Losers">
            <div className="mt-10">
              <div className="gtable serp-table">
                <CommonTable tabKey="toplosers" data={detailsEventsList?.keywordTopLoserHref} loading={loading} />
              </div>
            </div>
          </Tab>
        </Tabs>
      </div>
    </div>
  );
};

export default SummaryTable;
