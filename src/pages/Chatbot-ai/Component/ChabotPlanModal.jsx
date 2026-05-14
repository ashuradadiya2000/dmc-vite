import React, { useEffect, useState } from "react";
import { Modal, OverlayTrigger, Spinner, Tooltip } from "react-bootstrap";
import crossIcon from "../../../assets/images/cut-icon.png";
import Goal from "../../../assets/images//chatbot-ai/goal.png";
import { WpSubscriptionList } from "../../../services/wp-subscription";
import { toast } from "react-toastify";
import { errorToast, formatMoney, isArrayValid, LoadingMessage } from "../../../helper";
import { SubscriptionWpFreePlan, SubscriptionWpPlan } from "../../../services/subscription";
import { useSelector } from "react-redux";
import useMediaQuery from "../../../helper/useMediaQuery";
import ReadMore from "../../../components/read-more";

const ChabotPlanModal = ({ show, handleClose }) => {
  const isMobile = useMediaQuery(992);
  const { userPermissions } = useSelector((state) => state?.user);
  const [planList, setPlanList] = useState([]);
  const [freePlan, setFreePlan] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLoadingIndex, setIsLoadingIndex] = useState(null);

  useEffect(() => {
    if (show) {
      fetchWpList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  const fetchWpList = async () => {
    try {
      setLoading(true);
      const { data, status } = await WpSubscriptionList();
      if (status === 200) {
        setPlanList(data?.data);
        const planFree = data?.data?.length > 0 && data?.data?.find(item => item?.is_free == 1);
        setFreePlan(planFree);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const addPayment = async (obj, index) => {
    try {
      setIsLoadingIndex(index);
      if (obj?.is_free == 1) {
        const formData = new FormData();
        formData.append('planId', obj?.id)
        var { data, status } = await SubscriptionWpFreePlan(formData);
        if (status === 200) {
          toast.success(data.message);
          handleClose();
          localStorage.setItem('wp_plan', true);
        }
      } else {
        const formData = new FormData();
        formData.append('planId', obj?.id);
        var { data, status } = await SubscriptionWpPlan(formData);
        if (status === 200) {
          handleClose();
          window.open(data?.data?.data);
          localStorage.setItem('wp_plan', true);
        }
      }
      setIsLoadingIndex(null);
    } catch (error) {
      setIsLoadingIndex(null);
      
      errorToast(error);
    }
  };
  return (
    <Modal
      backdrop="static"
      keyboard={false}
      show={show}
      size="lg"
      onHide={handleClose}
      className="modal-chatbot-container"
      dialogClassName="modal-dialog-centered"
    >
      <div className="chatbot-pricing-modal">
        <img onClick={handleClose} src={crossIcon} className="cross-icon-modal" />
        <h4 className="modal-title"> 🚀 DM Captain AI - The ultimate chatbot that answers all your queries in seconds! </h4>
        <div className="chatbot-dec-list">
          <span>✅ Includes {freePlan ? freePlan?.message_limit : 0} free messages</span>
          <span>💬 Pay-as-you-go for additional messages</span>
        </div>
        {loading ? <LoadingMessage className="page-loading"/> :
          planList?.length > 0 ? <div className={`plans-container ${!isMobile && [1, 2]?.includes(planList?.length) ? 'justify-content-center' : ''}`}>
            {isArrayValid(planList)?.map((item, index) => (
              <div className='plan-card-box' key={index}>
                <div className="card-icon">
                  <img src={Goal} alt="" />
                </div>
                <div className="description-text">
                  <h2>
                    <OverlayTrigger
                      key="tooltip"
                      overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip"> {item?.name} </Tooltip>}
                    >
                      <span>
                        {item?.name}
                        {item?.offerTooltip && (
                          <span className="offer-text"> Best offer </span>
                        )}
                      </span>
                    </OverlayTrigger>
                  </h2>
                  <div className="sort-dec">{item?.description ? <ReadMore text={item?.description} maxLength={50} /> : ''}</div>
                </div>
                <h4>
                  <span className="price">${item?.price === 0 ? item?.price : formatMoney(item?.price)}</span>
                  <span className="message-limit">
                    / {formatMoney(item?.message_limit)} MSG
                  </span>
                </h4>
                <button className='btn btn-primary-outline' disabled={isLoadingIndex == index || !userPermissions?.includes('wp_ai_chatbot')} type="submit" onClick={() => addPayment(item, index)}>Get Started {isLoadingIndex == index && <Spinner className="ms-2" size='sm' />}</button>
              </div>
            ))}
          </div> : <div className="page-loading text-center">No Data Found</div>}
      </div>
    </Modal>
  );
};
export default ChabotPlanModal