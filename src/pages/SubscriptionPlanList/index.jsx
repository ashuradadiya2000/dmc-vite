import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { SubCategoryList, SubscriptionAssignFree, planDetailsV2List, specialPlansList, subscriptionPayment } from "../../services/subscription";
import { Form, Tab } from "react-bootstrap";
import { DesktopPlanListData, errorToast, isArrayValid, LoadingMessage, MobilePlanListData } from "../../helper";
import { useSelector } from "react-redux";
import PlanComponent from "./PlanComponent";
import useMediaQuery from "../../helper/useMediaQuery";
import { OfferCodeIcons } from "../../components/icons/icons";

const SubscriptionPlan = ({ seoPlan, socialPlan, plan_category }) => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { userTypeInfo } = useSelector((state) => state?.userTypeInfo);
  const isMobile = useMediaQuery(1024);
  const navigate = useNavigate();
  const [planList, setPlanList] = useState(null);
  const [selectCurrency, setSelectCurrency] = useState({ value: 'usd', label: 'USD' });
  const [categoryList, setCategoryList] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [planLoading, setPlanLoading] = useState(false);
  const sub_cat_id = localStorage.getItem('sub_cat_id');
  const [isLoadingIndex, setIsLoadingIndex] = useState(null);
  const [activeTab, setActiveTab] = useState('monthly');
  const [activePlan, setActivePlan] = useState([]);
  const [planListData, setPlanListData] = useState([]);
  const [connectShow, setConnectShow] = useState(false);
  const [currentDigitalPlan, setCurrentDigitalPlan] = useState(false);
  const [noDigitalPlan, setNoDigitalPlan] = useState(false);
  const [planData, setPlanData] = useState([]);
  const [mobilePlanData, setMobilePlanData] = useState([]);
  const [freePlan, setFreePlan] = useState("");

  useEffect(() => {
    getCategoryList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const findCategory = (sub_cat_id, data) => {
    return data?.find(el => el?.default_name === sub_cat_id) ?? data?.find(el => el?.default_name === "special_plans");
  };

  const specialPlans = {
    id: 1,
    name: "Digital",
    default_name: "special_plans",
    created_at: null,
    updated_at: null
  };

  const getCategoryList = async () => {
    try {
      setCategoryLoading(true);
      var { data, status } = await SubCategoryList();
      if (status == 200) {
        const sortedPlan = [specialPlans, ...data?.data]?.filter(el => el?.default_name !== 'digital')
        const categoriesData = [
          ...sortedPlan?.filter(c => c.default_name === "special_plans"),
          ...sortedPlan?.filter(c => c.default_name === "digital"),
          ...sortedPlan?.filter(c => c.default_name !== "special_plans" && c.default_name !== "digital")
        ];
        setCategoryList(categoriesData);
        // if (categoriesData?.length > 0) {
        //   if (!seoPlan || !socialPlan) {
        //     var defaultCategory = findCategory(sub_cat_id, categoriesData);
        //   }
        //   if (seoPlan) {
        //     var defaultCategory = findCategory(plan_category, categoriesData);
        //     setSelectedCategory(defaultCategory);
        //     getNewPlanlist(defaultCategory?.id);
        //   } else if (socialPlan) {
        //     var defaultCategory = findCategory(plan_category, categoriesData);
        //     setSelectedCategory(defaultCategory);
        //     getNewPlanlist(defaultCategory?.id);
        //   } else if (defaultCategory) {
        //     setSelectedCategory(defaultCategory);
        //     if (sub_cat_id === 'special_plans') {
        //       getSpecialPlans(defaultCategory?.id);
        //     } else if (sub_cat_id) {
        //       getNewPlanlist(defaultCategory?.id);
        //     } else {
        //       getSpecialPlans(defaultCategory?.id);
        //     }
        //   }
        // }
        if (categoriesData?.length > 0) {

          let defaultCategory = null;

          // Case: SEO or Social Plan
          if (seoPlan || socialPlan) {
            defaultCategory = findCategory(plan_category, categoriesData);
            setSelectedCategory(defaultCategory);
            getNewPlanlist(defaultCategory?.id);
            return; // stop here
          }

          // Case: Normal category
          defaultCategory = findCategory(sub_cat_id, categoriesData);

          if (defaultCategory) {
            setSelectedCategory(defaultCategory);

            if (sub_cat_id === "special_plans") {
              getSpecialPlans(defaultCategory?.id);
            } else if (sub_cat_id) {
              getNewPlanlist(defaultCategory?.id);
            } else {
              getSpecialPlans(defaultCategory?.id);
            }
          }
        }

      }
      setCategoryLoading(false);
    } catch (error) {
      setCategoryLoading(false);
      errorToast(error);
    }
  };

  const getNewPlanlist = async (cat_id) => {
    try {
      setPlanLoading(true);
      const { data, status } = await planDetailsV2List(cat_id, userTypeInfo);
      if (status === 200) {
        setPlanList(data?.data);
      }
      setPlanLoading(false);
    } catch (error) {
      setPlanLoading(false);
      errorToast(error);
    }
  };
  const getSpecialPlans = async (is_allin_one) => {
    try {
      setPlanLoading(true);
      const { data, status } = await specialPlansList(is_allin_one);
      if (status === 200) {
        setPlanList(data?.data);
      }
      setPlanLoading(false);
    } catch (error) {
      setPlanLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (userInfo) {
      const userSubDetails = userInfo?.user_sub_details || [];
      const allPlanDeActive = userSubDetails?.every(item => item.is_active === 0);
      let currentPlanItem = null;
      let userData = [];
      if (allPlanDeActive) {
        currentPlanItem = [...userSubDetails]?.filter(item => item?.sub_tran_id != null)?.sort((a, b) => a?.sub_tran_id - b?.sub_tran_id)?.slice(-1)[0];
        userData = userSubDetails?.filter(item => item?.is_active === 0)?.map(item => item?.subscription_id);
      } else {
        currentPlanItem = userSubDetails?.find(item => item?.is_active === 1);
        userData = userSubDetails?.filter(item => item?.is_active === 1)?.map(item => item?.subscription_id);
      }
      if (userData?.length) {
        setActivePlan(userData);
      }

      const freeSubscription = currentPlanItem?.subscription_json && JSON.parse(currentPlanItem?.subscription_json);
      if (freeSubscription?.is_free === 0) {
        const currentPlanIsDigital = currentPlanItem?.sub_category?.default_name === 'digital';
        if (currentPlanIsDigital) {
          setCurrentDigitalPlan(true);
        } else {
          setNoDigitalPlan(true);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo, selectedCategory, planList]);

  useEffect(() => {
    const userSubDetails = userInfo?.user_sub_details
    const seoCategory = userSubDetails?.filter(item => item?.sub_category?.default_name === 'seo');
    const socialCategory = userSubDetails?.filter(item => item?.sub_category?.default_name === 'social_and_ads');
    const digitalCategory = userSubDetails?.filter(item => item?.sub_category?.default_name === 'digital');
    const planType = activeTab === 'monthly' ? planList?.monthly : planList?.annually;
    if (selectedCategory?.default_name === 'special_plans') {
      setPlanListData(planType);
    } else if (selectedCategory?.default_name === 'seo') {
      if (seoCategory?.length == 1) {
        const isFreePlanLocal = isArrayValid(seoCategory)?.some((item) => {
          if (item?.subscription_json) {
            const subscription = JSON.parse(item?.subscription_json);
            return subscription?.is_free ? true : false;
          }
        });
        if (isFreePlanLocal) {
          setPlanListData(planType);
        } else {
          setPlanListData(planType?.filter(item => item?.is_free !== 1));
        }
      } else if (seoCategory?.length === 0) {
        if (currentDigitalPlan) {
          const dataList = planType?.filter(item => item?.is_free !== 1);
          setPlanListData(dataList);
        } else {
          setPlanListData(planType);
        }
      } else {
        const dataList = planType?.filter(item => item?.is_free !== 1);
        setPlanListData(dataList);
      }
    } else if (selectedCategory?.default_name === 'social_and_ads') {
      if (socialCategory?.length === 1) {
        const isFreePlanLocal = isArrayValid(socialCategory)?.some((item) => {
          if (item?.subscription_json) {
            const subscription = JSON.parse(item?.subscription_json);
            return subscription?.is_free ? true : false;
          }
        });
        if (isFreePlanLocal) {
          setPlanListData(planType);
        } else {
          setPlanListData(planType?.filter(item => item?.is_free !== 1));
        }
      } else if (socialCategory?.length === 0) {
        if (currentDigitalPlan) {
          const dataList = planType?.filter(item => item?.is_free !== 1);
          setPlanListData(dataList);
        } else {
          setPlanListData(planType);
        }
      } else {
        const dataList = planType?.filter(item => item?.is_free !== 1);
        setPlanListData(dataList);
      }
    } if (selectedCategory?.default_name === 'digital') {
      if (digitalCategory?.length == 1) {
        const isFreePlanLocal = isArrayValid(digitalCategory)?.some((item) => {
          if (item?.subscription_json) {
            const subscription = JSON.parse(item?.subscription_json);
            return subscription?.is_free ? true : false;
          }
        });
        if (isFreePlanLocal) {
          setPlanListData(planType);
        } else {
          setPlanListData(planType?.filter(item => item?.is_free !== 1));
        }
      } else if (digitalCategory?.length === 0) {
        if (noDigitalPlan) {
          const dataList = planType?.filter(item => item?.is_free !== 1);
          setPlanListData(dataList);
        } else {
          setPlanListData(planType);
        }
      } else {
        const dataList = planType?.filter(item => item?.is_free !== 1);
        setPlanListData(dataList);
      }
    } else {
      // setPlanListData(planType);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo, selectedCategory, planList, activeTab]);

  const addPayment = async (id, obj, index) => {
    var tempObj = {
      keywordRangeId: null,
      subscriptionId: id,
      customerId: userInfo?.stripe_customer_id,
      priceId: null
    }
    if (obj?.selected) {
      tempObj['keywordRangeId'] = obj?.selected?.id
    } else {
      tempObj['keywordRangeId'] = obj?.keyword_range?.id
    }
    if (obj?.selected && obj?.selected?.p_gateway_json) {
      tempObj['priceId'] = obj?.selected?.p_gateway_json?.id
    } else {
      if (obj?.keyword_range?.p_gateway_json) {
        tempObj['priceId'] = obj?.keyword_range?.p_gateway_json?.id
      }
    }
    try {
      if (userInfo?.parent_id) {
        setConnectShow(true);
      } else if (obj?.is_free == 1) {
        setIsLoadingIndex(index);
        const payload = {
          keywordRangeId: tempObj?.keywordRangeId,
          subscriptionId: tempObj?.subscriptionId,
          sub_cat_id: obj?.sub_cat_id,
          sub_type: userTypeInfo,
          userId: userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id,
          pagePath: "subscription-plan"
        }
        var { data, status } = await SubscriptionAssignFree(payload);
        if (status === 200) {
          toast.success(data?.message);
          const setFeatures = (features) => {
            features.forEach(feature => localStorage.setItem(feature, true));
          };

          if (obj?.cat_default_name === 'seo') {
            setFeatures(['teams', 'rank_tracker', 'backlink_expiry', 'ga_or_gsc', 'website_audit']);
          } else if (obj?.cat_default_name === 'social_and_ads') {
            setFeatures(['teams', 'ga_or_gsc', 'paid_ads', 'social_media_profiles']);
          } else if (obj?.cat_default_name === 'digital') {
            setFeatures(['teams', 'rank_tracker', 'backlink_expiry', 'ga_or_gsc', 'website_audit', 'paid_ads', 'social_media_profiles']);
          }
          localStorage.setItem('free_plan', true);
          navigate(`/payment?key=services&checkuser=1`)
          setTimeout(() => {
            navigate(window.location.pathname)
          }, 300);
        }
      } else {
        setIsLoadingIndex(index);
        const formData = new FormData();
        formData.append('keywordRangeId', tempObj?.keywordRangeId)
        formData.append('subscriptionId', tempObj?.subscriptionId)
        formData.append('customerId', tempObj?.customerId)
        formData.append('priceId', tempObj?.priceId)
        formData.append('sub_cat_id', obj?.sub_cat_id)
        formData.append('sub_type', userTypeInfo)
        var { data, status } = await subscriptionPayment(formData);
        if (status === 200) {
          localStorage.removeItem('free_plan');
          //   window.open(data?.data?.data);
          const newTab = window.open("", "_blank");
          newTab.location.href = data?.data?.data;
        }
      }
      setIsLoadingIndex(null);
    } catch (error) {
      setIsLoadingIndex(null);

      if (userInfo?.parent_id) {
        toast.error('Connect Your admin to upgrade the plan');
      } else {
        errorToast(error);
      }
    }
  };

  useEffect(() => {
    if (planListData?.length > 0) {
      // Generate updated list for mobile or desktop view
      const updatedList = isMobile ? MobilePlanListData(planListData) : DesktopPlanListData(planListData);

      if (isMobile) {
        setMobilePlanData(updatedList);
      } else {
        setPlanData(updatedList);
      }

      const filteredPlans = selectedCategory ? planListData?.filter(item => item?.sub_cat_id === selectedCategory?.id) : planListData;

      const activeFreePlan = filteredPlans?.find(item => item?.is_free === 1);

      if (activeFreePlan) {
        setFreePlan(activeFreePlan);
        localStorage.setItem('freeplan_validity', activeFreePlan.validity);
      } else {
        setFreePlan('');
        localStorage.removeItem('freeplan_validity');
      }
    }
  }, [planListData, isMobile, activeTab, selectedCategory]);

  const handleToggle = () => {
    setActiveTab((prev) => (prev === "monthly" ? "yearly" : "monthly"));
  };

  const freePlans = localStorage.getItem("freePlan");

  return (
    <>
      {(seoPlan || socialPlan) ? <>
        {planLoading ? (
          <LoadingMessage className="page-loading" />
        ) : (
          <PlanComponent
            planListData={planListData}
            selectCurrency={selectCurrency}
            selectedCategory={selectedCategory}
            addPayment={addPayment}
            isLoadingIndex={isLoadingIndex}
            setConnectShow={setConnectShow}
            connectShow={connectShow}
            activePlan={activePlan}
            currentDigitalPlan={currentDigitalPlan}
            noDigitalPlan={noDigitalPlan}
            planData={planData}
            mobilePlanData={mobilePlanData}
            activeTab={activeTab}
          />
        )}
      </> : <>
        {/* {activePlanSatus ? '' : <div className="breadcrumb">
          <li><Link to="/project">Dashboard</Link></li>
          <li>Plans & Pricing</li>
        </div>} */}
        <div className="plan-list-wrapper">
          {/* <h1 className="plan-title">Plans & Pricing for <strong>{userTypeInfo}</strong> </h1> */}
          <div className="row plan-title-dec g-3">
            <div className="col-md-7">
              <h4>Select a Plan that Fits your <br /> <span>Online Marketing Goals!</span></h4>
            </div>
            <div className="col-md-5">
              <div className="offer-code-icons">
                {freePlans && <OfferCodeIcons />}
                <div className="dec-text">
                  Recover and Grow Your Traffic: See Why 8,000+ Professionals & Marketing Agencies choose DM Cockpit
                </div>
              </div>
            </div>
          </div>
          {categoryLoading ? <LoadingMessage className="page-loading" /> :
            <>
              {/* <div className="plan-select-text">Select <strong>a Plan that Fits your</strong> Online Marketing <strong>Goals!</strong></div>
              <div className="recover-text">
                Recover and Grow Your Traffic: See Why <br /> <strong>8,000+ Professionals & Marketing Agencies</strong> choose <strong>DM Cockpit</strong>
              </div>
              <div className="customers-trust-block">
                <span>Our Customers Trust in Us</span>
                <ul>
                  <li>
                    <Link to="https://www.capterra.com/p/10010147/DM-Cockpit/" target="_blank"><img src={require("../../assets/images/capterra.png")} alt="capterra" /></Link>
                  </li>
                  <li>
                    <Link to="https://www.g2.com/products/dm-cokcpit/review" target="_blank"><img src={require("../../assets/images/g2.png")} alt="g2" /></Link>
                  </li>
                  <li>
                    <Link to="https://www.getapp.com/marketing-software/a/dm-cockpit/" target="_blank"><img src={require("../../assets/images/getapp.png")} alt="getapp" /></Link>
                  </li>
                  <li>
                    <Link to="https://www.softwareadvice.com/marketing/dm-cockpit-profile/" target="_blank"><img src={require("../../assets/images/softwareadvice.png")} alt="softwareadvice" /></Link>
                  </li>
                  <li>
                    <Link to="https://www.trustpilot.com/review/dmcockpit.com" target="_blank"><img src={require("../../assets/images/trustPilot.png")} alt="trustPilot" /></Link>
                  </li>
                </ul>
                <span>4.9 out 5</span>
              </div> */}
              <Tab.Container activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
                <div className="tabs-with-currency">
                  {categoryList?.length > 0 ? <div className="select-category-list">
                    <ul className='category-link-tab-list'>
                      {isArrayValid(categoryList)?.map(item => (
                        <li key={item?.id} className={selectedCategory?.default_name === item?.default_name ? 'active' : ''}
                          onClick={() => {
                            setSelectedCategory(item);
                            if (item?.default_name === 'special_plans') {
                              getSpecialPlans(item?.id);
                            } else {
                              getNewPlanlist(item?.id);
                            }
                          }}>
                          {item?.name}
                        </li>
                      ))}
                    </ul>
                  </div> : ''}
                  <div className="plan-active-tab-block">
                    <span className={activeTab === "monthly" ? "active" : ""}>Monthly</span>
                    <Form.Check
                      type="switch"
                      id="billing-toggle"
                      checked={activeTab === "yearly"}
                      onChange={handleToggle}
                      className="custom-switch"
                    />
                    <span className={activeTab === "yearly" ? "active" : ""}>3 Yearly <strong style={{ color: "#5ad882" }}>(Save 85%)</strong></span>
                  </div>
                  {/* <Nav variant="pills" className="plan-inner-block">
                    <Nav.Item>
                      <Nav.Link eventKey="monthly"><span>Monthly</span></Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="yearly"><span>{selectedCategory?.default_name === 'special_plans' ? <>3 Yearly <strong style={{ color: "#5ad882" }}>(Save 90%)</strong></> : 'Yearly'}</span></Nav.Link>
                    </Nav.Item>
                  </Nav> */}
                </div>
                <Tab.Content>
                  {['monthly', 'yearly']?.map((tabKey) => {
                    return (
                      <Tab.Pane eventKey={tabKey} key={tabKey}>
                        {planLoading ? (
                          <LoadingMessage className="page-loading" />
                        ) : (
                          <PlanComponent
                            planListData={planListData}
                            selectCurrency={selectCurrency}
                            selectedCategory={selectedCategory}
                            addPayment={addPayment}
                            isLoadingIndex={isLoadingIndex}
                            setConnectShow={setConnectShow}
                            connectShow={connectShow}
                            activePlan={activePlan}
                            currentDigitalPlan={currentDigitalPlan}
                            noDigitalPlan={noDigitalPlan}
                            planData={planData}
                            mobilePlanData={mobilePlanData}
                            activeTab={activeTab}
                            setActiveTab={setActiveTab}
                          />
                        )}
                      </Tab.Pane>
                    );
                  })}
                </Tab.Content>
              </Tab.Container>
              {freePlan ? <>
                <svg viewBox="0 0 398.6 435.4" width="0" height="0"><clipPath id="blob1" clipPathUnits="objectBoundingBox" transform="scale(0.002508, 0.002296)"> <path className="st0" d="M332.3,48.8c32.6,18.1,58.5,49.4,64.7,83.7c6.3,34.3-7.1,71.5-15.8,107.1c-8.6,35.7-12.6,69.7-26,108.4 c-13.5,38.6-36.5,81.9-68,86.9c-31.4,5-71.5-28.3-117.1-41.8c-45.7-13.6-97.1-7.5-123.9-28.3c-26.7-20.8-28.9-68.5-35-115.4 c-6.2-46.8-16.4-92.6-8-138c8.3-45.3,35.3-90,74.7-105s91.3-0.3,136.9,9.6C260.4,25.8,299.7,30.6,332.3,48.8z" /> </clipPath> </svg>
                <div className="bottom-blob-card" style={{ clipPath: "url(#blob1)" }}>
                  <div className="text-center">
                    <h2>Stay Chill!</h2>
                    <p>Try Premium with Confidence - <strong>{freePlan?.validity ? freePlan?.validity : 0}-Day Refund Guarantee</strong></p>
                  </div>
                </div>
              </> : ''}
            </>
          }
        </div>
      </>}
    </>
  );
};

export default SubscriptionPlan;
