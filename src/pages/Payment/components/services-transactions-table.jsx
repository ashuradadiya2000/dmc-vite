import React, { useEffect, useState } from 'react'
import { DownloadIcon } from '../../../components/icons/icons';
import { errorToast, formatMoney, isArrayValid, LoadingMessage } from '../../../helper';
import { Form, Spinner } from 'react-bootstrap';
import { PaymentCardUpdate, PaymentTransactionsLatest } from '../../../services/subscription';
import moment from 'moment';
import getSymbolFromCurrency from 'currency-symbol-map';
import { PaymentCardIcon, SeoPlanCard } from './data';
import { useSelector } from 'react-redux';

const ServicesTransactionsTableList = ({ invoiceDownload, planDataList, GetTransactionsList, cardLoading }) => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [radioValue, setRadioValue] = useState('');
  const [transactionsLatest, setTransactionsLatest] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectCardItem, setSelectCardItem] = useState('');
  const [updateCardLoading, setUpdateCardLoading] = useState(false);

  const radios = [
    { name: 'mastercard', value: 'mastercard' },
    { name: 'visa', value: 'visa' },
    { name: 'rupay', value: 'rupay' },
    { name: 'amex', value: 'amex' },
    { name: 'diners', value: 'diners' },

  ];
  const iconComponents = {
    mastercard: <img src={require("../../../assets/images/mastercard.png")} />,
    visa: <img src={require("../../../assets/images/visa.png")} />,
    rupay: <img src={require("../../../assets/images/rupay.png")} />,
    amex: <img src={require("../../../assets/images/amex.png")} />,
    diners: <img src={require("../../../assets/images/diners.png")} />,
  };

  useEffect(() => {
    GetTransactionsLatest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const GetTransactionsLatest = async () => {
    try {
      setLoading(true);
      var { data, status } = await PaymentTransactionsLatest();
      if (status == 200) {
        setTransactionsLatest(data?.data);
        setSelectCardItem(data?.data && data?.data[0]);
        const paymentCard = radios?.find(item => item?.name === data?.data[0]?.payment_card_json?.card?.brand)
        setRadioValue(paymentCard?.name);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const handlePaymentItem = (item) => {
    setSelectCardItem(item);
    const paymentCard = radios?.find(el => el?.name === item?.payment_card_json?.card?.brand)
    setRadioValue(paymentCard?.name);
  }

  const handleUpdateCard = async () => {
    try {
      setUpdateCardLoading(true);
      var { data, status } = await PaymentCardUpdate();
      if (status === 200) {
        window.open(data?.data);
      }
      setUpdateCardLoading(false);
    } catch (error) {
      setUpdateCardLoading(false);
      errorToast(error);
    }
  };

  const PaymentCard = () => {
    return <div className='payment-card-block'>
      <div className='payment-card-img'>
        <PaymentCardIcon
          data={selectCardItem?.payment_card_json}
          // planName={selectCardItem?.wp_ai_name ? selectCardItem : selectCardItem?.subscription}
          planName={`${userInfo?.first_name ?? ''} ${userInfo?.last_name ?? ''}`.trim()}
        />
      </div>
      <div className='card-content'>
        <h6>Payment Method</h6>
        <div className='payment-card-list'>
          {isArrayValid(radios)?.map((item, id) => (
            <span className={radioValue === item?.value ? 'is_active' : ''}>{iconComponents[item?.name]}</span>
          ))}
          <div className='card-details-content'>
            {(selectCardItem?.subscription?.is_sub_special === 1 || selectCardItem?.subscription?.is_free === 1 || selectCardItem?.wp_ai_name || selectCardItem?.is_free === 1) ?
              <div className='custom-tooltip'>
                <button className='view-btn btn disabled'>
                  <i className="ri-pencil-fill"></i>
                </button>
                <span className='hover-tooltip'>{selectCardItem?.subscription?.is_sub_special === 1 ? 'Special Plan' : selectCardItem?.subscription?.is_free == 1 || selectCardItem?.is_free === 1 ? 'Free Plan' : selectCardItem?.wp_ai_name ? 'Whatsapp Plan' : ''}</span>
              </div>
              :
              <button className='view-btn btn custom-tooltip' onClick={handleUpdateCard} disabled={updateCardLoading}>
                {updateCardLoading ? <Spinner size='sm' /> : <i className="ri-pencil-fill"></i>}
                <span className='hover-tooltip'>Update Card</span>
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  }
  return (
    <>
      <div className='plan-card-block'>
        <h5 className='plan-card-title'>Your Plans</h5>
        {planDataList?.seoPlan?.length > 0 ? cardLoading ? <LoadingMessage className="page-loading" /> : <div className='row g-3'>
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
          {/* <div className={planDataList?.seoPlan?.length > 1 ? 'col-lg-6 col-xxl-4' : 'col-lg-6 col-xl-6'}>
              <WpPlanCard
                data={planDataList?.wpPlan}
              />
            </div> */}
          {planDataList?.seoPlan?.length === 1 ? <div className='col-lg-6 col-xl-6'>
            <PaymentCard />
          </div> : ''}
        </div> : <div className='page-loading'><h6>No Data Found</h6></div>}
      </div>
      <div className='row g-4 mt-1'>
        {planDataList?.seoPlan?.length > 1 ? <div className='col-md-12 col-xl-4'>
          <PaymentCard />
        </div> : ''}
        <div className={planDataList?.seoPlan?.length > 1 ? 'col-md-12 col-xl-8' : 'col-12'}>
          <div className='services-transaction-table'>
            <div className='card-header'>Transaction</div>
            {loading ? <div className='page-loading'><LoadingMessage /></div> :
              transactionsLatest?.length > 0 ?
                <div className='card-body'>
                  <div className="table-block">
                    {isArrayValid(transactionsLatest)?.map((el, index) => {
                      return (
                        <div className='card-items' key={index}>
                          <div className='card-item'>
                            <Form.Check
                              label={el?.purchase_date ? <span className='text-nowrap'>{moment(el?.purchase_date).format('DD MMM YYYY')}</span> : '-'}
                              name="payment_card"
                              type="radio"
                              id={el?.id}
                              checked={selectCardItem === el}
                              onChange={() => handlePaymentItem(el)}
                            />
                          </div>
                          <div className='card-item'>{el?.wp_ai_name ? el?.wp_ai_name : el?.subscription?.name}</div>
                          <div className='card-item'>{el?.subscription?.is_sub_special == 1 ? 'Special Plan' : el?.subscription?.is_free == 1 || el?.is_free === 1 ? 'Free Plan' : parseInt(el?.amount) && <>{getSymbolFromCurrency(el?.currency)} {formatMoney(el?.amount)}</>}</div>
                          <div className='card-item'>
                            <button className='download-transaction-icon' onClick={() => invoiceDownload(el)}>
                              <DownloadIcon fillColor="#2D023D" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {/* <div className='view-block'><span onClick={() => setActiveTab('transactions')}>view transaction details</span></div> */}
                </div> :
                <div className='page-loading'><h6>No Data Found</h6></div>}
          </div>
        </div>
      </div>
    </>
  )
}

export default ServicesTransactionsTableList
