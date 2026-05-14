import React, { useEffect, useState } from 'react'
import { GetSummaryList } from '../../../../services/backlink';
import { Tab, Tabs } from 'react-bootstrap';
import { AnchorIcons, BacklinkIcons, BacklinksIcons, DisavowIcons, IPSIcons, PlaneGreenIcons, PlaneRedIcons, ReferringDomainIcons, ReferringIcons, ToxicIcons } from '../../../../components/icons/icons';
import { BacklinksDetailsCard, ToxicDetailsCard } from './common-cards';
import { errorToast, formatCash } from '../../../../helper';
import BacklinkTypesChart from './backlink-types-chart';
import LinkAttributesChart from './link-attributes-chart';
import BacklinkTableList from './backlink-tablelist';
import ReferringTabsChart from './referring-tabs-chart';
import AnchorChart from './anchor-chart';
import ToxicityChart from './toxicity-chart';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import localStorage from 'redux-persist/es/storage';

const DetailsPage = ({ compareItem, project_name, backlinkStatus }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [detailsDataList, setDetailsDataList] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('')
  const [searchParams] = useSearchParams();
  const key = searchParams.get('key');
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  useEffect(() => {
    if (id && backlinkStatus == 1) {
      fetchSummaryList();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, backlinkStatus == 1]);

  const fetchSummaryList = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetSummaryList(atob(id));
      if (status === 200) {
        setDetailsDataList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (queryParams.get('mode') === 'backlinks') {
      setActiveTab('backlinks');
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    } else if (queryParams.get('mode') === 'referring') {
      setActiveTab('referring');
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    } else if (queryParams.get('mode') === 'toxic') {
      setActiveTab('toxic');
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const handleTabChanges = (key) => {
    setActiveTab(key);
    localStorage.setItem('backlink_tab', key);
    localStorage.removeItem('anchor_text');
    localStorage.removeItem("domain_zone");
  };

  return (
    <>
      <div className='title-location-block'>
        <h4 className="g-title me-0">{project_name ? project_name : ''}</h4>
      </div>
      <div className='analytics-card'>
        <Tabs
          defaultActiveKey="backlinks"
          className='details-page-tabs mb-3'
          activeKey={activeTab}
          onSelect={(key) => handleTabChanges(key)}
        >
          <Tab eventKey="backlinks" title={<><div className='border-line'></div><span>Backlinks</span><BacklinkIcons /></>}>
            <div className='backlinks-card-tab'>
              <div className='row backlinks-card mb-4 g-3 g-lg-4'>
                <div className='col-md-4'>
                  <BacklinksDetailsCard
                    icon={BacklinksIcons}
                    title="Backlinks"
                    count={detailsDataList?.backlink_count ?? 0}
                    // subTitle="Analyzed Backlink:200k"
                    tooltipData={{
                      homeCount: formatCash(detailsDataList?.home_page_link_count) ?? 0,
                      homeDec: "Links to Home page",
                      pagesCount: formatCash(detailsDataList?.inner_page_link_count) ?? 0,
                      pagesDec: "Links to other pages"
                    }}
                    upDownCount={compareItem?.referring_pages}
                    // progress={30.5}
                    bgColor="#E1FBF2"
                    color="#81E19F"
                    compareItem={compareItem}
                  />
                </div>
                <div className='col-md-4'>
                  <BacklinksDetailsCard
                    icon={ReferringIcons}
                    title="Referring Domain"
                    count={detailsDataList?.referring_domain_count ?? 0}
                    upDownCount={compareItem?.referring_domains}
                    // progress={40.5}
                    bgColor="#FFEEC4"
                    color="#FD6257"
                    errorclassName="error-progress"
                    compareItem={compareItem}
                  />
                </div>
                <div className='col-md-4'>
                  <BacklinksDetailsCard
                    icon={IPSIcons}
                    title="IP's"
                    count={detailsDataList?.ip_count ?? 0}
                    upDownCount={compareItem?.referring_ips}
                    // progress={60.5}
                    bgColor="#E1FBF2"
                    color="#81E19F"
                    compareItem={compareItem}
                  />
                </div>
              </div>
              <div className='row g-3 g-md-0 two-chart-block mb-4'>
                <div className='col-md-6 first-column'>
                  <BacklinkTypesChart data={detailsDataList?.backlink_all_types} loading={loading} />
                </div>
                <div className='col-md-6 second-column'>
                  <LinkAttributesChart data={detailsDataList?.link_attribute_counts} loading={loading} />
                </div>
              </div>
            </div>
          </Tab>
          <Tab eventKey="referring" title={<><div className='border-line'></div><span>Referring Domain</span><ReferringDomainIcons /></>}>
            <div className='backlinks-card-tab referring-domain'>
              <div className='row mb-3 g-3'>
                <div className='col-xl-4 col-xxl-2 backlinks-card'>
                  <div className='row g-3'>
                    <div className='col-sm-6 col-xl-12'>
                      <BacklinksDetailsCard
                        icon={ReferringIcons}
                        title="Referring Domain"
                        count={detailsDataList?.referring_domain_count ?? 0}
                        upDownCount={compareItem?.referring_domains}
                        tooltipData={{
                          homeCount: formatCash(detailsDataList?.home_page_link_count) ?? 0,
                          homeDec: "Links to Home page",
                          pagesCount: formatCash(detailsDataList?.inner_page_link_count) ?? 0,
                          pagesDec: "Links to other pages"
                        }}
                        progress={40.5}
                        bgColor="#FFEEC4"
                        color="#FD6257"
                        errorclassName="error-progress"
                        compareItem={compareItem}
                      />
                    </div>
                    <div className='col-sm-6 col-xl-12'>
                      <BacklinksDetailsCard
                        icon={IPSIcons}
                        title="IP's"
                        count={detailsDataList?.ip_count ?? 0}
                        upDownCount={compareItem?.referring_ips}
                        progress={60.5}
                        bgColor="#E1FBF2"
                        color="#81E19F"
                        compareItem={compareItem}
                      />
                    </div>
                  </div>
                </div>
                <div className='col-xl-8 col-xxl-10'>
                  <ReferringTabsChart data={detailsDataList} loading={loading} />
                </div>
              </div>
            </div>
          </Tab>
          <Tab eventKey="anchor" title={<><div className='border-line'></div><span>Anchor</span><AnchorIcons /></>}>
            <div className='backlinks-card-tab referring-domain'>
              <AnchorChart data={detailsDataList?.anchor_type_counts} loading={loading} />
            </div>
          </Tab>
          <Tab eventKey="toxic" title={<><div className='border-line'></div><span>Toxic Backlink</span><ToxicIcons /></>}>
            <div className='backlinks-card-tab'>
              <div className='row toxic-card mb-4 g-3 g-lg-4'>
                <div className='col-6 col-md-3'>
                  <ToxicDetailsCard
                    title="High"
                    count={detailsDataList?.backlink_spam_score_count?.high_60_100 ?? 0}
                    upDownCount={<><PlaneGreenIcons />-35</>}
                    perceValue="29.7% Highly Toxic"
                    CountColor="#5BD982"
                    color="#FF2323"
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ToxicDetailsCard
                    title="Medium"
                    count={detailsDataList?.backlink_spam_score_count?.medium_30_59 ?? 0}
                    upDownCount={<><PlaneGreenIcons />-35</>}
                    perceValue="29.7% Highly Toxic"
                    CountColor="#5BD982"
                    color="#FF6F00"
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ToxicDetailsCard
                    title="Low"
                    count={detailsDataList?.backlink_spam_score_count?.low_1_29 ?? 0}
                    upDownCount={<><PlaneGreenIcons />-35</>}
                    perceValue="29.7% Highly Toxic"
                    CountColor="#5BD982"
                    color="#FAD148"
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ToxicDetailsCard
                    title="Non-Toxic"
                    count={detailsDataList?.backlink_spam_score_count?.non_toxic_0 ?? 0}
                    upDownCount={<><PlaneGreenIcons />-35</>}
                    perceValue="29.7% Highly Toxic"
                    CountColor="#5BD982"
                    color="#5BD982"
                  />
                </div>
              </div>
              <ToxicityChart data={detailsDataList?.toxic_month_count} loading={loading} />
            </div>
          </Tab>
          <Tab eventKey="disavow" title={<><div className='border-line'></div><span>Disavow</span><DisavowIcons /></>}>
            <div className='backlinks-card-tab disavow-block'>
              <div className='row mb-3 g-3 disavow-card'>
                <div className='col-md-4'>
                  <div className='card-item' data-letters="1.">
                    <h6>Move harmful backlinks to the Disavow tab.</h6>
                    <ul>
                      <li>Retrieve disavowed backlinks from Google Search Console.</li>
                      <li>Kindly upload your file in TXT or CSV format.</li>
                      <li>Move problematic links out of the review report.</li>
                    </ul>
                  </div>
                </div>
                <div className='col-md-4'>
                  <div className='card-item' data-letters="2.">
                    <h6>Export and specify the file as:</h6>
                    <ul>
                      <li>Fewer than 100,000 lines</li>
                      <li>Under 2 MB.</li>
                    </ul>
                  </div>
                </div>
                <div className='col-md-4'>
                  <div className='card-item' data-letters="3.">
                    <h6>Upload:</h6>
                    <ul>
                      <li>Submit your file via Google's disavow tool.</li>
                      <li>Verify in Backlink Audit to recalculate your toxicity score.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Tab>
        </Tabs>
        <BacklinkTableList filterData={detailsDataList?.all_filter_option} activeTab={activeTab} />
      </div>
    </>
  )
}

export default DetailsPage
