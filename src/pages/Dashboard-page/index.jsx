import React from 'react'
import ReactApexChart from 'react-apexcharts'
import { Link } from 'react-router-dom'
import TrafficConversionsBox from './Traffic-Box';
import LocationChart from './Location';
import AnalysisChart from './Analysis';
import { ProgressBar } from 'react-bootstrap';

const DashboardPage = () => {
  const chartDataList = {
    series: [500, 600, 200, 400],
    options: {
      labels: ['Organic', 'Paid', 'Direct', 'Direct'],
      colors: ['#6f4fa1', '#2ca3eb', '#eebb6d', '#e47781'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      // tooltip: {
      //   y: {
      //     formatter: function(value) {
      //       return value?.toFixed(2);
      //     }
      //   },
      // },
      responsive: [
        {
          breakpoint: 1200,
          options: {
            legend: {
              position: 'bottom',
            },
          },
        },
        {
          breakpoint: 991,
          options: {
            legend: {
              position: 'right',
            },
          },
        },
        {
          breakpoint: 767,
          options: {
            legend: {
              position: 'bottom',
            },
          },
        }
      ]
    },
  };
  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/project">Dashboard</Link></li>
        {/* <li>Project</li> */}
      </div>
      <div className='card dashboard-page mb-0'>
        <div className='card-body'>
          <h6 className='dashboard-title-text'>KEYWORD <button className='btn btn-primary btn-sm'>Go to Keyword Ranking</button></h6>
          <div className='row mb-4 g-4'>
            <div className='col-sm-6 col-xl-3'>
              <div className='keyword-card-item'>
                <div className='keyword-header'>Top Ranking Keywords</div>
                <div className='keyword-body'>
                  <div className='keyword-item'>
                    <div className='image-block'></div>
                    <div className='image-content'>
                      <h6>SEO Company in Navi Mumbai</h6>
                      <span>30K</span>
                    </div>
                  </div>
                  <div className='keyword-item'>
                    <div className='image-block'></div>
                    <div className='image-content'>
                      <h6>SEO Company in Navi Mumbai</h6>
                      <span>30K</span>
                    </div>
                  </div>
                  <div className='keyword-item'>
                    <div className='image-block'></div>
                    <div className='image-content'>
                      <h6>SEO Company in Navi Mumbai</h6>
                      <span>30K</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-sm-6 col-xl-3'>
              <div className='keyword-card-item'>
                <div className='keyword-header'>Top 5 Keywords</div>
                <div className='keyword-body'>
                  <ul className='ranking-item'>
                    <li>seo <span>30K</span></li>
                    <li>Local SEO Agency <span>19.1K</span></li>
                    <li>seo <span>30K</span></li>
                    <li>Local SEO Agency <span>19.1K</span></li>
                    <li>seo <span>30K</span></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className='col-sm-6 col-xl-3'>
              <div className='keyword-card-item'>
                <div className='keyword-header'>Top 10 Keywords</div>
                <div className='keyword-body'>
                  <ul className='ranking-item'>
                    <li>seo <span>30K</span></li>
                    <li>Local SEO Agency <span>19.1K</span></li>
                    <li>seo <span>30K</span></li>
                    <li>Local SEO Agency <span>19.1K</span></li>
                    <li>seo <span>30K</span></li>
                    <li>seo <span>30K</span></li>
                    <li>Local SEO Agency <span>19.1K</span></li>
                    <li>seo <span>30K</span></li>
                    <li>Local SEO Agency <span>19.1K</span></li>
                    <li>seo <span>30K</span></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className='col-sm-6 col-xl-3'>
              <div className='keyword-card-item'>
                <div className='keyword-body'>
                  <div id="chart" className='chart-list-wrapper'>
                    <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type='donut' height={280} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='row mb-4 g-4'>
            <div className='col-xl-7'>
              <TrafficConversionsBox />
            </div>
            <div className='col-xl-5'>
              <LocationChart />
            </div>
          </div>
          <div className='row mb-4 g-4'>
            <div className='col-xl-7'>
              <div className='row g-4'>
                <div className='col-md-6'>
                  <div className='keyword-card-item'>
                    <div className='keyword-header'>Top Queries</div>
                    <div className='keyword-body'>
                      <ul className='ranking-item'>
                        <li>How to do Lorem Ipsum in SEO</li>
                        <li>Why does SEO require Lorem Ipsum in it</li>
                        <li>Professional SEO</li>
                        <li>How to do Lorem Ipsum in SEO</li>
                        <li>Why does SEO require Lorem Ipsum in it</li>
                        <li>Professional SEO</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className='col-md-6'>
                  <div className='keyword-card-item'>
                    <div className='keyword-header'>Top Pages</div>
                    <div className='keyword-body'>
                      <div className='keyword-item'>
                        <div className='image-block'></div>
                        <div className='image-content'>
                          <h6 className='mb-0 blue'>https://blogpinch.com/loremipsum</h6>
                        </div>
                      </div>
                      <div className='keyword-item'>
                        <div className='image-block'></div>
                        <div className='image-content'>
                          <h6 className='mb-0 blue'>https://blogpinch.com/loremipsum</h6>
                        </div>
                      </div>
                      <div className='keyword-item'>
                        <div className='image-block'></div>
                        <div className='image-content'>
                          <h6 className='mb-0 blue'>https://blogpinch.com/loremipsum</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-xl-5'>
              <div className='keyword-card-item'>
                <div className='keyword-body'>
                  <h6 className='dashboard-title-text'>Google Ads Overview <button className='btn btn-primary btn-sm'>Go to Keyword Ranking</button></h6>
                  <div className='google-overview mt-3'>
                    <div className='card-item circle-border-red'>
                      <h6>₹600</h6>
                      <span>Remaining Budget</span>
                    </div>
                    <div className='conversions-item text-green'>
                      <h6>18</h6>
                      <span>Conversions <sub>+4</sub></span>
                    </div>
                    <div className='card-item circle-border-green'>
                      <h6>₹2.5K</h6>
                      <span>Spent Yesterday</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='row g-4'>
            <div className='col-xl-7'>
              <div className='row g-4'>
                <div className='col-md-5'>
                  <div className='keyword-card-item'>
                    <div className='keyword-body p-3'>
                      <h6 className='dashboard-title-text mb-3'>Traffic Distribution by Device
                        <div className='device-icons'>
                          <span><i className="ri-computer-line"></i>Laptop</span>
                          <span><i className="ri-smartphone-line"></i>Mobile</span>
                          <span><i className="ri-computer-line"></i>Desktop</span>
                        </div>
                      </h6>
                      <div className='device-block'>
                        <div className='device-item' style={{ '--bg-color': `#e0e0e2` }}>
                          <div className='progress-line' style={{ 'width': '55%' }}></div>
                          <div className='progress-text'>
                            <i className="ri-computer-line"></i>
                            <span>55%</span>
                          </div>
                        </div>
                        <div className='device-item' style={{ '--bg-color': `#ccccd0` }}>
                          <div className='progress-line' style={{ 'width': '75%' }}></div>
                          <div className='progress-text'>
                            <i className="ri-smartphone-line"></i>
                            <span>75%</span>
                          </div>
                        </div>
                        <div className='device-item' style={{ '--bg-color': `#ececee` }}>
                          <div className='progress-line' style={{ 'width': '45%' }}></div>
                          <div className='progress-text'>
                            <i className="ri-computer-line"></i>
                            <span>45%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='col-md-7'>
                  <AnalysisChart />
                </div>
              </div>
            </div>
            <div className='col-xl-5'>
              <div className='keyword-card-item'>
                <div className='keyword-body p-3'>
                  <h6 className='dashboard-title-text mb-3'>Google Ads Optimization Score</h6>
                  <ProgressBar className='optimization-progress'>
                    <ProgressBar variant="warning" now={25} key={2} />
                    <ProgressBar variant="success" now={25} key={1} />
                    <ProgressBar variant="primary" now={25} key={3} />
                    <ProgressBar variant="danger" now={25} key={4} />
                  </ProgressBar>
                  <div className='optimization-block'>
                    <h2>65%</h2>
                    <ProgressBar variant="success" now={65} className='optimization-percentage' />
                    <p className='mt-2'><strong><small>See how to Improve your overall Performance and Optimization Score</small></strong></p>
                    <button className='btn btn-primary btn-sm'>Go to Keyword Ranking</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default DashboardPage
