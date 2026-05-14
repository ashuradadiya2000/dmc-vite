import React, { useState } from 'react';
import moment from 'moment';
import FacebookMetaTab from './analytics';
import FbMetaDateRangePicker from './datepicker';
import PageTopheader from '../../../../components/connection-card/top-header';
import { MetaAdsIcons } from '../../../../components/icons/icons';

const FaceBookPage = () => {
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "last_7d", 'selectCustomDate': false });
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [campaignsData, setCampaignsData] = useState([]);
  const project_name = atob(localStorage.getItem('project_name'));

  return (
    <>
      <div className="connections-block facebook-meta-block">
        <div className="analytics-card">
          <div className="connections-wrapper">
            <PageTopheader
              urlName={'Demo Interiors'}
              projectName={project_name}
              bgColor="90deg, #0068EA -4.3%, #00468B 99.1%"
              pageName={
                <h5>
                  <strong>Meta</strong> Ads
                </h5>
              }
              iconName={<MetaAdsIcons fill="#ffffff" />}
              calendarComponent={
                <FbMetaDateRangePicker
                  callback={( start, end, _, periodvalue, selectCustomDate ) => {
                    setCampaignsData([]);
                    setSelectChartStatus({
                      periodvalue,
                      selectCustomDate,
                    });
                    setSelectCustomDate({ start, end });
                  }}
                />
              }
            />
            <FacebookMetaTab
              dateList={selectCustomDate}
              selectChartStatus={selectChartStatus}
              setCampaignsData={setCampaignsData}
              campaignsData={campaignsData}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default FaceBookPage