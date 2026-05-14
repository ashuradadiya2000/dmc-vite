import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import AddPlan from './Addplan';
import { Link, useNavigate } from 'react-router-dom';
import { FetchSubscriptionPlan, planDelete } from '../../services/subscription';
import { errorToast, isArrayValid, LoadingMessage, textCapitalize } from '../../helper';
import { Modal, Spinner, Tab, Tabs } from 'react-bootstrap';
import DeleteModal from '../../components/common-modal/delete-modal';

const CreatePlan = () => {
  const navigate = useNavigate();
  const [packages, setPackages] = useState({});
  const [packagesLoading, setPackagesLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteItem, setDeleteItem] = useState("");
  const handleCloseAdd = () => {
    setShowAdd(false)
  };
  const handleShowAdd = () => {
    setShowAdd(true);
  };
  const handleCloseDeletePlan = () => {
    setDeleteItem('');
    setShowDelete(false);
  }
  const handleShowDeletePlan = (item) => {
    setDeleteItem(item);
    setShowDelete(true)
  };
  const handleShowUpdate = (id) => {
    navigate(`/edit-plan/${id}`)
  };
  const fetchpackage = async () => {
    try {
      setPackagesLoading(true);
      const { data, status } = await FetchSubscriptionPlan();
      if (status === 200) {
        setPackages(data.data);
      }
      setPackagesLoading(false);
    } catch (error) {
      
      setPackagesLoading(false);
      errorToast(error);
    }
  }
  useEffect(() => {
    fetchpackage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleDeletePlan = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await planDelete(deleteItem?.id);
      if (status === 200) {
        await fetchpackage(data?.data);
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
            <button
              className={item?.default == 1 || item?.is_purchased == 1 ? 'disabled btn' : 'btn'}
              disabled={item?.default == 1 || item?.is_purchased == 1}
              onClick={() => handleShowDeletePlan(item)}
            >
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
          <div className="add-plan-block text-center mb-4">
            <button type="button" className="btn btn-primary mb-2" onClick={handleShowAdd}> <i className="ri-add-line align-middle"></i></button><br />
            <span>Create Plan</span>
          </div>
          <div className='text-center'>
            {packagesLoading ? (
              <LoadingMessage className="page-loading" />
            ) :
              <Tabs defaultActiveKey="days" className="nav-tabs-custom-1 justify-content-center plan-inner-block">
                {packages && Object.keys(packages).map(packagesName => (
                  packagesName && <Tab eventKey={packagesName} title={textCapitalize(packagesName)}>
                    <div className='row all-plan-create'>
                      <div className='col-xl-11 mx-auto'>
                        <Tabs defaultActiveKey="user" className="category-tabs-custom">
                          {packages[packagesName] ? (
                            Object.keys(packages[packagesName]).map(category => (
                              <Tab eventKey={category} title={textCapitalize(category)}>
                                <div key={category} className="plan-list-category">
                                  {packagesName && <h5 className='category-title'>Category</h5>}
                                  {packages[packagesName][category] && Object.keys(packages[packagesName][category]).map(subCategory => (
                                    <>
                                      <div key={subCategory} className="plan-list-item">
                                        {subCategory && <h6 className="title">{subCategory}</h6>}
                                        <div className="row g-3 g-lg-4 justify-content-center">
                                          {isArrayValid(packages[packagesName][category][subCategory])?.map((item, index) => (
                                            <PlanBox
                                              key={index}
                                              item={item}
                                              index={index}
                                              colors={COLORS}
                                              handleShowUpdate={handleShowUpdate}
                                              handleShowDeletePlan={handleShowDeletePlan}
                                            />
                                          ))}
                                        </div>
                                      </div>
                                    </>
                                  ))}
                                </div>
                              </Tab>
                            ))
                          ) : (
                            <h6>No Data Found</h6>
                          )}
                        </Tabs>
                      </div>
                    </div>
                  </Tab>
                ))}
              </Tabs>}
          </div>
        </div>
      </div>
      <Modal className="add-features-modal" size="xl" show={showAdd} onHide={handleCloseAdd} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Plan</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <AddPlan fetchpackage={fetchpackage} setShowAdd={setShowAdd} />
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

export default CreatePlan
