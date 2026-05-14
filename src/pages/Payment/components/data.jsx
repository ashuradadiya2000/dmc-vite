import getSymbolFromCurrency from 'currency-symbol-map';
import moment from 'moment'
import { useNavigate } from 'react-router-dom';
import { errorToast, formatMoney } from '../../../helper';
import { cancelSubscription } from '../../../services/subscription';
import { useState } from 'react';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';

export const SeoPlanCard = ({ data, GetTransactionsList }) => {
  const navigate = useNavigate();
  const [showDelete, setShowDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const { role } = useSelector((state) => state?.user);
  const handleShowDelete = () => setShowDelete(true);

  const handlePlanNavigate = () => {
    navigate('/subscription-plan');
  }

  const handleCancelSubscription = async (sub_tran_id) => {
    try {
      if (sub_tran_id) {
        setDeleteLoading(true);
        const formData = new FormData();
        formData.append("sub_tran_id", sub_tran_id);
        const { data, status } = await cancelSubscription(formData);
        if (status === 200) {
          toast.success(data?.message);
          setShowDelete(false);
          GetTransactionsList();
        }
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      errorToast(error);
    }
  };

  const isSpecialPlan = data?.subscription?.is_sub_special === 1;
  const isFreePlan = data?.subscription?.is_free == 1 && data?.is_sub_trial == 0;
  const isDisabled = data?.sub_transaction?.is_sub_cancel === 1 || isFreePlan || data?.service_name || role === 'sub_admin';
  return (
    <>
      <div className='plan-details-cards' style={{ "--bg-color": '#F5F5F5' }}>
        <div className='plan-status-block'>
          <span className='plan-label mb-0'>Current Plan</span>
          <div className={`plan-status-btn ${data?.is_active == 1 ? '' : 'expired-btn'}`}>
            {data?.is_active == 1 ? 'Active' : 'Expired'}
          </div>
        </div>
        <div className='plan-name-block'>
          <div className='plan-names'>{data?.subscription?.name ?? ''}</div>
          <div className='plan-date'>Started: {moment(data?.sub_purchase_date)?.format('DD MMM, YYYY')}</div>
        </div>
        <div className='plan-status-block'>
          <div>
            <span className='plan-label mb-1'>{data?.sub_transaction?.is_sub_cancel === 1 ? 'Expiry Date' : 'Next Charge'}</span>
            <div className='plan-date' style={{ color: '#181818' }}>{moment(data?.sub_expiry_date)?.format('DD MMM YYYY')}</div>
          </div>
          <div className='plan-price'>{data?.subscription?.is_free == 1 ? <>{data?.validity} Days Free</> : <>
            {getSymbolFromCurrency(data?.sub_transaction?.currency)}{formatMoney(data?.amount) ?? 0} <span className='validity-name'>/{data?.validityType}</span>
          </>}
          </div>
        </div>
        <div className='plan-actions-block'>
          <button className='btn btn-purple' onClick={handlePlanNavigate}>
            Upgrade now
          </button>
          {(isSpecialPlan || isFreePlan) ?
            <div className='custom-tooltip' style={{ flex: "1" }}>
              <button className="btn btn-primary-outline w-100" disabled style={{ border: 0 }}>
                Cancel Subscription
                <span className='hover-tooltip'>{isSpecialPlan ? 'Special Plan' : isFreePlan ? 'Free Plan' : ''}</span>
              </button>
            </div>
            : <>
              {data?.sub_transaction?.is_sub_cancel === 1 ?
                <div className='custom-tooltip' style={{ flex: "1" }}>
                  <button className="btn btn-primary-outline w-100" disabled>
                    Cancel Subscription
                    <span className='hover-tooltip'>No Active Subscription</span>
                  </button>
                </div>
                :
                data?.subscription?.is_free == 0 && <button className='btn btn-primary-outline' disabled={isDisabled} onClick={handleShowDelete}>Cancel Subscription</button>
              }
            </>}
        </div>
      </div>
      <Modal backdrop="static" keyboard={false} show={showDelete} onHide={handleCloseDelete} centered size={'md'} className='detele-modal'>
        <div className="modal-body">
          <div className="delete-icons">
            <div className="icon-content">!</div>
          </div>
          <div className="content-block">
            <h5>Subscription!</h5>
            <div className="font-size-16">Are you sure, you want to cancel this subscription?</div>
          </div>
          <div className="action-btn text-center">
            <button type="button" onClick={handleCloseDelete} disabled={deleteLoading} className="btn btn-secondary btn-sm">I’ve Changed My Mind</button>
            <button type="button" disabled={deleteLoading} onClick={() => handleCancelSubscription(data?.sub_tran_id)} className="btn btn-danger btn-sm">
              Yes, Cancel {deleteLoading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export const WpPlanCard = ({ data }) => {
  const navigate = useNavigate();
  const handlePlanNavigate = () => {
    localStorage.setItem('project_message_over', true);
    navigate('/chatbot-ai?mode=show_wp_api');
  }

  return (
    <>
      <div className='plan-details-cards wp-plan-card' style={{ "--bg-color": '#05976A' }}>
        <div className='plan-name-block'>
          <div className='plan-names mb-0'>DM Captain AI</div>
        </div>
        <div className='plan-status-block'>
          <div>
            <div className='plan-label'>Available Message </div>
            <div className='plan-balance'>{data?.reach ?? 0}/{data?.totalAccBalance ?? 0}</div>
          </div>
          {data && <div className={`plan-status-btn ${data?.is_active == 1 ? '' : 'expired-btn'}`}>{data?.service_name && data?.is_active === 1 ? 'Active' : ''}</div>}
        </div>
        <div className='plan-actions-block'>
          <button className='btn btn-white' onClick={handlePlanNavigate}>Add More Messages</button>
        </div>
      </div>
    </>
  )
}

export const CoupenCard = () => {
  const freePlans = localStorage.getItem("freePlan");
  return (
    <>
      <svg width="470" height="294" viewBox="0 0 470 294" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M466.202 1.27588C465.101 0.438157 463.865 -0.000805497 462.608 2.32419e-06H199.324C197.783 0.00409352 196.281 0.670403 195.027 1.90636C193.773 3.14233 192.83 4.88656 192.327 6.89672C191.292 11.002 189.357 14.5608 186.79 17.0793C184.222 19.5977 181.151 20.9508 178.001 20.9508C174.851 20.9508 171.78 19.5977 169.213 17.0793C166.645 14.5608 164.71 11.002 163.675 6.89672C163.173 4.88656 162.229 3.14233 160.975 1.90636C159.721 0.670403 158.219 0.00409352 156.678 2.32419e-06H7.4216C6.44722 -0.000903756 5.48226 0.263124 4.58186 0.777061C3.68146 1.291 2.86326 2.04474 2.17404 2.99521C1.48481 3.94569 0.938066 5.07426 0.565034 6.31645C0.192002 7.55863 -2.21224e-07 8.89008 0 10.2347V283.765C-2.21224e-07 285.11 0.192002 286.441 0.565034 287.684C0.938066 288.926 1.48481 290.054 2.17404 291.005C2.86326 291.955 3.68146 292.709 4.58186 293.223C5.48226 293.737 6.44722 294.001 7.4216 294H156.653C158.194 293.996 159.696 293.33 160.95 292.094C162.204 290.858 163.148 289.113 163.65 287.103C164.685 282.998 166.62 279.439 169.188 276.921C171.755 274.402 174.826 273.049 177.976 273.049C181.126 273.049 184.197 274.402 186.765 276.921C189.332 279.439 191.267 282.998 192.302 287.103C192.805 289.113 193.748 290.858 195.002 292.094C196.256 293.33 197.758 293.996 199.299 294H462.583C463.558 294.001 464.522 293.737 465.422 293.223C466.323 292.709 467.14 291.955 467.829 291.004C468.518 290.054 469.064 288.925 469.437 287.683C469.809 286.441 470.001 285.11 470 283.765V10.2347C470.003 8.40986 469.652 6.6172 468.984 5.04213C468.316 3.46706 467.356 2.16679 466.202 1.27588V1.27588ZM179.248 259.82C179.251 260.167 179.178 260.507 179.04 260.796C178.901 261.085 178.703 261.311 178.471 261.444C178.239 261.577 177.983 261.61 177.737 261.541C177.49 261.472 177.265 261.302 177.089 261.054C176.856 260.724 176.725 260.281 176.724 259.82V239.571C176.723 239.225 176.796 238.887 176.935 238.598C177.073 238.31 177.271 238.085 177.502 237.952C177.734 237.819 177.988 237.784 178.234 237.851C178.48 237.918 178.706 238.085 178.883 238.33C179.118 238.662 179.249 239.107 179.248 239.571V259.82ZM179.248 225.129C179.249 225.475 179.176 225.814 179.037 226.102C178.899 226.39 178.701 226.615 178.47 226.748C178.239 226.881 177.984 226.917 177.738 226.849C177.492 226.782 177.266 226.616 177.089 226.371C176.855 226.038 176.724 225.593 176.724 225.129V204.881C176.723 204.535 176.796 204.196 176.935 203.908C177.073 203.62 177.271 203.395 177.502 203.262C177.734 203.129 177.988 203.093 178.234 203.161C178.48 203.228 178.706 203.395 178.883 203.639C179.118 203.971 179.249 204.417 179.248 204.881V225.129ZM179.248 190.439C179.259 190.677 179.234 190.915 179.176 191.14C179.117 191.364 179.026 191.569 178.908 191.743C178.79 191.917 178.647 192.055 178.488 192.15C178.33 192.245 178.159 192.293 177.986 192.293C177.813 192.293 177.642 192.245 177.484 192.15C177.325 192.055 177.183 191.917 177.064 191.743C176.946 191.569 176.855 191.364 176.796 191.14C176.738 190.915 176.713 190.677 176.724 190.439V170.163C176.725 169.818 176.8 169.482 176.939 169.196C177.078 168.91 177.275 168.686 177.505 168.554C177.736 168.421 177.989 168.386 178.234 168.451C178.479 168.516 178.705 168.68 178.883 168.921C179.118 169.253 179.249 169.699 179.248 170.163V190.439ZM179.248 155.755C179.259 155.993 179.234 156.232 179.176 156.456C179.117 156.68 179.026 156.886 178.908 157.059C178.79 157.233 178.647 157.372 178.488 157.466C178.33 157.561 178.159 157.61 177.986 157.61C177.813 157.61 177.642 157.561 177.484 157.466C177.325 157.372 177.183 157.233 177.064 157.059C176.946 156.886 176.855 156.68 176.796 156.456C176.738 156.232 176.713 155.993 176.724 155.755V135.493C176.726 135.149 176.802 134.814 176.941 134.528C177.08 134.243 177.277 134.021 177.508 133.89C177.738 133.758 177.991 133.723 178.236 133.788C178.48 133.854 178.705 134.017 178.883 134.258C179.117 134.589 179.247 135.031 179.248 135.493V155.755ZM179.248 121.065C179.249 121.294 179.217 121.52 179.154 121.732C179.091 121.944 178.998 122.136 178.881 122.298C178.764 122.46 178.625 122.589 178.472 122.677C178.319 122.765 178.154 122.81 177.989 122.81C177.653 122.811 177.33 122.63 177.089 122.306C176.856 121.973 176.725 121.528 176.724 121.065V100.816C176.723 100.47 176.796 100.132 176.935 99.8434C177.073 99.5551 177.271 99.3302 177.502 99.1972C177.734 99.0641 177.988 99.029 178.234 99.0962C178.48 99.1634 178.706 99.33 178.883 99.5747C179.118 99.9063 179.249 100.352 179.248 100.816V121.065ZM179.248 86.3744C179.251 86.7212 179.178 87.0612 179.04 87.3505C178.901 87.6399 178.703 87.8655 178.471 87.9983C178.239 88.1311 177.983 88.1649 177.737 88.0955C177.49 88.0261 177.265 87.8567 177.089 87.6089C176.856 87.2786 176.725 86.8358 176.724 86.3744V66.1257C176.723 65.7798 176.796 65.4412 176.935 65.1529C177.073 64.8647 177.271 64.6397 177.502 64.5067C177.734 64.3737 177.988 64.3385 178.234 64.4058C178.48 64.473 178.706 64.6395 178.883 64.8842C179.118 65.2163 179.249 65.662 179.248 66.1257V86.3744ZM179.248 51.684C179.249 51.9131 179.217 52.1402 179.154 52.3522C179.091 52.5643 178.998 52.7571 178.881 52.9198C178.764 53.0824 178.625 53.2117 178.472 53.3003C178.319 53.3888 178.155 53.4348 177.989 53.4357C177.822 53.4376 177.656 53.3935 177.502 53.306C177.348 53.2186 177.207 53.0895 177.09 52.9263C176.972 52.7632 176.879 52.5693 176.816 52.356C176.753 52.1426 176.722 51.9142 176.724 51.684V31.4352C176.713 31.1973 176.738 30.9589 176.796 30.7346C176.855 30.5103 176.946 30.3049 177.064 30.1312C177.183 29.9574 177.325 29.8189 177.484 29.7242C177.642 29.6296 177.813 29.5807 177.986 29.5807C178.159 29.5807 178.33 29.6296 178.488 29.7242C178.647 29.8189 178.79 29.9574 178.908 30.1312C179.026 30.3049 179.117 30.5103 179.176 30.7346C179.234 30.9589 179.259 31.1973 179.248 31.4352V51.684Z" fill="url(#paint0_linear_587_278)" />
        <text xmlns="http://www.w3.org/2000/svg" x="320" y="130" fontSize="20" fill="#A2A2A2" text-anchor="middle">Apply Code</text>
        <text xmlns="http://www.w3.org/2000/svg" x="318" y="180" fontSize="40" fontWeight="600" fill="#000000" text-anchor="middle">{freePlans ? 'ARJUN25' : 'UPGRADE20'}</text>
        <text xmlns="http://www.w3.org/2000/svg" x="0" y="0" fontSize="40" transform="rotate(-90 132 15)" text-anchor="middle" fontWeight="600" fill="#8153D0">{freePlans ? '25' : '20'}% OFF</text>
        <text xmlns="http://www.w3.org/2000/svg" x="0" y="0" fontSize="22" transform="rotate(-90 109 40)" text-anchor="middle" fontWeight="600" fill="#8153D0">{freePlans ? 'FIRST USER' : 'UPGRADE TODAY'}</text>
        <defs>
          <linearGradient id="paint0_linear_587_278" x1="478.5" y1="-16" x2="-546.888" y2="469.753" gradientUnits="userSpaceOnUse">
            <stop stop-color="white" />
            <stop offset="1" stop-color="#D9C3FE" />
          </linearGradient>
        </defs>
      </svg>
    </>
  )
}

export const PaymentCardIcon = ({ data, planName }) => {
  return (
    <>
      <svg width="586" height="371" viewBox="0 0 586 371" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_575_270)">
          <rect width="586" height="370.503" rx="37.8065" fill="#7C7C7C" />
          <g clip-path="url(#clip1_575_270)">
            <g clip-path="url(#clip2_575_270)">
              <rect width="588.52" height="370.503" fill="black" />
              <g filter="url(#filter0_f_575_270)">
                <ellipse cx="189.693" cy="189.659" rx="166.984" ry="92.6775" transform="rotate(22.3747 189.693 189.659)" fill="#B400EB" />
              </g>
              <g filter="url(#filter1_f_575_270)">
                <circle cx="32.0955" cy="111.416" r="114.279" fill="#6F4280" />
              </g>
              <g filter="url(#filter2_f_575_270)">
                <ellipse cx="430.191" cy="383.27" rx="375.544" ry="115.71" transform="rotate(29.3952 430.191 383.27)" fill="#9F0ACD" />
              </g>
              <g filter="url(#filter3_f_575_270)">
                <ellipse cx="156.308" cy="378.895" rx="566.112" ry="152.145" transform="rotate(23.3308 156.308 378.895)" fill="#9A00F9" />
              </g>
              <g filter="url(#filter4_f_575_270)">
                <ellipse cx="325.255" cy="388.426" rx="198.915" ry="49.4732" fill="#C081FF" />
              </g>
              <circle cx="50" cy="235" r="4" stroke="white" />
              <circle cx="65" cy="235" r="4" stroke="white" />
              <circle cx="80" cy="235" r="4" stroke="white" />
              <circle cx="95" cy="235" r="4" stroke="white" />

              <circle cx="130" cy="235" r="4" stroke="white" />
              <circle cx="145" cy="235" r="4" stroke="white" />
              <circle cx="160" cy="235" r="4" stroke="white" />
              <circle cx="175" cy="235" r="4" stroke="white" />

              <circle cx="210" cy="235" r="4" stroke="white" />
              <circle cx="225" cy="235" r="4" stroke="white" />
              <circle cx="240" cy="235" r="4" stroke="white" />
              <circle cx="255" cy="235" r="4" stroke="white" />
              <defs>
                <clipPath id="stripelogo">
                  <rect x="440" y="290" width="100" height="45" />
                </clipPath>
              </defs>
              <g className="project-svg-img">
                <image
                  x="440"
                  y="290"
                  width="100"
                  height="45"
                  preserveAspectRatio="none"
                  href={require("../../../assets/images/stripe-logo.png")}
                  clipPath="url(#stripelogo)"
                />
              </g>
              <text xmlns="http://www.w3.org/2000/svg" x="290" y="240" fontSize="22" className="card-digit">{data?.card?.last4}</text>
              <text xmlns="http://www.w3.org/2000/svg" x="45" y="80" className="card-name" fontSize="36" lengthAdjust="spacingAndGlyphs">
                {/* {planName?.name ?? planName?.wp_ai_name} */}
                {planName ? planName : ''}
              </text>
              <text xmlns="http://www.w3.org/2000/svg" x="45" y="290" className="card-label" fontSize="18" lengthAdjust="spacingAndGlyphs">EXPIRES ON</text>
              {data?.card?.exp_month && <text xmlns="http://www.w3.org/2000/svg" x="45" y="330" fontSize="22" className="card-date" lengthAdjust="spacingAndGlyphs">{data?.card?.exp_month ? <>{String(data?.card?.exp_month).padStart(2, '0')}</> : ''} / {data?.card?.exp_year ? <>{String(data?.card?.exp_year).slice(-2)}</> : ''}</text>}
            </g>
          </g>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M367.795 393.441C367.795 398.168 371.627 402 376.354 402H564.648C569.375 402 573.207 398.168 573.207 393.441V380.603C573.207 366.435 561.702 354.926 547.523 354.926H393.479C379.287 354.926 367.795 366.418 367.795 380.603V393.441ZM539.536 337.809C535.802 332.259 532.13 326.596 528.619 320.863C523.243 312.084 518.531 303.595 514.672 295.588C509.576 285.011 506.122 271.303 504.576 263.414C504.143 261.203 503.481 256.5 503.481 256.5L437.526 256.521C437.526 256.521 436.853 261.228 436.425 263.414C434.879 271.303 431.425 285.011 426.329 295.588C422.47 303.595 417.758 312.084 412.382 320.863C408.868 326.601 405.192 332.27 401.456 337.809H539.536ZM497.573 196.588C509.671 188.069 517.574 173.995 517.574 158.074C517.574 132.075 496.499 111 470.501 111C444.503 111 423.427 132.075 423.427 158.074C423.427 173.995 431.331 188.069 443.428 196.588H497.573ZM526.171 222.256C526.171 217.534 522.338 213.706 517.619 213.706H423.383C418.66 213.706 414.831 217.55 414.831 222.256V230.833C414.831 235.554 418.664 239.383 423.383 239.383H517.619C522.342 239.383 526.171 235.539 526.171 230.833V222.256Z" fill="white" fill-opacity="0.12" />
        </g>
        <defs>
          <filter id="filter0_f_575_270" x="-111.839" y="-60.1513" width="603.062" height="499.623" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="71.5522" result="effect1_foregroundBlur_575_270" />
          </filter>
          <filter id="filter1_f_575_270" x="-204.845" y="-125.524" width="473.88" height="473.88" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="61.3305" result="effect1_foregroundBlur_575_270" />
          </filter>
          <filter id="filter2_f_575_270" x="-4.16666" y="70.9193" width="868.716" height="624.704" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="51.1087" result="effect1_foregroundBlur_575_270" />
          </filter>
          <filter id="filter3_f_575_270" x="-510.149" y="-28.413" width="1332.92" height="814.615" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="71.5522" result="effect1_foregroundBlur_575_270" />
          </filter>
          <filter id="filter4_f_575_270" x="44.5659" y="257.179" width="561.378" height="262.493" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="40.887" result="effect1_foregroundBlur_575_270" />
          </filter>
          <clipPath id="clip0_575_270">
            <rect width="586" height="370.503" rx="37.8065" fill="white" />
          </clipPath>
          <clipPath id="clip1_575_270">
            <rect width="586" height="370.503" rx="37.8065" fill="white" />
          </clipPath>
          <clipPath id="clip2_575_270">
            <rect width="588.52" height="370.503" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </>
  )
}