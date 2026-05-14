import React from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import SummaryGainers from './tables/gainers';
import SummaryLosers from './tables/losers';
import ToolTipCustom from '../../../../../components/tooltip';

const SummaryTable = () => {
  return (
    <div className="card card-h-100">
      <div className="card-body">
        <h4 className="g-title col-form-label gdl">Pages <ToolTipCustom values="It tracks the URLs of pages that visitors clicked on, providing valuable insights for optimization."/></h4>
        <Tabs defaultActiveKey="topgainers" id="uncontrolled-tab-example" className="tab-navbar-list" >
          <Tab eventKey="topgainers" title="Top Gainers">
            <div className="mt-10">
              <div className="gtable serp-table">
                <SummaryGainers/>
              </div>
            </div>
          </Tab>
          <Tab eventKey="toplosers" title="Top Losers">
            <div className="mt-10">
              <div className="gtable serp-table">
                <SummaryLosers />
              </div>
            </div>
          </Tab>
        </Tabs>
      </div>
    </div>
  );
};

export default SummaryTable;
