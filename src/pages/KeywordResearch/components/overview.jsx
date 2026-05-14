import React from 'react'
import ToolTipCustom from '../../../components/tooltip'
import { TrophyIcons } from '../../../components/icons/icons'
import ReactCountryFlag from 'react-country-flag'
import { ProgressBar } from 'react-bootstrap'
import { formatCash } from '../../../helper'
import ReactApexChart from 'react-apexcharts'
import getSymbolFromCurrency from 'currency-symbol-map'
import { IntentColors } from '../data'

const OverviewData = ({ data, currency, selectedItem, intentData }) => {
  const CountryCard = ({ name, code, color, bgColor, progress, value }) => (
    <div className="card-items" style={{ "--bg-color": bgColor }}>
      <div className="left-card">
        <div className="card-icon">
          <TrophyIcons fill={color} />
        </div>
        <div className="project-item">
          <ReactCountryFlag
            countryCode={code}
            svg
            title={code}
            style={{ width: "16px", height: "16px" }}
          />
          <span>{name}</span>
        </div>
      </div>

      <div className="right-card">
        <ProgressBar now={progress} />
        <h4>{value}</h4>
      </div>
    </div>
  );

  const countryData = [
    {
      id: 1,
      name: "India",
      code: "IN",
      color: "#EEAF00",
      bgColor: "#FFFBF1",
      progress: 40,
      value: "4.4k",
    },
    {
      id: 2,
      name: "United States",
      code: "US",
      color: "#99A1AE",
      bgColor: "#F9FAFB",
      progress: 32,
      value: "3.2k",
    },
    {
      id: 3,
      name: "Brazil",
      code: "BR",
      color: "#B94D00",
      bgColor: "#FFF7F2",
      progress: 18,
      value: "1.8k",
    },
  ];

  const chartData = {
    series: [55],
    options: {
      plotOptions: {
        radialBar: {
          track: {
            background: "#E5E7EB",
            strokeWidth: '100%',
            margin: -9,
          },
          hollow: {
            size: '100%',
          },
          dataLabels: {
            show: false,
          },
        },
      },
      stroke: {
        lineCap: 'round'
      },
      grid: {
        show: true,
        padding: { top: -5, bottom: -5, left: -5, right: -5 },
      },
      colors: ['#F39D2A'],
      fill: {
        opacity: 1
      },
    },
  };
  return (
    <>
      <div className='col-lg-3'>
        <div className='card card-body h-100'>
          <div className="title-block mb-2">
            <h6>Volume <ToolTipCustom values="The average number of times this keyword is searched per month within the selected location and date range." icons={<i className="ri-information-line"></i>} /> <span className='text-capitalize'>{data?.keyword?.keyword ?? ''}</span></h6>
          </div>
          <div className='card-content'>
            <h5 className='total-value'>{formatCash(data?.keyword?.avg_monthly_searches) ?? 0}</h5>
          </div>
        </div>
        {/* <div className='card card-body'>
            <div className="title-block">
              <h6>Keyword Difficulty<ToolTipCustom values="Keyword Difficulty" icons={<i className="ri-information-line"></i>} /></h6>
              <div className='badges-btn ms-auto' style={{ "--color": "#F39D2A", "--bg-color": "#FFFBEB" }}>Moderate</div>
            </div>
            <div className='card-content'>
              <div className='mb-2 d-flex justify-content-between align-items-center gap-2'>
                <div>
                  <h5 className='total-value'>55%</h5>
                  <div className='d-block font-size-16'>Difficult</div>
                </div>
                <div className='chart-list-wrapper'>
                  <ReactApexChart options={chartData?.options} series={chartData?.series} type='radialBar' height={50} width={50} />
                </div>
              </div>
              <div className='sort-dec'>
                You’ll need approximately <span>69 referring domains</span> and well-optimized content to rank effectively for this keyword.
              </div>
            </div>
          </div> */}
      </div>
      <div className='col-lg-3'>
        <div className='card card-body h-100'>
          <div className='cpc-competitive-block'>
            <div className="title-block mb-2">
              <h6>CPC<ToolTipCustom values="The estimated amount advertisers pay for each click when bidding on this keyword in paid search campaigns." icons={<i className="ri-information-line"></i>} /></h6>
            </div>
            <div className='card-content'>
              <h5 className='total-value' style={{ '--color': '#008139' }}>{getSymbolFromCurrency(currency)} {data?.keyword?.top_of_page_bid_high ?? 0}</h5>
            </div>
          </div>
          <div className='cpc-competitive-block'>
            <div className="title-block mb-2">
              <h6>Competitive Index<ToolTipCustom values="A score indicating how difficult it is to rank or bid for this keyword. Higher values mean more competition among advertisers." icons={<i className="ri-information-line"></i>} /></h6>
            </div>
            <div className='card-content'>
              <h5 className='total-value'>{data?.keyword?.competition_index ?? 0}</h5>
            </div>
          </div>
          <div className='cpc-competitive-block'>
            <div className="title-block mb-2">
              <h6>Intent<ToolTipCustom values="Shows the primary purpose behind the user’s search — such as informational, navigational, commercial, or transactional." icons={<i className="ri-information-line"></i>} /></h6>
            </div>
            <div className='card-content'>
              <div className='intent-list mb-0 d-block'>
                {intentData && Object.entries(intentData || {})?.map(([keyName], idx) => {
                  const colorStyle = IntentColors[idx % IntentColors?.length];
                  return (
                    keyName?.toLowerCase() === selectedItem?.intent && <li key={idx} style={{ "--color": colorStyle?.color, "--bg-color": colorStyle?.bgColor }}>
                      {colorStyle?.icons}
                      {keyName ? keyName : "-"}
                    </li>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className='row g-4'> */}
      {/* <div className='col-lg-5'>
          <div className='card card-body'>
            <div className="title-block">
              <h4>Global Volume</h4>
              <div className='badges-btn ms-auto' style={{ "--color": "#006AA6", "--bg-color": "#F0F9FF" }}>3.2k</div>
            </div>
            <div className='card-content'>
              {isArrayValid(countryData)?.map((country) => (
                    <CountryCard key={country.id} {...country} />
                  ))}
              <div className='card-items' style={{ "--bg-color": "#FFFBF1" }}>
                <div className='left-card'>
                  <div className='card-icon'><TrophyIcons fill="#EEAF00" /></div>
                  <div className="project-item">
                    <ReactCountryFlag countryCode={"IN"} svg title={"IN"} style={{ width: "16px", height: "16px", }} />
                    <span>India</span>
                  </div>
                </div>
                <div className='right-card'>
                  <ProgressBar>
                    <ProgressBar now={'40'} />
                  </ProgressBar>
                  <h4>4.4k</h4>
                </div>
              </div>
              <div className='card-items' style={{ "--bg-color": "#F9FAFB" }}>
                <div className='left-card'>
                  <div className='card-icon'><TrophyIcons fill="#99A1AE" /></div>
                  <div className="project-item">
                    <ReactCountryFlag countryCode={"US"} svg title={"US"} style={{ width: "16px", height: "16px", }} />
                    <span>United States</span>
                  </div>
                </div>
                <div className='right-card'>
                  <ProgressBar>
                    <ProgressBar now={'32'} />
                  </ProgressBar>
                  <h4>3.2k</h4>
                </div>
              </div>
              <div className='card-items' style={{ "--bg-color": "#FFF7F2" }}>
                <div className='left-card'>
                  <div className='card-icon'><TrophyIcons fill="#B94D00" /></div>
                  <div className="project-item">
                    <ReactCountryFlag countryCode={"BR"} svg title={"BR"} style={{ width: "16px", height: "16px", }} />
                    <span>Brazil</span>
                  </div>
                </div>
                <div className='right-card'>
                  <ProgressBar>
                    <ProgressBar now={'18'} />
                  </ProgressBar>
                  <h4>1.8k</h4>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      {/* </div> */}
    </>
  )
}

export default OverviewData