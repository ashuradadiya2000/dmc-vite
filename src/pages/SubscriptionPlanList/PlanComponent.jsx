import { formatMoney, isArrayValid } from "../../helper";
import { Accordion, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import getSymbolFromCurrency from 'currency-symbol-map';
import useMediaQuery from '../../helper/useMediaQuery';
import ConnectAdminModal from './ConnectAdmin-modal';
import { useSelector } from 'react-redux';
import { BlueTickIcon, RedCrossIcon, SuccessIcon } from "../../components/icons/icons";

const PlanComponent = ({ planListData, selectCurrency, selectedCategory, addPayment, isLoadingIndex, setConnectShow, connectShow, activePlan, currentDigitalPlan, noDigitalPlan, planData, mobilePlanData, activeTab, setActiveTab }) => {
  const isMobile = useMediaQuery(1024);
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);
  const handleConnectClose = () => setConnectShow(false);
  const { role } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);

  const isSpecialCategory = selectedCategory?.default_name === 'special_plans';
  const isDigitalCategory = selectedCategory?.default_name === 'digital';
  const userSubDetails = userInfo?.user_sub_details || [];
  const allPlanDeActive = userSubDetails?.every(item => item?.is_active === 0);

  return (
    <>
      <div className="plan-content-box">
        {planListData?.length > 0 ? <>
          <div className="row g-3 gy-4 justify-content-center plan-list-block">
            {isArrayValid(planListData)?.map((item, index) => {
              const grid1 = planListData?.length == 1
              const locationCurrency = ipLocationInfo?.country_code === "IN" ? ipLocationInfo?.currency?.toLowerCase() : selectCurrency?.value?.toLowerCase()
              const currencySymbol = getSymbolFromCurrency(locationCurrency);
              const currencyValue = selectCurrency?.value === 'aud' ? 'A' : selectCurrency?.value === 'cad' ? 'C' : '';
              const activeBox = isArrayValid(activePlan)?.find((ele) => ele == item?.id);
              const isNoDigitalPlan = isSpecialCategory && noDigitalPlan && item?.sub_cat_id === 3
              const isDigitalPlan = isSpecialCategory && currentDigitalPlan && (item?.sub_cat_id === 1 || item?.sub_cat_id === 2);
              const isButtonDisabled = isLoadingIndex === index || activeBox === item?.id || (!isSpecialCategory && !isDigitalCategory && currentDigitalPlan) || (!isSpecialCategory && isDigitalCategory && noDigitalPlan) || (!allPlanDeActive && isNoDigitalPlan) || isDigitalPlan || role === 'sub_admin';
              return (
                <div key={index} className={`col-${grid1 ? '12 col-sm-6 col-md-4' : '12 col-sm-6 col-xl'}`}>
                  <div className={`plan-details ${activeBox ? 'is_active' : ''}`}>
                    <div className="content-block">
                      {item?.tag ?
                        <div className='popular-plan-box'><div className='popular-plan'><span>{item?.tag}</span></div></div>
                        : ''
                      }
                      <h5>{item?.name}</h5>
                      {item?.is_free == 1 ? <h4 className="price plan-price-range">{item?.validity} Days Free</h4> :
                        <>
                          <h4 className="price plan-price-range">
                            {currencyValue}
                            {currencySymbol}
                            {item?.keyword_range?.[locationCurrency] ? formatMoney(item?.keyword_range?.[locationCurrency]) : 0}
                            <span>{activeTab === 'monthly' ? '/per mo' : '/3 years'}</span>
                          </h4>
                        </>
                      }
                      <div className={`action-btn-block ${isButtonDisabled ? 'disabled' : ''}`}>
                        {/* <span className='all-features' onClick={() => handleScrollSection('features')}>See all features... <i className="ri-arrow-right-line"></i></span> */}
                        <button className={`btn btn-green ${activeBox == item?.id ? 'bg-current' : ''}`} disabled={isButtonDisabled} type="submit" onClick={() => { addPayment(item?.id, item, index) }}>
                          {activeBox == item?.id ? 'Current Plan' : item?.is_free == 1 ? 'Try For Free' : 'Upgrade now'}{isLoadingIndex == index && <Spinner className="ms-2" size='sm' />}
                        </button>
                      </div>
                    </div>
                    <div className="feature-list-block">
                      {item?.feature_list?.label && <div className='feature-list-label'>{item?.feature_list?.label}</div>}
                      {item?.feature_list?.list && <ul className='feature-list-item mt-2'>
                        {isArrayValid(item?.feature_list?.list)?.map((el, i) => {
                          return (
                            <>
                              {el?.value && <li key={i}>{el?.checkbox ? <SuccessIcon /> : ''}{el?.value}
                                {el?.tooltip && <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{el?.tooltip ? el?.tooltip : ''}</Tooltip>} >
                                  <i className="ri-question-line tooltip-icon"></i>
                                </OverlayTrigger>}
                              </li>}
                            </>
                          )
                        })}
                      </ul>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className='plan-details-name' id='features'><span>Detailed Plans</span></div>
          {isMobile ? <>
            <Accordion className='plan-features-block'>
              {isArrayValid(mobilePlanData)?.map((items, i) => {
                return (
                  <div className='mobile-plan-list'>
                    <Accordion.Item eventKey={i}>
                      <Accordion.Header>
                        {isArrayValid(items?.featureList)?.map((item, index) => {
                          return (
                            <div key={index} className={item?.id == 1 ? 'free-plan-item mobile-plan-item' : 'mobile-plan-item'}>
                              {item?.name}
                            </div>
                          );
                        })}
                      </Accordion.Header>
                      <Accordion.Body>
                        {isArrayValid(items?.arrList)?.map((item, index) => {
                          return (<>
                            <div key={index} className='accordion-list'>
                              <div className='accordion-header'>{item?.featureName} </div>
                              <div className='accordion-body accordion-table'>
                                {isArrayValid(item?.featureItems)?.map((ele) => {
                                  return (
                                    <ul>
                                      <li className='feature-name'>
                                        <div className='tooltip-with-text'>
                                          <span>{ele?.label}</span>
                                          {ele?.tooltip && <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{ele?.tooltip}</Tooltip>} >
                                            <i className="ri-question-line tooltip-icon"></i>
                                          </OverlayTrigger>}
                                        </div>
                                      </li>
                                      {isMobile ? <>
                                        {isArrayValid(ele?.list)?.slice(0, 2)?.map((el, i) => {
                                          return (
                                            <li key={i}>
                                              {el?.type == "input" ? (
                                                <>
                                                  <span className="icons text-value">{el?.value}</span></>
                                              ) : (
                                                <>
                                                  {el?.type == "checkbox" && el?.value == 1 ? (
                                                    <>
                                                      <span className="icons" style={{ color: "#198754" }}>
                                                        <BlueTickIcon />
                                                      </span>
                                                    </>
                                                  ) : el?.type == "checkbox" ? (
                                                    <>
                                                      <span className="icons"><RedCrossIcon /></span>
                                                    </>
                                                  ) : '-'}
                                                </>
                                              )}</li>
                                          )
                                        })}
                                      </> : <>
                                        {isArrayValid(ele?.list)?.map((el, i) => {
                                          return (
                                            <li key={i}>
                                              {el?.type == "input" ? (
                                                <>
                                                  <span className="icons text-value">{el?.value}</span></>
                                              ) : (
                                                <>
                                                  {el?.type == "checkbox" && el?.value == 1 ? (
                                                    <>
                                                      <span className="icons" style={{ color: "#198754" }}>
                                                        <BlueTickIcon />
                                                      </span>
                                                    </>
                                                  ) : el?.type == "checkbox" ? (
                                                    <>
                                                      <span className="icons"><RedCrossIcon /></span>
                                                    </>
                                                  ) : '-'}
                                                </>
                                              )}</li>
                                          )
                                        })}
                                      </>}
                                    </ul>
                                  )
                                })}
                              </div>
                            </div>
                          </>);
                        })}
                        <div className='plan-action-btn'>
                          {isArrayValid(items?.featureList)?.map((item, index) => {
                            const activeBox = isArrayValid(activePlan)?.find((ele) => ele == item?.id);
                            const isNoDigitalPlan = isSpecialCategory && noDigitalPlan && item?.sub_cat_id === 3
                            const isDigitalPlan = isSpecialCategory && currentDigitalPlan && (item?.sub_cat_id === 1 || item?.sub_cat_id === 2)
                            const isButtonDisabled = isLoadingIndex === index || activeBox === item?.id || (!isSpecialCategory && !isDigitalCategory && currentDigitalPlan) || (!isSpecialCategory && isDigitalCategory && noDigitalPlan) || (!allPlanDeActive && isNoDigitalPlan) || isDigitalPlan || role === 'sub_admin';
                            return (
                              <button className={`btn btn-green ${activeBox == item?.id ? 'bg-current' : ''}`} disabled={isButtonDisabled} type="submit" onClick={() => { addPayment(item?.id, item, index) }}>
                                {activeBox == item?.id ? 'Current Plan' : item?.is_free == 1 ? 'Try For Free' : 'Upgrade now'}{isLoadingIndex == index && <Spinner className="ms-2" size='sm' />}
                              </button>
                            );
                          })
                          }
                        </div>
                      </Accordion.Body>
                    </Accordion.Item>
                  </div>
                )
              })}
            </Accordion>
          </> : <>
            <div className='plan-features-block accordion-table'>
              <ul className='plan-name-list'>
                <li className='feature-name'>
                  <h6>Plan</h6>
                  <div className="plan-dec">One Login, Endless Tools - and <strong>85% Savings</strong> with DM Cockpit</div>
                  <div className="plan-inner-tab nav">
                    <div className={`nav-item ${activeTab === 'monthly' ? 'active' : ''}`} onClick={() => setActiveTab('monthly')}>
                      <span>Monthly</span>
                    </div>
                    <div className={`nav-item ${activeTab === 'yearly' ? 'active' : ''}`} onClick={() => setActiveTab('yearly')}>
                      <span>3 Yearly <strong style={{ color: activeTab === 'yearly' ? "#ffffff" : '#5ad882' }}>(Save 85%)</strong></span>
                    </div>
                  </div>
                </li>
                {isArrayValid(planListData)?.map((item, index) => {
                  const activeBox = isArrayValid(activePlan)?.find((ele) => ele == item?.id);
                  const isNoDigitalPlan = isSpecialCategory && noDigitalPlan && item?.sub_cat_id === 3
                  const isDigitalPlan = isSpecialCategory && currentDigitalPlan && (item?.sub_cat_id === 1 || item?.sub_cat_id === 2);
                  const isButtonDisabled = isLoadingIndex === index || activeBox === item?.id || (!isSpecialCategory && !isDigitalCategory && currentDigitalPlan) || (!isSpecialCategory && isDigitalCategory && noDigitalPlan) || (!allPlanDeActive && isNoDigitalPlan) || isDigitalPlan || role === 'sub_admin';
                  const currencyValue = selectCurrency?.value === 'aud' ? 'A' : selectCurrency?.value === 'cad' ? 'C' : '';
                  const locationCurrency = ipLocationInfo?.country_code === "IN" ? ipLocationInfo?.currency?.toLowerCase() : selectCurrency?.value?.toLowerCase()
                  const currencySymbol = getSymbolFromCurrency(locationCurrency);
                  const colors = ['#1E90FF', '#00DED2', '#EBC912']
                  const color = colors[index % colors?.length];
                  return (
                    <li style={{ "--color": color, "--bg-color": color + '33', "--border": color + '38' }}>
                      <div className="plan-name-title">{item?.name}</div>
                      {item?.is_free == 1 ? <h4 className="plan-price-range">{item?.validity} Days Free</h4> :
                        <>
                          <h4 className="plan-price-range">
                            {currencyValue}
                            {currencySymbol}
                            {item?.keyword_range?.[locationCurrency] ? formatMoney(item?.keyword_range?.[locationCurrency]) : 0}
                            <span> <text className="text-uppercase">{locationCurrency ? locationCurrency : ''}</text>
                              {activeTab === 'monthly' ? '/month' : '/3 years'}</span>
                          </h4>
                        </>
                      }
                      <div className={`action-btn-block ${isButtonDisabled ? 'disabled' : ''}`}>
                        <button className={`btn btn-green ${activeBox == item?.id ? 'bg-current' : ''}`} disabled={isButtonDisabled} type="submit" onClick={() => { addPayment(item?.id, item, index) }}>
                          {activeBox == item?.id ? 'Current Plan' : item?.is_free == 1 ? 'Try For Free' : 'Upgrade now'}{isLoadingIndex == index && <Spinner className="ms-2" size='sm' />}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {isArrayValid(planData)?.map((item, index) => {
                return (<>
                  <div key={index} className='plan-feature-item'>
                    <div className='accordion-header'>
                      {item?.featureName}
                    </div>
                    <div className='accordion-body accordion-table'>
                      <div>
                        {isArrayValid(item?.featureItems)?.map((ele) => {
                          return (<>
                            <ul>
                              <li className={`feature-name`}>
                                <div className='tooltip-with-text'>
                                  <span className='text-truncate'>{ele?.label}</span>
                                  {ele?.tooltip && <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{ele?.tooltip}</Tooltip>} >
                                    <i className="ri-question-line tooltip-icon"></i>
                                  </OverlayTrigger>}
                                </div>

                              </li>
                              {isArrayValid(ele?.list)?.map((el, i) => {
                                const activeBox = isArrayValid(activePlan)?.includes(el?.subscription_id);
                                return (
                                  <li key={i} className={activeBox ? 'is_active' : ''}>
                                    {el?.type == "input" ? (
                                      <>
                                        <span className="icons text-value">{el?.value}</span></>
                                    ) : (
                                      <>
                                        {el?.type == "checkbox" && el?.value == 1 ? (
                                          <>
                                            <span className="icons" style={{ color: "#198754" }}>
                                              <BlueTickIcon />
                                            </span>
                                          </>
                                        ) : el?.type == "checkbox" ? (
                                          <>
                                            <span className="icons"><RedCrossIcon /></span>
                                          </>
                                        ) : '-'}
                                      </>
                                    )}</li>
                                )
                              })}
                            </ul>
                          </>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </>);
              })}
            </div>
          </>}
        </> : <div className="page-loading">No Data Found</div>}
      </div>
      <ConnectAdminModal
        show={connectShow}
        onHide={handleConnectClose}
      />
    </>
  );
};

export default PlanComponent;
