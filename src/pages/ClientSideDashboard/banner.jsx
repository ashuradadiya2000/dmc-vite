import React, { useEffect, useState } from 'react'
import { SeoNotification } from '../../services/client-dashboard';
import { toast } from 'react-toastify';
import { Link, useParams } from 'react-router-dom';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { Spinner } from 'react-bootstrap';
import { errorToast, formatMoney, isArrayValid } from '../../helper';
import { DroppedKeywordsIcons, ImprovedKeywordsIcons, KeywordsIcons, Page0Icons, Page1Icons, Page2Icons, Page3Icons } from '../../components/icons/icons';
import keywordImg from '../../assets/images/client-dashboard/keywords.webp';
import trafficImg from '../../assets/images/client-dashboard/traffic.webp';
import locationImg from '../../assets/images/client-dashboard/location.webp';
import conversionsImg from '../../assets/images/client-dashboard/conversions.webp';
import { useSelector } from 'react-redux';
import usePermission from '../../helper/usePermission';

const Mainbanner = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [notificationData, setNotificationData] = useState('');
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);

  useEffect(() => {
    if (id) {
      fetchSeoNotification();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchSeoNotification = async () => {
    setNotificationData('')
    try {
      setLoading(true);
      const { data, status } = await SeoNotification(atob(id));
      if (status === 200) {
        setNotificationData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const totalConversions = notificationData?.conversions && Object.values(notificationData?.conversions)?.reduce((sum, value) => sum + value, 0);

  const formattedLocation = (location) => {
    if (!location || typeof location !== 'string') {
      return '';
    }
    const parts = location?.split(',')?.map(part => part?.trim());
    const city = parts[0];
    const rest = parts?.slice(1)?.join(', ');
    return rest ? `${city} [ ${rest} ]` : city;
  };

  return (
    <div className='client-main-banner'>
      {/* autoplay: true,arrows: false,pagination: false */}
      <Splide options={{ gap: '1rem', perPage: 1, type: 'loop', autoplay: true, arrowPath: 'M23.478 21.5568H10.9243V18.4428H23.478L18.6633 13.3157L20.7311 11.1138L29.0757 19.9998L20.7311 28.8858L18.6633 26.6838L23.478 21.5568V21.5568Z' }}>
        {hasPermissions(['google_analytics']) && <SplideSlide>
          <div className="client-banner-block insight-card" style={{ '--bg-img': `url(${trafficImg})` }}>
            {loading ? <div className='text-center'><Spinner animation="border" variant="light" /></div> : <div className='row g-2'>
              <div className='col-md-4 col-lg-3 d-sm-none d-md-block'>
                <div className='card keywords-insight-card'>
                  <h6>Total Visitors</h6>
                  <img src={require("../../assets/images/total-visitors.png")} alt="" />
                  <h3>{notificationData?.totalVisitor ? formatMoney(notificationData?.totalVisitor) : 0} <span>Visitors</span></h3>
                </div>
              </div>
              <div className='col-md-8 col-lg-9'>
                <div className='row g-2'>
                  <div className='col-6 d-sm-block d-none d-md-none'>
                    <div className='card keywords-insight-card'>
                      <h6>Total Visitors</h6>
                      <img src={require("../../assets/images/total-visitors.png")} alt="" />
                      <h3>{notificationData?.totalVisitor ? formatMoney(notificationData?.totalVisitor) : 0} <span>Visitors</span></h3>
                    </div>
                  </div>
                  <div className='col-sm-6'>
                    <div className='card keywords-insight-card'>
                      <h6>Avg. Session Duration</h6>
                      <img src={require("../../assets/images/duration.webp")} alt="" />
                      <h3>{notificationData?.avgSessionDuration ? notificationData?.avgSessionDuration : '0s'}</h3>
                    </div>
                  </div>
                  <div className='col-md-6'>
                    <div className='card'>
                      <h6>Highest Impression Page</h6>
                      {notificationData?.highestImpPage ? <ul className='keyword-count-list impression-list'>
                        <li style={{ '--color': '#000000', '--bgcolor': '#FFD54B' }}><Link to={notificationData?.highestImpPage}>{notificationData?.highestImpPage}</Link></li>
                      </ul> : <div className='not-found'>No Data Found</div>}
                    </div>
                  </div>
                </div>
              </div>
            </div>}
          </div>
        </SplideSlide>
        }
        {totalConversions ? <SplideSlide>
          <div className="client-banner-block conversions-banner" style={{ '--bg-img': `url(${conversionsImg})` }}>
            {loading ? <div className='text-center'><Spinner animation="border" variant="light" /></div> : <div className='row g-2'>
              <div className='col-md-12 col-lg-10 mx-auto'>
                <div className='card'>
                  {totalConversions ? <div className='row g-2 align-items-center'>
                    <div className='col-md-4 col-lg-3'>
                      <div className='card-content'>
                        <h6>Total Conversions</h6>
                        <h3>{totalConversions ? formatMoney(totalConversions) : 0}</h3>
                      </div>
                    </div>
                    <div className='col-md-8 col-lg-9'>
                      <ul className='conversions-list'>
                        {notificationData?.conversions && Object.entries(notificationData.conversions)?.map(([keyName, value], i) => {
                          const icons = [<Page0Icons />, <Page1Icons />, <Page2Icons />, <Page3Icons />, <Page0Icons />, <Page1Icons />, <Page2Icons />, <Page3Icons />]
                          return (
                            <li key={i}><div className='icon-title'>{icons[i]}{keyName}</div> <span>{value ?? 0}</span></li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                    : <div className='not-found'>No Data Found</div>}
                </div>
              </div>
            </div>}
          </div>
        </SplideSlide> : ''}
        {hasPermissions(['keyword_ranking', 'view_keyword_ranking']) &&
          <SplideSlide>
            <div className="client-banner-block" style={{ '--bg-img': `url(${keywordImg})` }}>
              {loading ? <div className='text-center'><Spinner animation="border" variant="light" /></div> : <div className='row g-2'>
                <div className='col-lg-3 d-sm-none d-lg-block'>
                  <div className='card keywords-insight-card'>
                    <h6>Keywords Insight</h6>
                    <img src={require("../../assets/images/location-img.png")} alt="" />
                    <h5 className='mb-0'>{formattedLocation(notificationData?.keywordInsLoc) ?? ''}</h5>
                  </div>
                </div>
                <div className='col-lg-9'>
                  <div className='row g-2'>
                    <div className='col-sm-6 d-sm-block d-none d-lg-none'>
                      <div className='card keywords-insight-card'>
                        <h6>Keywords Insight</h6>
                        <img src={require("../../assets/images/location-img.png")} alt="" />
                        <h5 className='mb-0'>{formattedLocation(notificationData?.keywordInsLoc) ?? ''}</h5>
                      </div>
                    </div>
                    <div className='col-lg-6 order-3 order-lg-2'>
                      <div className='card'>
                        <h6>Top Keywords</h6>
                        {notificationData?.topThreeKeywords?.length > 0 ? <ul className='keyword-count-list'>
                          {isArrayValid(notificationData?.topThreeKeywords)?.map((el, index) => {
                            const color = ['#FFD54B', '#E1E1E2', '#F6B191']
                            return (
                              <li key={index} style={{ '--color': color[index] }}>{el}</li>
                            )
                          })}
                        </ul> : <div className='not-found'>No Data Found</div>}
                      </div>
                    </div>
                    <div className='col-sm-6'>
                      <div className='card'>
                        <ul className='total-keyword-list'>
                          <li><KeywordsIcons />Keywords in top 10 position <span>{notificationData?.totalTopTenKeyword ?? 0}</span></li>
                          <li><ImprovedKeywordsIcons />Total Improved Keywords <span>{notificationData?.totalImprovedKeywords ?? 0}</span></li>
                          <li><DroppedKeywordsIcons />Total Dropped Keywords <span>{notificationData?.totalKeywordDropped ?? 0}</span></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>}
            </div>
          </SplideSlide>
        }
        {notificationData?.pryTrafficSrcLoc ? <SplideSlide>
          <div className="client-banner-block location-banner" style={{ '--bg-img': `url(${locationImg})` }}>
            {loading ? <div className='text-center'><Spinner animation="border" variant="light" /></div> : <div className='row g-2'>
              <div className='col-md-9 col-lg-7 mx-auto'>
                <div className='card'>
                  {notificationData?.pryTrafficSrcLoc ? <>
                    <div className='card-content'>
                      <h6>Primary Traffic Source Location</h6>
                      <h3>{notificationData?.pryTrafficSrcLoc ?? ''}</h3>
                    </div>
                    <img src={require("../../assets/images/location-round.png")} alt="" />
                  </>
                    : <div className='not-found'>No Data Found</div>}
                </div>
              </div>
            </div>}
          </div>
        </SplideSlide> : ''}
      </Splide>
    </div>
  )
}

export default Mainbanner