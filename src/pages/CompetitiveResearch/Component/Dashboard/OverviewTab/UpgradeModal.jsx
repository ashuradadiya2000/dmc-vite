import { useEffect, useState } from "react";
import { Button, Row, Col, Nav, Tab, Spinner } from "react-bootstrap";
import dmcockpitLogo from "../../../../../assets/images/competitive-research/icons/DetailPage/dmcockpit-logo-coupon.svg";
import { Link, useNavigate } from "react-router-dom";
import { RiSendPlaneFill } from "react-icons/ri";
import {
  specialPlansList,
  SubscriptionAssignFree,
  subscriptionPayment,
} from "../../../../../services/subscription";
import {
  errorToast,
  formatMoney,
  isArrayValid,
  LoadingMessage,
} from "../../../../../helper";
import getSymbolFromCurrency from "currency-symbol-map";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { COUPON_CODE_NAME } from "../../utils/constants";
const CouponCode = () => {
  return (
    <div
      className="coupon-code-container"
      onClick={() => {
        navigator.clipboard.writeText(COUPON_CODE_NAME);
        toast.success("Coupon Copied");
      }}
    >
      <div className="coupon-content">
        <div className="coupon-left">
          <img src={dmcockpitLogo} className="" alt=""/>
        </div>
        <div className="coupon-right">
          <div className="coupon-text">
            <span className="use-coupon-label">Use Coupon Code:</span>
            <div className="coupon-code">{COUPON_CODE_NAME}</div>
            <div className="coupon-validity">
              Offer valid for a limited time only!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
const UpgradeModal = () => {
  const [planList, setPlanList] = useState(null);
  const [planLoading, setPlanLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("monthly");
  const [connectShow, setConnectShow] = useState(false);
  const [isLoadingIndex, setIsLoadingIndex] = useState(null);
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { userTypeInfo } = useSelector((state) => state?.userTypeInfo);
  const [activePlan, setActivePlan] = useState([]);
  const [currentDigitalPlan, setCurrentDigitalPlan] = useState(false);
  const [noDigitalPlan, setNoDigitalPlan] = useState(false);
  const { role } = useSelector((state) => state?.user);
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);

  useEffect(() => {
    if (userInfo) {
      const userSubDetails = userInfo?.user_sub_details || [];
      const allPlanDeActive = userSubDetails?.every(
        (item) => item.is_active === 0
      );
      let currentPlanItem = null;
      let userData = [];
      if (allPlanDeActive) {
        currentPlanItem = [...userSubDetails]
          ?.filter((item) => item?.sub_tran_id != null)
          ?.sort((a, b) => a?.sub_tran_id - b?.sub_tran_id)
          ?.slice(-1)[0];
        userData = userSubDetails
          ?.filter((item) => item?.is_active === 0)
          ?.map((item) => item?.subscription_id);
      } else {
        currentPlanItem = userSubDetails?.find((item) => item?.is_active === 1);
        userData = userSubDetails
          ?.filter((item) => item?.is_active === 1)
          ?.map((item) => item?.subscription_id);
      }
      if (userData?.length) {
        setActivePlan(userData);
      }

      const freeSubscription =
        currentPlanItem?.subscription_json &&
        JSON.parse(currentPlanItem?.subscription_json);
      if (freeSubscription?.is_free === 0) {
        const currentPlanIsDigital =
          currentPlanItem?.sub_category?.default_name === "digital";
        if (currentPlanIsDigital) {
          setCurrentDigitalPlan(true);
        } else {
          setNoDigitalPlan(true);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo, planList]);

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
    getSpecialPlans("1");
    return () => {};
  }, []);
  const addPayment = async (id, obj, index) => {
    var tempObj = {
      keywordRangeId: null,
      subscriptionId: id,
      customerId: userInfo?.stripe_customer_id,
      priceId: null,
    };
    if (obj?.selected) {
      tempObj["keywordRangeId"] = obj?.selected?.id;
    } else {
      tempObj["keywordRangeId"] = obj?.keyword_range?.id;
    }
    if (obj?.selected && obj?.selected?.p_gateway_json) {
      tempObj["priceId"] = obj?.selected?.p_gateway_json?.id;
    } else {
      if (obj?.keyword_range?.p_gateway_json) {
        tempObj["priceId"] = obj?.keyword_range?.p_gateway_json?.id;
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
          pagePath:"competitive-research"
        };
        var { data, status } = await SubscriptionAssignFree(payload);
        if (status === 200) {
          toast.success(data?.message);
          const setFeatures = (features) => {
            features.forEach((feature) => localStorage.setItem(feature, true));
          };

          if (obj?.cat_default_name === "seo") {
            setFeatures([
              "teams",
              "rank_tracker",
              "backlink_expiry",
              "ga_or_gsc",
              "website_audit",
            ]);
          } else if (obj?.cat_default_name === "social_and_ads") {
            setFeatures([
              "teams",
              "ga_or_gsc",
              "paid_ads",
              "social_media_profiles",
            ]);
          } else if (obj?.cat_default_name === "digital") {
            setFeatures([
              "teams",
              "rank_tracker",
              "backlink_expiry",
              "ga_or_gsc",
              "website_audit",
              "paid_ads",
              "social_media_profiles",
            ]);
          }
          localStorage.setItem("free_plan", true);
          navigate(`/payment?key=services&checkuser=1`);
          setTimeout(() => {
            navigate(window.location.pathname);
          }, 300);
        }
      } else {
        setIsLoadingIndex(index);
        const formData = new FormData();
        formData.append("keywordRangeId", tempObj?.keywordRangeId);
        formData.append("subscriptionId", tempObj?.subscriptionId);
        formData.append("customerId", tempObj?.customerId);
        formData.append("priceId", tempObj?.priceId);
        formData.append("sub_cat_id", obj?.sub_cat_id);
        formData.append("sub_type", userTypeInfo);
        var { data, status } = await subscriptionPayment(formData);
        if (status === 200) {
          localStorage.removeItem("free_plan");
          window.open(data?.data?.data);
        }
      }
      setIsLoadingIndex(null);
    } catch (error) {
      setIsLoadingIndex(null);
       
      if (userInfo?.parent_id) {
        toast.error("Connect Your admin to upgrade the plan");
      } else {
        errorToast(error);
      }
    }
  };

  function getOriginalPrice(discountedPrice, discountPercent) {
    if (!discountedPrice || !discountPercent) return "-";
    const original = discountedPrice / (1 - discountPercent / 100);
    return original.toFixed();
  }
  const isSpecialCategory = true;
  const isDigitalCategory = false;

  return (
    <div className="upgrade-modal modal-content" id="cr-pricing-section-plans">
      <div className="border-0 pb-0 modal-header">
        <div className="modal-header-container-section">
          <div className="modal-header-left-section">
            <div className="upgrade-title">
              Upgrade Your Plan to
              <br />
              Unlock This Feature!
            </div>
            <p className="upgrade-subtitle mt-2">
              We’re offering an exclusive 30% discount on all premium plans.
              Don’t miss out—upgrade now and get full access to all features!
            </p>
          </div>
          <div className="brand-section">
            <CouponCode />
          </div>
        </div>
      </div>

      <div className="pt-3 modal-body">
        <div className="text-center mb-4">
          <h5 className="plans-title">
            Unlock Everything With These Discounted Plans:
          </h5>
        </div>
        <Tab.Container
          activeKey={activeTab}
          onSelect={(key) => setActiveTab(key)}
        >
          <div className="tabs-with-currency">
            <Nav variant="pills" className="plan-inner-block">
              <Nav.Item>
                <Nav.Link eventKey="monthly">
                  <span>Monthly</span>
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="yearly">
                  <span>Yearly</span>
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </div>
          {planLoading ? (
            <LoadingMessage className="page-loading" />
          ) : (
            <Tab.Content>
              <Row className="g-3 justify-content-center mt-6">
                {planList &&
                planList[activeTab === "yearly" ? "annually" : "monthly"]
                  ?.length > 0 ? (
                  planList[activeTab === "yearly" ? "annually" : "monthly"].map(
                    (plan, index) => {
                      const activeBox = isArrayValid(activePlan)?.find(
                        (ele) => ele == plan?.id
                      );
                      const isNoDigitalPlan =
                        isSpecialCategory &&
                        noDigitalPlan &&
                        plan?.sub_cat_id === 3;
                      const isDigitalPlan =
                        isSpecialCategory &&
                        currentDigitalPlan &&
                        (plan?.sub_cat_id === 1 || plan?.sub_cat_id === 2);
                      const isButtonDisabled =
                        isLoadingIndex === index ||
                        activeBox === plan?.id ||
                        (!isSpecialCategory &&
                          !isDigitalCategory &&
                          currentDigitalPlan) ||
                        (!isSpecialCategory &&
                          isDigitalCategory &&
                          noDigitalPlan) ||
                        isNoDigitalPlan ||
                        isDigitalPlan ||
                        role === "sub_admin";
                      const locationCurrency =
                        ipLocationInfo?.country_code === "IN"
                          ? ipLocationInfo?.currency?.toLowerCase()
                          : "US";
                      const currencySymbol =
                        getSymbolFromCurrency(locationCurrency);

                      return (
                        <Col
                          key={index}
                          lg={4}
                          md={6}
                          sm={12}
                          className="d-flex"
                        >
                          <div
                            className={` ${
                              plan.tag
                                ? "popular-container"
                                : "unpopular-container"
                            }`}
                          >
                            <div
                              className={`popular-label  ${
                                plan.tag ? "" : "hidden"
                              }`}
                              style={{
                                visibility: plan.tag ? "flex" : "hidden",
                              }}
                            >
                              MOST POPULAR PLAN
                            </div>
                            <div
                              className={`plan-card ${
                                plan.isPopular ? "popular-planx" : ""
                              }`}
                            >
                              <div className="plan-content">
                                <h6 className="plan-name">{plan.name}</h6>
                                <div className="plan-pricing">
                                  <span className="plan-price">
                                    {/* {getSymbolFromCurrency("usd")}
                                    {plan?.keyword_range?.["usd"]} */}
                                    {currencySymbol}
                                    {!plan?.selected &&
                                      formatMoney(
                                        plan?.selected?.[locationCurrency] ??
                                          plan?.keyword_range?.[
                                            locationCurrency
                                          ]
                                      )}
                                    {plan?.selected &&
                                      formatMoney(
                                        plan?.selected?.[locationCurrency] ??
                                          plan?.keyword_range?.[
                                            locationCurrency
                                          ]
                                      )}
                                  </span>
                                  <span className="plan-period">
                                    {activeTab === "monthly"
                                      ? "/month"
                                      : "/year"}
                                  </span>
                                </div>

                                <div className="plan-discount-info">
                                  <div className="discount-row">
                                    <span className="discount-label">
                                      Original Price:
                                    </span>
                                    <span className="discount-value ">
                                      {/* {getSymbolFromCurrency("usd")} */}
                                      {currencySymbol}
                                      {formatMoney(getOriginalPrice(
                                        plan?.selected?.[locationCurrency] ??
                                          plan?.keyword_range?.[
                                            locationCurrency
                                          ],
                                        30
                                      ))}
                                    </span>
                                  </div>
                                  <div className="discount-row">
                                    <span className="discount-label">Now:</span>
                                    <span className="discount-value green-text">
                                      {/* {getSymbolFromCurrency("usd")} */}
                                      {currencySymbol}
                                      {formatMoney(plan?.selected?.[locationCurrency] ??
                                          plan?.keyword_range?.[
                                            locationCurrency
                                          ])}(30% OFF)
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="plan-footer">
                                {/* <Button variant="dark" className="plan-button">
                      {plan.buttonText}
                    </Button> */}
                                <button
                                  className={`plan-button ${
                                    isButtonDisabled ? "opacity-80" : ""
                                  }`}
                                  type="button"
                                  onClick={() => {
                                    addPayment(plan?.id, plan, index);
                                  }}
                                  // disabled={
                                  //   isLoadingIndex === index ||
                                  //   activeBox === plan?.id
                                  // }
                                  disabled={isButtonDisabled}
                                >
                                  {/* {searchLoading ? (
                        <Spinner className="ms-2" size="sm" />
                      ) : (
                        <i className="ri-search-line text-base"></i>
                      )} */}
                                  {activeBox == plan?.id
                                    ? "Current Plan"
                                    : plan?.is_free == 1
                                    ? "Try For Free"
                                    : "Select plan"}
                                  {isLoadingIndex == index && (
                                    <Spinner className="ms-2" size="sm" />
                                  )}
                                </button>
                                <div
                                  className="contact-sales"
                                  style={{
                                    visibility: plan.hasContactSales
                                      ? "unset"
                                      : "hidden",
                                  }}
                                >
                                  or{" "}
                                  <Link
                                    href="https://www.dmcockpit.com/contact-us"
                                    target="_blank"
                                    className="contact-link"
                                  >
                                    contact sales
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Col>
                      );
                    }
                  )
                ) : (
                  <div className="page-loading">No Plans Found</div>
                )}
              </Row>
            </Tab.Content>
          )}
        </Tab.Container>

        <div className="text-center mt-10">
          <Link to={"/subscription-plan"}>
            <Button
              variant="primary"
              size="lg"
              className="main-cta-button"
              // onClick={()=>}
            >
              <RiSendPlaneFill /> Pick a Plan & Start Growing
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;
