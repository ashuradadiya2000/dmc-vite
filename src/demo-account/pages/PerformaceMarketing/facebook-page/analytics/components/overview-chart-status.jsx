
import React from 'react';
import { formatCash } from '../../../../../../helper';
import SearchSelect from '../../../../../../components/select';
import getSymbolFromCurrency from 'currency-symbol-map';
import { Spinner } from 'react-bootstrap';
import campaignChartData from '../../json/overview-chart-status-data.json'; // Importing static JSON

const OverViewStatusData = ({ line1, setLine1, line2, setLine2, line3, setLine3, line4, setLine4, loading }) => {
  const chartdata = [
    { value: 'reach', label: "Reach" },
    { value: 'impressions', label: "Impressions" },
    { value: 'link_clicks', label: "Link Clicks" },
    { value: 'clicks', label: "Clicks(All)" },
    { value: 'ctr', label: "CTR" },
    { value: 'cpc', label: "CPC" },
    { value: 'cost_per_link_clicks', label: "CPC(Cost per link click)" },
    { value: 'cpp', label: "CPP" },
    { value: 'spend', label: "Spend" }
  ];

  const CommonChartSelect = ({ options, value, placeholder, onChange }) => {
    return (
      <div className='select-chart-overview-dropdown' onClick={(e) => e.stopPropagation()}>
        <SearchSelect
          options={options || []}
          getOptionLabel={(opt) => opt?.label}
          getOptionValue={(opt) => opt.value}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          formatOptionLabel={(chartdata) => (
            <div className="item-name">
              {chartdata?.label}
            </div>
          )}
          maxMenuHeight={185}
        />
      </div>
    );
  };

  const renderChartData = (label, value, currency, alternativeValue) => {
    const formattedValue = value ? value.toFixed(2) : 0;
    const formattedAlternativeValue = alternativeValue ? alternativeValue.toFixed(2) : 0;

    if (label === "CTR") {
      return <>{formattedValue > 0 ? `${formattedValue} %` : 0}</>;
    } else if (label === "CPC" || label === "Spend") {
      return <>{getSymbolFromCurrency(currency)}{formatCash(formattedValue)}</>;
    } else {
      return <>{formatCash(formattedValue || formattedAlternativeValue)}</>;
    }
  };

  const imageMapping = {
    reach: 'reach.webp',
    impressions: 'impression.webp',
    link_clicks: 'link-click.webp',
    clicks: 'clicks-all.webp',
    ctr: 'ctr.webp',
    cpc: 'cpc.webp',
    cost_per_link_clicks: 'cpc-all.webp',
    cpp: 'click.webp',
    spend: 'spent.webp',
  };

  const renderImage = (value) => {
    const imageName = imageMapping[value];
    if (imageName) {
      return <img src={require(`../../../../../../assets/images/meta-ads-icon/${imageName}`)} alt="" />;
    }
    return null;
  };

  return (
    <div className='fb-meta-ads-data'>
      <div className='row g-0'>
        {[line1, line2, line3, line4].map((line, index) => (
          <div key={index} className='col-sm-6 col-md-3 col-lg-6 col-xl-3'>
            <div className='account-items'>
              <div className='items-image'>
                {renderImage(line?.value)}
              </div>
              {loading ? <div><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
                <div className='items-content'>
                  <CommonChartSelect
                    options={chartdata || []}
                    value={line}
                    placeholder="Select Status"
                    onChange={(val) => {
                      if (index === 0) setLine1(val);
                      if (index === 1) setLine2(val);
                      if (index === 2) setLine3(val);
                      if (index === 3) setLine4(val);
                    }}
                  />
                  <h6>{renderChartData(line?.label, campaignChartData?.[0]?.[line?.value], campaignChartData[0]?.account_currency, campaignChartData?.[0]?.reach)}</h6>
                </div></>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverViewStatusData;
