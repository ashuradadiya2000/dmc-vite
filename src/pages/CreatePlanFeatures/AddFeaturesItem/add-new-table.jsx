import React, { useState } from "react";
import CustomTable from "../../../components/table";
import { Modal, Spinner } from "react-bootstrap";
import AddFeaturesItem from "./AddItems";
import UpdateFeaturesitem from "./UpdateItems";
import { DeleteSubCategory, UpdateFeaturePosition, featureItemDelete } from "../../../services/subscription";
import { toast } from "react-toastify";
import UpdateNewFeaturesPlan from "../AddFeature/UpdateFeatures";
import DeleteModal from "../../../components/common-modal/delete-modal";
import { errorToast } from "../../../helper";

const AddNewFeaturesTable = ({ data, fetchFeatures, setCreatedFeatures, loadingData, createdFeatures, assignedData }) => {
  const [addshow, setAddShow] = useState(false);
  const [updateShow, setUpdateShow] = useState(false);
  const [itemId, setItemId] = useState("");
  const [loading, setLoading] = useState(false);
  const handleAddClose = () => setAddShow(false);
  const [featuresName, setFeaturesName] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [showSubDelete, setShowSubDelete] = useState(false);
  const [deleteSubLoading, setDeleteSubLoading] = useState(false);
  const handleCloseDeleteSub = () => setShowSubDelete(false);
  const [showFeaturesUpdate, setShowFeaturesUpdate] = useState(false);
  const handleCloseFeaturesUpdate = () => setShowFeaturesUpdate(false);
  const [deleteItem, setDeleteItem] = useState("");

  const handleShowDeleteSub = (id) => {
    setItemId(id);
    setShowSubDelete(true)
  };

  const handleShowDelete = (item) => {
    setDeleteItem(item);
    setShowDelete(true)
  };
  const handleAddShow = (item) => {
    setFeaturesName(item);
    setAddShow(true)
  };
  const handleUpdateClose = () => setUpdateShow(false);
  const handleUpdateShow = (id) => {
    setItemId(id);
    setUpdateShow(true)
  };
  const handleShowFeaturesUpdate = (item) => {
    setFeaturesName(item);
    setShowFeaturesUpdate(true);
  };

  const handleDeleteFeaturesItem = async () => {
    try {
      setDeleteSubLoading(true);
      const { data, status } = await featureItemDelete(itemId);
      if (status == 200) {
        await fetchFeatures(data?.data);
        toast.success(data?.message);
        setShowSubDelete(false);
        setItemId("");
      }
      setDeleteSubLoading(false);
    } catch (error) {
      setDeleteSubLoading(false);
      
    }
  }
  const handleDeleteFeatures = async () => {
    try {
      setDeleteLoading(true);
      const formData = new FormData();
      formData.append('sub_cat_id', deleteItem?.sub_cat_id);
      formData.append('default_name', deleteItem?.default_name);
      const { data, status } = await DeleteSubCategory(formData);
      if (status == 200) {
        await fetchFeatures(data?.data?.createdFeatures);
        toast.success(data?.message);
        setShowDelete(false);
        setDeleteItem("");
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      
    }
  }

  const handleUpdatePosition = async (position, name, default_name) => {
    // setCreatedFeatures([]);
    try {
      setLoading(true);
      var { data, status } = await UpdateFeaturePosition(position, name, default_name);
      if (status === 200) {
        toast.success(data?.message || 'Subscription feature position change successfully');
        fetchFeatures();
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      errorToast(error);
    }
  }
  const handleChangeFields = (e, index, el) => {
    const list = JSON.parse(JSON.stringify(createdFeatures));
    if (assignedData) {
      list.assignedData.forEach(category => {
        category.items.forEach((item, itemIndex) => {
          if (item.cat_name === el?.cat_name && itemIndex === index) {
            item.position = e.target.value;
          }
        });
      });
    } else {
      list.notAssignedData.forEach(category => {
        category.items.forEach((item, itemIndex) => {
          if (item.cat_name === null && el?.cat_name === null && itemIndex === index) {
            item.position = e.target.value;
          }
        });
      });
    }
    setCreatedFeatures(list);
  }

  const columns = [
    {
      id: 1,
      keyField: "name",
      formatter: (e, item, index) => {
        return (
          <div className="position-input">
            <input
              type="text"
              className="form-control"
              name="position"
              value={item?.position}
              onChange={(e) => handleChangeFields(e, index, item)}
            />
            <button className='btn btn-primary btn-sm' onClick={() => handleUpdatePosition(item?.position, item?.name, item?.default_name)} disabled={loading}>
              {loading ? (<> Update <Spinner className="ms-2" animation="border" style={{ width: '14px', height: '14px' }} /> </>) : ('Update')}
            </button>
          </div>
        )
      }
    },
    {
      id: 2,
      dataField: "name",
      formatter: (_, item) => {
        return (
          <>
            {item?.name}
          </>
        )
      }
    },
    {
      id: 3,
      dataField: "action",
      formatter: (_, item) => {
        return (
          <>
            <div className="d-flex justify-content-center align-items-center">
              <button onClick={() => handleAddShow(item)} className="btn btn-primary with-icon btn-sm">
                <i className="ri-add-fill font-size-18"></i> Add item
              </button>
              <button className="ms-2 text-primary p-1 d-flex" onClick={() => handleShowFeaturesUpdate(item)} style={{ cursor: "pointer", border: 0 }}>
                <i className="ri-pencil-fill font-size-16"></i>
              </button>
              <button className="ms-2 text-danger p-1 d-flex" title="Delete" onClick={() => handleShowDelete(item)} style={{ cursor: "pointer", border: 0 }}>
                <i className="ri-delete-bin-5-fill font-size-16"></i>
              </button>
            </div>
          </>
        )
      }
    }
  ];

  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        <table className="table custom-table">
          <tbody>
            {row.feature_items &&
              Array.isArray(row.feature_items) &&
              row.feature_items.length > 0 &&
              row.feature_items.map((el, i) => {
                return (
                  <tr key={i}>
                    <td className="expand-cell"></td>
                    <td>{i + 1}</td>
                    <td>{el.label?.replaceAll('_', ' ')?.trim()}</td>
                    <td>
                      {el?.default == 0 ? <div className="d-flex justify-content-center">
                        <button className="p-1 text-primary d-flex" onClick={() => handleUpdateShow(el?.id)} style={{ cursor: "pointer", border: 0 }}>
                          <i className="ri-pencil-fill font-size-16"></i>
                        </button>
                        <button className="ms-2 text-danger p-1 d-flex" onClick={() => handleShowDeleteSub(el?.id)} title="Delete" style={{ cursor: "pointer", border: 0 }}>
                          <i className="ri-delete-bin-5-fill font-size-16"></i>
                        </button>
                      </div> :
                        <div className="d-flex justify-content-center">
                          <button className="p-1 text-primary d-flex disabled" style={{ border: 0 }}>
                            <i className="ri-pencil-fill font-size-16"></i>
                          </button>
                          <button className="ms-2 text-danger p-1 d-flex disabled" title="Delete" style={{ border: 0 }}>
                            <i className="ri-delete-bin-5-fill font-size-16"></i>
                          </button>
                        </div>
                      }
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      );
    },
    showExpandColumn: true,
    expandByColumnOnly: true,
    expandHeaderColumnRenderer: () => "",
    expandColumnRenderer: ({ expanded }) => {
      if (expanded) {
        return <i className="ri-arrow-down-s-line"></i>;
      }
      return <i className="ri-arrow-right-s-line"></i>;
    },
  };

  return (
    <>
      <CustomTable
        keyField="name"
        data={data?.items || []}
        columns={columns}
        expandRow={expandRow}
        loading={loadingData}
      />
      <Modal className="add-features-modal mw-700" show={addshow} onHide={handleAddClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add New Features Item</h5>
            <button type="button" className="btn-close" onClick={handleAddClose}></button>
          </div>
          <AddFeaturesItem fetchFeatures={fetchFeatures} setAddShow={setAddShow} featuresName={featuresName} />
        </>
      </Modal>
      <Modal className="add-features-modal mw-700" show={updateShow} onHide={handleUpdateClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Update Features Item</h5>
            <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
          </div>
          <UpdateFeaturesitem fetchFeatures={fetchFeatures} setUpdateShow={setUpdateShow} itemId={itemId} />
        </>
      </Modal>
      <Modal className="add-features-modal mw-700" show={showFeaturesUpdate} onHide={handleCloseFeaturesUpdate} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Update Features</h5>
            <button type="button" className="btn-close" onClick={handleCloseFeaturesUpdate}></button>
          </div>
          <UpdateNewFeaturesPlan fetchFeatures={fetchFeatures} featuresName={featuresName} setShowFeaturesUpdate={setShowFeaturesUpdate} />
        </>
      </Modal>
      <DeleteModal
        show={showDelete}
        onHide={handleCloseDelete}
        contentText="Features"
        btnComponent={<button type="button" onClick={handleDeleteFeatures} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <DeleteModal
        show={showSubDelete}
        onHide={handleCloseDeleteSub}
        contentText="Sub Features"
        btnComponent={<button type="button" onClick={handleDeleteFeaturesItem} disabled={deleteSubLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteSubLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default AddNewFeaturesTable;
