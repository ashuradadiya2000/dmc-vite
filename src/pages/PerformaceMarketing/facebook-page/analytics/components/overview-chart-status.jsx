import React from 'react';
import { formatCash } from '../../../../../helper';
import SearchSelect from '../../../../../components/select';
import getSymbolFromCurrency from 'currency-symbol-map';
import { Spinner } from 'react-bootstrap';
const OverViewStatusData = ({ campaignChartData, line1, setLine1, line2, setLine2, line3, setLine3, line4, setLine4, loadingMatrix }) => {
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
  ]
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
    if (label === "CTR") {
      return <>{value ? value?.toFixed(2) : 0} {value ? value && "%" : ''}</>;
    } else if (label === "CPC" || label === "Spend") {
      return <>{getSymbolFromCurrency(currency)}{value ? formatCash(value?.toFixed(2)) : 0}</>;
    } else {
      return <>{formatCash(value ? value?.toFixed(2) : 0 ?? alternativeValue ? alternativeValue?.toFixed(2) : 0)}</>;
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
      return <img src={require(`../../../../../assets/images/meta-ads-icon/${imageName}`)} alt="" />;
    }
    return null;
  };

  return (
    <>
      <div className='fb-meta-ads-data'>
        <div className='row g-0'>
          <div className='col-sm-6 col-md-3 col-lg-6 col-xl-3'>
            <div className='account-items'>
              <div className='items-image'>
                {renderImage(line1?.value)}
              </div>
              {loadingMatrix ? <div><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
                <div className='items-content'>
                  <CommonChartSelect
                    options={chartdata || []}
                    value={line1}
                    placeholder="Select Status"
                    onChange={(val) => setLine1(val)}
                  />
                  <h6> {renderChartData(line1?.label, campaignChartData?.[0]?.[line1?.value], campaignChartData[0]?.account_currency, campaignChartData?.[0]?.reach)} </h6>
                </div></>}
            </div>
          </div>
          <div className='col-sm-6 col-md-3 col-lg-6 col-xl-3'>
            <div className='account-items'>
              <div className='items-image'>
                {renderImage(line2?.value)}
              </div>
              {loadingMatrix ? <div><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
                <div className='items-content'>
                  <CommonChartSelect
                    options={chartdata || []}
                    value={line2}
                    placeholder="Select Status"
                    onChange={(val) => setLine2(val)}
                  />
                  <h6> {renderChartData(line2?.label, campaignChartData?.[0]?.[line2?.value], campaignChartData[0]?.account_currency, campaignChartData?.[0]?.clicks)} </h6>
                </div></>}
            </div>
          </div>
          <div className='col-sm-6 col-md-3 col-lg-6 col-xl-3'>
            <div className='account-items'>
              <div className='items-image'>
                {renderImage(line3?.value)}
              </div>
              {loadingMatrix ? <div><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
                <div className='items-content'>
                  <CommonChartSelect
                    options={chartdata || []}
                    value={line3}
                    placeholder="Select Status"
                    onChange={(val) => setLine3(val)}
                  />
                  <h6> {renderChartData(line3?.label, campaignChartData?.[0]?.[line3?.value], campaignChartData[0]?.account_currency, campaignChartData?.[0]?.result_value)} </h6>
                </div></>}
            </div>
          </div>
          <div className='col-sm-6 col-md-3 col-lg-6 col-xl-3'>
            <div className='account-items border-0'>
              <div className='items-image'>
                {renderImage(line4?.value)}
              </div>
              {loadingMatrix ? <div><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
                <div className='items-content'>
                  <CommonChartSelect
                    options={chartdata || []}
                    value={line4}
                    placeholder="Select Status"
                    onChange={(val) => setLine4(val)}
                  />
                  <h6> {renderChartData(line4?.label, campaignChartData?.[0]?.[line4?.value], campaignChartData[0]?.account_currency, campaignChartData?.[0]?.cost_per_result_value)} </h6>
                </div></>}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default OverViewStatusData
