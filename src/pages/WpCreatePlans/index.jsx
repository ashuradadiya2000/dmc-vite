import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { WpSubscriptionDelete, WpSubscriptionList } from '../../services/wp-subscription';
import { toast } from 'react-toastify';
import { errorToast, isArrayValid, LoadingMessage } from '../../helper';
import DeleteModal from '../../components/common-modal/delete-modal';
import { Modal, Spinner } from 'react-bootstrap';
import WpAddPlan from './wp-addplan';
import UpdatePlanModal from './wp-updateplan';

const WhatsappPlan = () => {
  const [subscriptionList, setSubscriptionList] = useState([]);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteItem, setDeleteItem] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const [updateShow, setUpdateShow] = useState(false);
  const [itemId, setItemId] = useState(false);

  const handleCloseAdd = () => {
    setShowAdd(false)
  };

  const handleShowAdd = () => {
    setShowAdd(true);
  };

  const handleUpdateClose = () => setUpdateShow(false);
  const handleShowUpdate = (id) => {
    setItemId(id);
    setUpdateShow(true);
  };

  const WpGetSubscription = async () => {
    try {
      setSubscriptionLoading(true);
      const { data, status } = await WpSubscriptionList();
      if (status === 200) {
        setSubscriptionList(data.data);
      }
      setSubscriptionLoading(false);
    } catch (error) {
      setSubscriptionLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    WpGetSubscription();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleShowDeletePlan = (item) => {
    setDeleteItem(item);
    setShowDelete(true)
  };
  const handleCloseDeletePlan = () => {
    setDeleteItem('');
    setShowDelete(false);
  }

  const handleDeletePlan = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await WpSubscriptionDelete(deleteItem?.id);
      if (status === 200) {
        await WpGetSubscription();
        setShowDelete(false);
        toast.success(data?.message);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      errorToast(error);
    }
  }
  const COLORS = ['#45025e', '#f84e7d', '#ef8a1b', '#6aa011'];
  const PlanBox = ({ item, index, colors, handleShowUpdate, handleShowDeletePlan }) => {
    return (
      <div key={index} className="col-sm-6 col-md-4 col-xxl-3" style={{ '--bg-color': colors[index % colors.length] }}>
        <div className="plan-wrapper-box">
          <span className="plan-name">{item?.name}</span>
          <div className="action-btn">
            <button className="btn" onClick={() => handleShowUpdate(item?.id)}>
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className="btn" onClick={() => handleShowDeletePlan(item)} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/">Dashboard</Link></li>
        <li>Create Plan</li>
      </div>
      <div className='card mb-0'>
        <div className='card-body p-lg-4'>
          <h4 className="mb-4 mb-lg-5">Create Plan</h4>
          <div className="add-plan-block text-center mb-4 d-block">
            <button type="button" className="btn btn-primary mb-2" onClick={handleShowAdd}> <i className="ri-add-line align-middle"></i></button>
            <br />
            <span>Create Plan</span>
          </div>
          {subscriptionLoading ? <LoadingMessage className="page-loading" /> :
            subscriptionList?.length > 0 ?
              <>
                <div className='row g-3 g-lg-4 justify-content-center'>
                  {isArrayValid(subscriptionList)?.map((item, index) => {
                    return (
                      <PlanBox
                        key={index}
                        item={item}
                        index={index}
                        colors={COLORS}
                        handleShowUpdate={handleShowUpdate}
                        handleShowDeletePlan={handleShowDeletePlan}
                      />
                    )
                  })}
                </div>
              </> : <div className='page-loading'><h6>No Data Found</h6></div>}
        </div>
      </div>
      <Modal className="add-features-modal" size="lg" show={showAdd} onHide={handleCloseAdd} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Plan</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <WpAddPlan WpGetSubscription={WpGetSubscription} setShowAdd={setShowAdd} />
        </>
      </Modal>
      <Modal size={'lg'} show={updateShow} onHide={handleUpdateClose} centered >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Update Plan </h5>
            <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
          </div>
          <UpdatePlanModal
            WpGetSubscription={WpGetSubscription}
            setUpdateShow={setUpdateShow}
            itemId={itemId}
          />
        </>
      </Modal>
      <DeleteModal
        show={showDelete}
        onHide={handleCloseDeletePlan}
        contentText={<><strong className='text-capitalize' style={{ color: '#4f0f61' }}>{deleteItem?.name}</strong> Plan</>}
        btnComponent={<button type="button" onClick={handleDeletePlan} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default WhatsappPlan