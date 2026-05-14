import { useEffect, useState } from 'react'
import { Nav, Tab } from 'react-bootstrap';
import { isArrayValid, LoadingMessage } from '../../../helper';
import { ConnectedIconsSucces } from '../../../components/icons/icons';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { connectionsData, tabsData } from '../../../pages/All-Connections/list-data';

const AllConnections = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [connectionToken, setConnectionToken] = useState("");
  const [filteredConnections, setFilteredConnections] = useState([]);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [activeTab, setActiveTab] = useState("seo")

  useEffect(() => {
    if (isArrayValid(connectionsData)) {
      const connectionsArrList = isArrayValid(connectionsData)?.map(item => ({
        ...connectionToken,
        ...item
      }));
      setFilteredConnections(connectionsArrList);
    }
  }, [connectionsData, connectionToken]);


  useEffect(() => {
    const obj = {
      "id": "b2e86950-deba-4e55",
      "title": "demo",
      "is_ranking_setup": 1,
      "seo_status": 2,
      "is_g_ads": 1,
      "is_ga4": 1,
      "is_gsc": 1,
      "is_fb_ads": 1,
      "is_insight_fb": 1,
      "is_insight_insta": 1,
      "is_linkedin": 1,
      "is_youtube": 1,
      "backlink_status": 1
    }
    setConnectionToken({
      project_name: obj?.title,
      ...obj,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const decConnectButton = (item) => {
    return (
      <>
        <button className='btn btn-sm btn-primary btn-connected' onClick={() => GetconnectedBtn(item)}>CONNECTED <ConnectedIconsSucces /></button>
      </>
    )
  }
  const renderConnectionItems = (items) => {
    return items?.map((item, index) => {
      return (
        <div className='col-sm-6 col-md-4 col-xl-3' key={index}>
          <div className='connection-item-list'>
            <div className='content-block'>
              <div className='connection-image'>
                <img src={item?.imgSrc} alt={item?.title} />
              </div>
              <div className='connection-text'>
                <h5>{item?.title}</h5>
                <div className='action-btn-block connections-page'>
                  {decConnectButton(item)}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    });
  };

  const GetconnectedBtn = async (item) => {
    if (connectionToken?.is_ranking_setup === 1 && item?.status_name === "keyword_setup") {
      navigate(`/demo/project/${id}/detail`);
    } else if (connectionToken?.seo_status === 2 && item?.status_name === "website_audit") {
      navigate(`/demo/project/${id}/seo-audit`);
    } else if (connectionToken?.backlink_status === 1 && item?.status_name === "backlink") {
      navigate(`/demo/project/${id}/backlink`);
    } else if (connectionToken?.is_ga4 === 1 && item?.status_name === "google_analytics") {
      navigate(`/demo/project/${id}/google-analytics`);
    } else if (connectionToken?.is_gsc === 1 && item?.status_name === "google_console") {
      navigate(`/demo/project/${id}/google-console`);
    } else if (connectionToken?.is_g_ads === 1 && item?.status_name === "google_ads") {
      navigate(`/demo/project/${id}/google-ads`);
    } else if (connectionToken?.is_fb_ads === 1 && item?.status_name === "meta_ads") {
      navigate(`/demo/project/${id}/facebook`);
    } else if (connectionToken?.is_insight_fb === 1 && item?.status_name === "facebook") {
      navigate(`/demo/project/${id}/facebook-insights`);
    } else if (connectionToken?.is_insight_insta === 1 && item?.status_name === "instagram") {
      navigate(`/demo/project/${id}/ins-insights`);
    } else if (connectionToken?.is_linkedin === 1 && item?.status_name === "linkedin") {
      navigate(`/demo/project/${id}/linkedin-insights`);
    } else if (connectionToken?.is_youtube === 1 && item?.status_name === "youtube") {
      navigate(`/demo/project/${id}/youtube`);
    }
  }
  return (
    <>
      <div className='connection-page-wrapper'>
        <div className='title-list-block'>
          <h5>Connection And Setup</h5>
        </div>
        <div className='service-title-block'>
          <h2>Welcome <span>{userInfo?.first_name ?? ''}</span>!</h2>
          <div className='project-name-block'>
            You Can Do <strong>Many Things</strong> With DM Cockpit.
          </div>
          <h6 className='mb-0'>Select What You Want To Accomplish First.</h6>
        </div>
        <Tab.Container id="left-tabs-example" defaultActiveKey='seo' activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
          <Nav variant="pills">
            {tabsData?.map(({ key, title, gradient, icon }) => (
              <Nav.Item key={key}>
                <Nav.Link eventKey={key} style={{ "--bg-gradient": gradient }}>
                  <div className="tab-nav-item">
                    <div className="nav-img">
                      <img src={icon} alt={title} />
                    </div>
                    <span>{title}</span>
                  </div>
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
          {loading ? (
            <LoadingMessage />
          ) : (
            <>
              <Tab.Content className='mb-4'>
                {tabsData?.map(({ key, categories }) => (
                  <Tab.Pane eventKey={key} key={key}>
                    {filteredConnections?.length > 0 ? (
                      categories?.map((category) =>
                        filteredConnections.some((item) => item?.category === category) && (
                          <div className="connection-items" key={category}>
                            <div className="row">
                              {renderConnectionItems(filteredConnections?.filter((item) => item?.category === category))}
                            </div>
                          </div>
                        )
                      )
                    ) : (
                      <div className="google-loading">No Data Found</div>
                    )}
                  </Tab.Pane>
                ))}
              </Tab.Content>
            </>)}
        </Tab.Container>
        <div className='card need-help-block mb-0'>
          <div className='title-list-block mb-4'>
            <h5 className='mb-0'><img src={require("../../../assets/images/help.png")} alt="" /> Need Help?</h5>
            <Link to="https://www.dmcockpit.com/help-center" target='_blank' className='ms-auto view-all-link'>View All Videos <i className="ri-arrow-right-s-line font-size-18"></i></Link>
          </div>
          <div className='row g-3 mb-4'>
            <div className='col-md-6 col-lg-4'>
              <div className='help-card'>
                <div className='card-img ratio ratio-16x9'>
                  <iframe className='w-full' src="https://www.youtube.com/embed/HGNG4eKEYo8?si=G2rJXngO0yUSILxD" title="YouTube video player"> </iframe>
                </div>
                <div className='card-content'>
                  <h6>Getting Started</h6>
                  <div className='sort-dec'>Learn how to sign up for an account on DM Cockpit.</div>
                </div>
              </div>
            </div>
            <div className='col-md-6 col-lg-4'>
              <div className='help-card'>
                <div className='card-img ratio ratio-16x9'>
                  <iframe className='w-full' src="https://www.youtube.com/embed/1_SyrrQ2UZA?si=PbnT2swcAJFUFLW9" title="YouTube video player"> </iframe>
                </div>
                <div className='card-content'>
                  <h6>Conducting Keyword Research</h6>
                  <div className='sort-dec'>Learn how to conduct Keyword Research on DM Cockpit.</div>
                </div>
              </div>
            </div>
            <div className='col-md-6 col-lg-4'>
              <div className='help-card'>
                <div className='card-img ratio ratio-16x9'>
                  <iframe className='w-full' src="https://www.youtube.com/embed/rsl0ioYtSaY?si=RcjvfzdM4xfwbkV7" title="YouTube video player"> </iframe>
                </div>
                <div className='card-content'>
                  <h6>Adding Competitor's Website</h6>
                  <div className='sort-dec'>Learn how to Add Competitor's Website on DM Cockpit.</div>
                </div>
              </div>
            </div>
          </div>
          <div className='text-center'>
            <button className='btn btn-sm btn-gray' onClick={() => window.open('https://www.dmcockpit.com/help-center', '_blank')}>Load More <i className="ri-arrow-right-s-line font-size-18"></i></button>
          </div>
        </div>
      </div>
    </>
  )
}

export default AllConnections