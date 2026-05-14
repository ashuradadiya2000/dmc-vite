import { formatMoney, isArrayValid, LoadingMessage, textCapitalize } from '../../../helper';
import useMediaQuery from '../../../helper/useMediaQuery';
import { Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const WpPlanList = ({ isLoadingIndex, planList, loading, messagePrice, setPlanList }) => {
  const navigate = useNavigate();
  const isMobile = useMediaQuery(768);
  const featuresObj = [
    { default_name: "google_analytics", status: 1 },
    { default_name: "google_search_console", status: 1 },
    { default_name: "ranking_data", status: 1 },
    { default_name: "google_ads_insights", status: 1 },
    { default_name: "meta_ads_insights", status: 1 },
    { default_name: "meta_page_insights", status: 1 },
    { default_name: "instagram_insights", status: 1 },
    { default_name: "website_audit", status: 1 },
    { default_name: "alt_and_notifications", status: 1 }
  ]

  const handleFocusOut = (e, item) => {
    const { value } = e.target;
    const newValue = value?.replace(/[^0-9]/g, '');
    const list = JSON.parse(JSON.stringify(planList));
    for (const obj of list) {
      if (obj?.id == item?.id) {
        if (parseInt(newValue) > item?.message_limit) {
          obj['selected_message'] = newValue;
        } else {
          obj['selected_message'] = item?.message_limit;
        }
      }
    }
    setPlanList(list);
  };

  const handleChangeBarsValue = (e, item) => {
    const { value } = e.target;
    const newValue = value?.replace(/[^0-9]/g, '');
    const list = JSON.parse(JSON.stringify(planList));
    for (const obj of list) {
      if (obj?.id == item?.id) {
        obj['selected_message'] = newValue;
      }
    }
    setPlanList(list);
  }

  return (
    <>
      <div className='plans-block'>
        <div className='card-header text-start'>PLANS</div>
        <div className='card-body'>
          {loading ? <LoadingMessage /> :
            planList?.length > 0 ?
              <>
                <div className='row'>
                  {!isMobile &&
                    <div className='col-md-4 col-xxl-3'>
                      <div className='card-items text-start'>
                        <h5>FEATURE</h5>
                        <ul>
                          <li>Price</li>
                          <li>Message Limitations</li>
                        </ul>
                        <h5>PLATFORM SELECTION</h5>
                        <ul>
                          {isArrayValid(featuresObj)?.map((el, index) => {
                            return (
                              <li key={index}>{textCapitalize(el?.default_name?.replaceAll('_', ' '))}</li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  }
                  <div className='col-md-8 col-xxl-9'>
                    <div className='row text-center g-3 g-lg-4'>
                      {isArrayValid(planList)?.map((item, ind) => {
                        const limitValue = item?.selected_message ?? item?.message_limit;
                        const selectedValue = item?.selected_message * messagePrice
                        return (
                          <div className='col-sm-6 col-md-4 col-xl-3' key={ind}>
                            <div className="plan-column">
                              <h5 className="plan-name">{item?.name}</h5>
                              <ul>
                                <li>{item?.id === 1 ? 'Free' : <>₹ {formatMoney(selectedValue) || item?.price}</>} </li>
                              </ul>
                              <div className="rangebar">
                                {item?.id == 1 ? <>{item?.selected_message ?? item?.message_limit} Messages</> : <><input
                                  type='number'
                                  min={item?.message_limit}
                                  className="form-control input-block"
                                  value={limitValue ?? ''}
                                  onChange={(e) => handleChangeBarsValue(e, item)}
                                  onBlur={(e) => handleFocusOut(e, item)}
                                /> Messages</>}
                              </div>
                              <ul>
                                {isArrayValid(featuresObj)?.map((el, index) => (
                                  <li key={index}>
                                    <img src={require('../../../assets/images/green-check.png')} alt="" />
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <button className='btn btn-sm btn-green min-100' disabled={isLoadingIndex == ind || limitValue == 0} type="submit" onClick={() => navigate('/demo/chatbot-project')}>Buy {isLoadingIndex == ind && <Spinner className="ms-2" size='sm' />}</button>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </>
              : <div className="page-loading">No results found</div>
          }
        </div>
      </div>
    </>
  )
}

export default WpPlanList