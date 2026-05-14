import { useEffect, useState } from "react";
import { Col, Modal, Row } from "react-bootstrap";
import { subscriptionFeatureList } from "../../services/subscription";
import DefaultFeaturesTable from "./AddFeaturesItem/defult-table";
import AddNewFeaturesTable from "./AddFeaturesItem/add-new-table";
import { Link } from "react-router-dom";
import { errorToast, isArrayValid, LoadingMessage } from "../../helper";
import AddNewFeaturesPlan from "./AddFeature/AddFeatures";
import AddNewCategory from "./AddCategory/AddCategory";

const CreatePlanFeatures = () => {
  const [defaultFeatures, setdefaultFeatures] = useState([]);
  const [createdFeatures, setCreatedFeatures] = useState([]);
  const [showFeatures, setShowFeatures] = useState(false);
  const handleShowFeatures = () => setShowFeatures(true);
  const handleCloseFeatures = () => setShowFeatures(false);
  const [categoryAssignModal, setCategoryAssignModal] = useState(false);
  const handleShowCategoryAssign = () => setCategoryAssignModal(true);
  const handleCloseCategoryAssign = () => setCategoryAssignModal(false);
  const [loadingData, setLoadingData] = useState(false);
  const convertArray = (items) => {
    const assignedData = [];
    const notAssignedData = [];
    items?.forEach(obj => {
      if (obj?.featuresName === '') {
        notAssignedData.push(obj);
      } else {
        assignedData.push(obj);
      }
    });
    return {
      assignedData: assignedData,
      notAssignedData: notAssignedData
    };
  };
  const fetchFeatures = async () => {
    try {
      setLoadingData(true);
      var { data, status } = await subscriptionFeatureList();
      if (status === 200) {
        const defaultList = data?.data?.defaultFeatures && Object.entries(data?.data?.defaultFeatures)?.map(([featuresName, values]) => {
          return {
            featuresName: featuresName ?? null,
            items: values.sort((a, b) => a?.position - b?.position)
          };
        });
        const defaultResult = convertArray(defaultList);
        setdefaultFeatures(defaultResult);
        const createdList = data?.data?.createdFeatures && Object.entries(data?.data?.createdFeatures)?.map(([featuresName, values]) => {
          return {
            featuresName: featuresName ?? null,
            items: values.sort((a, b) => a?.position - b?.position)
          };
        });
        const createdResult = convertArray(createdList);
        setCreatedFeatures(createdResult);
      }
      setLoadingData(false);
    } catch (error) {
       
      setLoadingData(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    fetchFeatures();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/">Dashboard</Link></li>
        <li>Create Features</li>
      </div>
      <div className="edit-profile-block mt-3">
        <div className="card mb-0">
          <div className="card-body p-lg-4">
            <h4 className="mb-4 mb-lg-5">Create Plan Features</h4>
            {loadingData ? <LoadingMessage className="page-loading" /> :
              <Row className="justify-content-center">
                <Col xl={11}>
                  <div className="features-plan-block gtable">
                    {defaultFeatures?.assignedData && <div className="title-btn-block features-title mb-2">
                      <h5 className="mb-0">Default Features</h5>
                      <button className="btn btn-primary btn-sm with-icon" onClick={handleShowCategoryAssign}>
                        <i className="ri-add-fill font-size-18"></i> Assign Category
                      </button>
                    </div>}
                    {defaultFeatures?.assignedData?.length > 0 && <div className="assigned-block">
                      <h6 className="assigned-title">Assigned Category</h6>
                      {isArrayValid(defaultFeatures?.assignedData)?.map((el, i) => {
                        return (
                          <div className="features-item-list" key={i}>
                            <h6 className="title">{el?.featuresName}</h6>
                            <div className="border-spacing">
                              <DefaultFeaturesTable
                                data={el}
                                fetchFeatures={fetchFeatures}
                                setdefaultFeatures={setdefaultFeatures}
                                loadingData={loadingData}
                                defaultFeatures={defaultFeatures}
                                assignedData={true}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>}
                    {defaultFeatures?.notAssignedData?.length > 0 && <div className="assigned-block">
                      <h6 className="assigned-title">NotAssigned Category</h6>
                      {isArrayValid(defaultFeatures?.notAssignedData)?.map((el, i) => {
                        return (
                          <div className="features-item-list" key={i}>
                            <div className="border-spacing">
                              <DefaultFeaturesTable
                                data={el}
                                fetchFeatures={fetchFeatures}
                                setdefaultFeatures={setdefaultFeatures}
                                loadingData={loadingData}
                                defaultFeatures={defaultFeatures}
                                assignedData={false}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>}
                    {createdFeatures?.assignedData && <div className="title-btn-block features-title mb-2">
                      <h5 className="mb-0">New Add Features</h5>
                      <button className="btn btn-primary btn-sm with-icon" onClick={handleShowFeatures}>
                        <i className="ri-add-fill font-size-18"></i> Add New Features
                      </button>
                    </div>}
                    {createdFeatures?.assignedData?.length > 0 && <div className="assigned-block">
                      <h6 className="assigned-title">Assigned Category</h6>
                      {isArrayValid(createdFeatures?.assignedData)?.map((el, i) => {
                        return (
                          <div className="features-item-list" key={i}>
                            <h6 className="title">{el?.featuresName}</h6>
                            <div className="border-spacing add-new-features">
                              <AddNewFeaturesTable
                                data={el}
                                fetchFeatures={fetchFeatures}
                                showFeatures={showFeatures}
                                setShowFeatures={setShowFeatures}
                                setCreatedFeatures={setCreatedFeatures}
                                loadingData={loadingData}
                                createdFeatures={createdFeatures}
                                assignedData={true}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>}
                    {createdFeatures?.notAssignedData?.length > 0 && <div className="assigned-block">
                      <h6 className="assigned-title">NotAssigned Category</h6>
                      {isArrayValid(createdFeatures?.notAssignedData)?.map((el, i) => {
                        return (
                          <div className="features-item-list" key={i}>
                            <div className="border-spacing add-new-features">
                              <AddNewFeaturesTable
                                data={el}
                                fetchFeatures={fetchFeatures}
                                showFeatures={showFeatures}
                                setShowFeatures={setShowFeatures}
                                setCreatedFeatures={setCreatedFeatures}
                                loadingData={loadingData}
                                createdFeatures={createdFeatures}
                                assignedData={false}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>}
                  </div>
                </Col>
              </Row>}
          </div>
        </div>
      </div>
      <Modal className="add-features-modal" show={showFeatures} onHide={handleCloseFeatures} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add New Features</h5>
            <button type="button" className="btn-close" onClick={handleCloseFeatures}></button>
          </div>
          <AddNewFeaturesPlan fetchFeatures={fetchFeatures} setShowFeatures={setShowFeatures} />
        </>
      </Modal>
      <Modal className="add-features-modal" show={categoryAssignModal} onHide={handleCloseCategoryAssign} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Assign Category</h5>
            <button type="button" className="btn-close" onClick={handleCloseCategoryAssign}></button>
          </div>
          <AddNewCategory fetchFeatures={fetchFeatures} setCategoryAssignModal={setCategoryAssignModal} />
        </>
      </Modal>
    </>
  );
};

export default CreatePlanFeatures;
