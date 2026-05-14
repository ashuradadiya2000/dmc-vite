import React, { useEffect, useState } from 'react'
import TopIssues from './top-issues'
import ImagesChart from './imagechart'
import LinksChart from './linkschart'
import DirectivesChart from './directiveschart'
import StatusChart from './statuschart'
import MetaTitlesChart from './meta-titleschart'
import CrawledChart from './crawledchart'
import AttributesChart from './attributeschart'
import CoreWebChart from './corewebchart.js'
import DistributedChart from './distributed.js'
import DetachedChart from './detachedchart.js'
import HealthScore from './health-score.js'
import { Spinner } from 'react-bootstrap'
import { dashboardData } from './data.js'

const AuditMainDashboard = ({ setCrawledPage, setCrawledDate, setDateLoading, handleSeoFilter, handleCollapse }) => {
  const [dashboardList, setDashboardList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [metaTitleList, setMetaTitleList] = useState(null);
  const [titleLoading, setTitleLoading] = useState(false);
  useEffect(() => {
    if(dashboardData){
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
      setDashboardList(dashboardData);
      setCrawledPage(dashboardData?.crawledPages?.crawled);
      setCrawledDate(dashboardData?.updated_at)
    }
  }, [dashboardData]);
  return (
    <>
      <div className='overview-dashboard'>
        <div className='row g-3 g-xxl-2'>
          <div className='col-md-6 col-xxl-4'>
            <div className='table-card top-issue-card'>
              <TopIssues data={dashboardList?.topIssue} loading={loading} handleSeoFilter={handleSeoFilter} handleCollapse={handleCollapse}/>
            </div>
          </div>
          <div className='col-md-6 col-xxl-3'>
            <div className='table-box crawled-page-block'>
              <div className='table-card-block '>
                <div className='table-card-header'>
                  <h5>Crawled Pages</h5>
                </div>
                <div className='table-card-body'>
                  <div className='crawled-block'>
                    <div className='left-content'>
                      <span>Total URLs crawled <img src={require('../../../../../assets/images/plan-green.png')} alt="" /></span>
                      <h4>
                        {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
                          {dashboardList?.crawledPages?.crawled}/{dashboardList?.crawledPages?.requestedCount}
                        </>}
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
              <div className='card-bottom-arrow'></div>
            </div>
          </div>
          <div className='col-xxl-5'>
            <div className='row g-3 g-xxl-2 mb-3 mb-xxl-0'>
              <div className='col-md-6'>
                <div className='table-card-block image-block-chart'>
                  <div className='table-card-header'>
                    <h5>Images</h5>
                  </div>
                  <div className='table-card-body'>
                    <ImagesChart handleSeoFilter={handleSeoFilter} handleCollapse={handleCollapse}/>
                  </div>
                </div>
              </div>
              <div className='col-md-6'>
                <div className='table-card-block links-block-chart'>
                  <div className='table-card-header'>
                    <h5>HTTPS</h5>
                  </div>
                  <div className='table-card-body'>
                    <LinksChart data={dashboardList} handleSeoFilter={handleSeoFilter} handleCollapse={handleCollapse} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='row g-3 g-xxl-4 mb-3'>
          <div className='col-md-6 col-lg-6 col-xxl-3 order-2 order-xxl-1'>
            <div className='table-card-block directives-chart-block'>
              <div className='table-card-header'>
                <h5>Directives</h5>
              </div>
              <div className='table-card-body'>
                <DirectivesChart data={dashboardList?.directives} loading={loading} />
              </div>
              <div className='card-shape'></div>
            </div>
            <div className='table-card-block mb-3 status-chart-block'>
              <div className='table-card-header'>
                <h5>Status Code</h5>
              </div>
              <div className='table-card-body pb-0'>
                <StatusChart data={dashboardList?.statusCode} loading={loading} />
              </div>
            </div>
            <div className='table-card-block'>
              <div className='table-card-header'>
                <h5>Distributed by category</h5>
              </div>
              <div className='table-card-body'>
                <DistributedChart setMetaTitleList={setMetaTitleList} setTitleLoading={setTitleLoading} />
              </div>
            </div>
          </div>
          <div className='col-lg-6 order-1 order-xxl-2'>
            <div className='table-card-block mb-3 healthscore-chart-block'>
              <div className='table-card-header'>
                <h5>Health Score</h5>
              </div>
              <div className='table-card-body'>
                {loading ?
                  <div className='health-score-loading page-loading'><Spinner animation="border" variant="secondary" /></div> :
                  <HealthScore data={dashboardList?.healthScore} />
                }
              </div>
            </div>
            <div className='table-card-block lorem-chart'>
              <div className='table-card-header'>
                <h5>Website Audit Comparision</h5>
              </div>
              <div className='table-card-body text-center p-2'>
                <img src={require('../../../../../assets/images/comparision.webp')} alt="" />
              </div>
            </div>
            <div className='table-card-block crawled-chart-block d-none d-lg-block d-xxl-none mt-3'>
              <div className='table-card-header'>
                <h5>Summary</h5>
              </div>
              <div className='table-card-body'>
                <CrawledChart data={dashboardList?.summary} loading={loading} />
              </div>
            </div>
          </div>
          <div className='col-md-6 col-lg-12 col-xxl-3 order-3'>
            <div className='row g-3 g-lg-3'>
              <div className='col-lg-6 col-xxl-12'>
                <div className='table-card-block title-chart-block'>
                  <div className='table-card-header'>
                    <h5>Meta Titles</h5>
                  </div>
                  <div className='table-card-body'>
                    <MetaTitlesChart data={dashboardList?.metaTags} metaTitleList={metaTitleList} titleLoading={titleLoading} handleSeoFilter={handleSeoFilter} handleCollapse={handleCollapse} />
                  </div>
                </div>
              </div>
              <div className='col-lg-6 col-xxl-12'>
                <div className='table-card-block pagespeed-chart-block'>
                  <div className='table-card-header'>
                    <h5>Page Speed</h5>
                  </div>
                  <div className='table-card-body px-2'>
                    <img src={require('../../../../../assets/images/page-speed.png')} alt="" />
                  </div>
                </div>
              </div>
              <div className='col-lg-6 col-xxl-12 d-block d-lg-none d-xxl-block'>
                <div className='table-card-block crawled-chart-block'>
                  <div className='table-card-header'>
                    <h5>Summary</h5>
                  </div>
                  <div className='table-card-body'>
                    <CrawledChart data={dashboardList?.summary} loading={loading} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='row g-3 g-xxl-4 mb-0'>
          <div className='col-xl-7'>
            <div className='row g-3 g-xxl-2'>
              <div className='col-12 col-xl-12'>
                <div className='table-card-block indexability-chart-block'>
                  <div className='table-card-header'>
                    <h5>Indexability Status</h5>
                  </div>
                  <div className='table-card-body'>
                    <DetachedChart data={dashboardList?.indexabilityStatus} loading={loading} />
                  </div>
                </div>
              </div>
              <div className='col-xxl-8'>
                <div className='table-card-block coreweb-chart-block'>
                  <div className='table-card-header'>
                    <h5>Core Web Vitals</h5>
                  </div>
                  <div className='table-card-body'>
                    <CoreWebChart />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='col-xl-5'>
            <div className='table-card-block attributes-chart-block'>
              <div className='table-card-header'>
                <h5>Link attributes</h5>
              </div>
              <div className='table-card-body'>
                <AttributesChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AuditMainDashboard