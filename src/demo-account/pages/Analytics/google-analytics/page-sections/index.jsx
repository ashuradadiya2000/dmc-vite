import React from "react";
import ChannelGroupList from "./channel-group";
import SessionsChart from "./components/Charts/sessions-chart";
import EventCountChart from "./components/Charts/eventcount-chart";
import ConversionChart from "./components/Charts/conversion-chart";
import CounterUserChart from "./components/Charts/countryuser-chart";
import CountryTableList from "./country-table";
import LandingTableList from "./landing-table";
import DeviceUserChart from "./components/Charts/deviceuser-chart";
import BrowserUserChart from "./components/Charts/browseruser-chart";
import SourceGroupList from "./source-group";
import AdsCampaignList from "./ads-campaign";
import ConversionTable from "./components/Conversion/conversion-table";
import CounterMapChart from "./components/Charts/countrymap-chart";

const TrafficSections = () => {

  return (
    <>
      <ChannelGroupList />
      <div className="section-block scroll-block" id="conversion">
        <div className="title-section">
          <h2>Conversion</h2>
        </div>
        <ConversionTable />
      </div>
      <div className="section-block">
        <div className="row g-4">
          <div className="col-lg-6 col-xxl-4">
            <div className="chart-metrics-card">
              <SessionsChart />
            </div>
          </div>
          <div className="col-lg-6 col-xxl-4">
            <div className="chart-metrics-card">
              <EventCountChart />
            </div>
          </div>
          <div className="col-lg-6 col-xxl-4">
            <div className="chart-metrics-card">
              <ConversionChart />
            </div>
          </div>
        </div>
      </div>
      <div className="section-block scroll-block" id="country">
        <div className="title-section">
          <h2>User By Country</h2>
        </div>
        <div className="row g-4">
          <div className="col-lg-6">
            <CounterUserChart />
          </div>
          <div className="col-lg-6">
            <CounterMapChart  />
          </div>
        </div>
      </div>
      <CountryTableList />
      <div className="section-block">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="title-section">
              <h2>USER BY DEVICE</h2>
            </div>
            <DeviceUserChart />
          </div>
          <div className="col-lg-6">
            <div className="title-section">
              <h2>USER BY BROWSER</h2>
            </div>
            <BrowserUserChart />
          </div>
        </div>
      </div>
      <LandingTableList />
      <SourceGroupList />
      <AdsCampaignList />
    </>
  );
};

export default TrafficSections;
