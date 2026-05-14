import { useEffect, useState } from 'react'
import { PaymentTransactions } from '../../../services/subscription';
import ServicesTransactionsTableList from './services-transactions-table';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { errorToast, isArrayValid } from '../../../helper';
import { GetEnterpriseBalance } from '../../../services/wp-subscription';
import { CheckWpUser } from '../../../services/user';
import usePermission from '../../../helper/usePermission';
import { CoupenCard } from './data';
import moment from 'moment';

const SubscriptionsPage = ({ invoiceDownload }) => {
  const navigate = useNavigate();
  const { role, userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const [loading, setLoading] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [planBanner, setPlanBanner] = useState(null);
  const [freePlan, setFreePlan] = useState(null);
  const [planDataList, setPlanDataList] = useState(null);

  useEffect(() => {
    const userSubDetails = isArrayValid(userInfo?.user_sub_details)?.map(item => {
      const subscription = JSON.parse(item?.subscription_json);
      return {
        is_free: subscription?.is_free,
        ...item
      };
    });
    const freePlan = userSubDetails?.find(item => item?.is_active === 1 && item?.is_free === 1);
    const seoCategory = userSubDetails?.filter(item => item?.sub_category?.default_name === 'seo');
    const socialCategory = userSubDetails?.filter(item => item?.sub_category?.default_name === 'social_and_ads');
    const digitalCategory = userSubDetails?.filter(item => item?.sub_category?.default_name === 'digital');

    setPlanBanner(prevState => ({
      ...prevState,
      digital_plan: digitalCategory?.length > 0 && socialCategory?.length === 0 || seoCategory?.length === 0,
      free_seo_social: freePlan ? true : false,
      seo_plan: seoCategory?.length > 0 && socialCategory?.length === 0,
      social_plan: socialCategory?.length > 0 && seoCategory?.length === 0,
      seo_social: seoCategory?.length > 1 && socialCategory?.length > 1,
    }));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  useEffect(() => {
    GetTransactionsList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const today = moment();
  const GetTransactionsList = async () => {
    try {
      setLoading(true);
      var { data, status } = await PaymentTransactions();
      if (status == 200) {
        const subTransactions = Array.isArray(data?.data?.subTransactions) ? data?.data?.subTransactions : [];
        const filteredSubscriptions = subTransactions?.filter((item) => {
          const expiry = moment(item?.sub_expiry_date, "YYYY-MM-DD HH:mm:ss");
          const diffDays = today.diff(expiry, "days");

          // Keep if expiry is in future or expired ≤ 30 days ago
          return diffDays <= 30;
        });

        const whatsappTransactions = Array.isArray(data?.data?.whatsappTransactions) ? data?.data?.whatsappTransactions : [];
        const freePlanList = subTransactions?.find(el => el?.is_active === 1 && el?.subscription?.is_free === 1)
        setFreePlan(freePlanList);
        setPlanDataList({
          seoPlan: filteredSubscriptions,
          wpPlan: whatsappTransactions?.length > 0 ? whatsappTransactions[0] : null,
        });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    const hasRequiredPermissions = hasPermissions(["wp_ai_chatbot", "wp_billing"]);
    if (hasRequiredPermissions && !['super_admin', 'executive', 'others', 'client'].includes(role)) {
      // GetWpUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userPermissions]);

  const GetWpUser = async () => {
    try {
      const { data, status } = await CheckWpUser();
      if (status === 200) {
        localStorage.setItem('wp_user_limit', data?.data);
        if (data?.data === true) {
          GetWpServicesList();
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const GetWpServicesList = async () => {
    try {
      var { data, status } = await GetEnterpriseBalance();
      if (status == 200) {
        setPlanDataList((prev) => ({
          ...prev,
          wpPlan: {
            ...prev.wpPlan,
            ...data?.data,
          },
        }));
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const SubscriptionBanner = ({ title, subtitle, buttonText, buttonAction, footerText, imageSrc }) => {
    //  style={{ backgroundImage: `url(${imageSrc})` }}
    return (
      <div className="subscriptions-top-banner">
        <div className="content-block">
          <div className="content-text">
            <h3>{title}</h3>
            <h6>{subtitle}</h6>
            <button className="btn-sm btn btn-green" onClick={buttonAction}> {buttonText} </button>
          </div>
          {footerText && (
            <div className='free-plan-text mt-2'>
              <img src={require('../../../assets/images/progress-bar.webp')} alt="" />
              <h6 className="mb-0">{footerText}</h6>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className='subscriptions-pages'>
        <div className='row mb-4 g-3'>
          <div className='col-md-4 col-xxl-3'>
            <div className='coupen-card-block'>
              <CoupenCard />
            </div>
          </div>
          <div className='col-md-8 col-xxl-9'>
            {planBanner?.free_seo_social ? <>
              <SubscriptionBanner
                title={`Your FREE+ Plan Expires in ${freePlan?.validity ? freePlan?.validity : ''} Days!`}
                subtitle="Subscribe Now & Boost Your SEO and Social Media 🚀"
                buttonText="Upgrade Now and Unlock More Features"
                buttonAction={() => navigate('/subscription-plan')}
                // footerText={`Stay cool, we've got a ${freePlan?.validity ? freePlan?.validity : ''}-day money-back guarantee!`}
                imageSrc={require('../../../assets/images/free-plan.webp')}
              />
            </> : planBanner?.digital_plan ? <>
              <SubscriptionBanner
                title={<>You're All Set with <strong>DM Cockpit!</strong></>}
                subtitle={<>Access Keyword Ranking, Audits, Performance Marketing, Social Media Insights, Scheduling,<br /> Reporting and more—all in one plan. Stay tuned for new features and exclusive content!</>}
                buttonText="Explore Your Dashboard Now"
                buttonAction={() => navigate('/projects-dashboard')}
                imageSrc={require('../../../assets/images/seo-social.webp')}
              />
            </> : planBanner?.social_plan ? <>
              <SubscriptionBanner
                title={<>Welcome to the Social Media Powerhouse with <strong>DM Cockpit!</strong></>}
                subtitle={<>You're now equipped with the tools to supercharge your social media strategy 🚀<br /> Want to take your SEO game to the next level? Try our SEO tools FREE for 7 Days!</>}
                buttonText="Activate Your Free SEO Trial Now"
                buttonAction={() => { navigate('/subscription-plan'); localStorage.setItem('sub_cat_id', 'seo') }}
                imageSrc={require('../../../assets/images/social-media.webp')}
              />
            </> : planBanner?.seo_plan ? <>
              <SubscriptionBanner
                title={<>Welcome to Unlimited SEO Power with <strong>DM Cockpit!</strong></>}
                subtitle="Start Exploring Your New Tools 🚀 You can Try our FREE Social Media for 7 Days!"
                buttonText="Activate Your Free Social Trial Now"
                buttonAction={() => { navigate('/subscription-plan'); localStorage.setItem('sub_cat_id', 'social_and_ads') }}
                imageSrc={require('../../../assets/images/seo.webp')}
              />
            </> : planBanner?.seo_social ? <>
              <SubscriptionBanner
                title={<>You're All Set with <strong>DM Cockpit!</strong></>}
                subtitle={<>Enjoy the Best of Both Worlds with Unlimited SEO & Social Media Power 🚀 Keep an eye on your dashboard,<br /> for upcoming features and exclusive content!</>}
                buttonText="Explore Your Dashboard Now"
                buttonAction={() => navigate('/projects-dashboard')}
                imageSrc={require('../../../assets/images/seo-social.webp')}
              />
            </> : <SubscriptionBanner
              title={<>You're All Set with <strong>DM Cockpit!</strong></>}
              subtitle={<>Enjoy the Best of Both Worlds with Unlimited SEO & Social Media Power 🚀 Keep an eye on your dashboard,<br /> for upcoming features and exclusive content!</>}
              buttonText="Explore Your Dashboard Now"
              buttonAction={() => navigate('/projects-dashboard')}
              imageSrc={require('../../../assets/images/seo-social.webp')}
            />
            }
          </div>
        </div>
        {/* <div className='plan-card-block'>
          <h5 className='plan-card-title'>Your Plans</h5>
          {loading ? <LoadingMessage className="page-loading" /> : <div className='row g-3'>
            {isArrayValid(planDataList?.seoPlan)?.map((item, i) => {
              const colClass = planDataList?.seoPlan?.length > 2 ? 'col-lg-6 col-xxl-4' : 'col-lg-6 col-xl-6';
              return (
                <div className={colClass} key={i}>
                  <SeoPlanCard
                    data={item}
                    GetTransactionsList={GetTransactionsList}
                  />
                </div>
              );
            })}
            <div className={planDataList?.seoPlan?.length > 1 ? 'col-lg-6 col-xxl-4' : 'col-lg-6 col-xl-6'}>
              <WpPlanCard
                data={planDataList?.wpPlan}
              />
            </div>
          </div>}
        </div> */}
        <ServicesTransactionsTableList invoiceDownload={invoiceDownload} planDataList={planDataList} GetTransactionsList={GetTransactionsList} cardLoading={loading} />
      </div>
    </>
  )
}

export default SubscriptionsPage