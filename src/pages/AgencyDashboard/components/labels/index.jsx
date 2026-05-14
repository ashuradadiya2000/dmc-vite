import React, { useState, useEffect } from 'react'
import { GetProjectLabel, LabelDelete } from '../../../../services/agency-dashboard';
import { toast } from 'react-toastify';
import { errorToast, isArrayValid, LoadingMessage, navigateApiCall } from '../../../../helper';
import AddLabelModal from './add-label';
import { LabelIcons } from '../../../../components/icons/icons';
import DeleteModal from '../../../../components/common-modal/delete-modal';
import { Spinner } from 'react-bootstrap';
import UpdateLabelModal from './update-label';
import { useNavigate } from 'react-router-dom';

const ProjectLabels = ({ updateItem }) => {
  const navigate = useNavigate();
  const [labelData, setLabelData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addModalshow, setAddModalShow] = useState(false);
  const [labelItems, setLabelItems] = useState('');
  const [labelDeleteItems, setLabelDeleteItems] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [updateModalshow, setUpdateModalShow] = useState(false);
  const handleShowDelete = (item) => {
    setLabelDeleteItems(item);
    setShowDelete(true);
  };
  const handleCloseDelete = () => {
    setShowDelete(false);
    setLabelDeleteItems('');
  }
  const handleAddClose = () => {
    setAddModalShow(false);
  }
  const handleAddShow = () => {
    setAddModalShow(true);
  }

  const handleUpdateClose = () => {
    setUpdateModalShow(false);
    setLabelItems('');
  }
  const handleUpdateShow = (item) => {
    setUpdateModalShow(true);
    setLabelItems(item);
  }
  const fetchProjectLabel = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetProjectLabel(updateItem?.id);
      if (status === 200) {
        setLabelData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    if (updateItem?.id) {
      fetchProjectLabel();
    }
  }, [updateItem?.id]);

  const handleDeleteLabel = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await LabelDelete(labelDeleteItems?.id);
      if (status === 200) {
        navigateApiCall(navigate, { checkprojecttable: 1 });
        setShowDelete(false);
        setLabelDeleteItems('');
        setLabelData(prev => prev?.filter(item => item?.id !== labelDeleteItems?.id));
        toast.success(data?.message);
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);
    }
  };
  return (
    <>
      <div className='tab-content-block'>
        <div className='tab-title project-user-wrap'>
          <span>Labels</span>
          <div className='project-btn-wrap'>
            <button className="btn-service" onClick={handleAddShow}> <LabelIcons /> Add Labels </button>
          </div>
        </div>
        <div className='tab-body'>
          <div className="project-user-wrap">
            {loading ? <LoadingMessage className="page-loading" /> : <>
              <div className='labels-wrapper-block'>
                {isArrayValid(labelData)?.map((item, i) => {
                  return (
                    <div className="label-box" key={i}>
                      <div className="label-circle" style={{ '--bg-color': item?.color }}></div>
                      <span>{item?.label}</span>
                      <div className='d-flex ms-2'>
                        <button className="icon-btn" onClick={() => handleUpdateShow(item)}>
                          <i className="ri-pencil-fill"></i>
                        </button>
                        <button className="icon-btn text-danger" onClick={() => handleShowDelete(item)}>
                          <i className="ri-delete-bin-7-line"></i>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>}
            {/* <div className='project-btn-wrap user-modal-footer'>
              <button className="btn-service" onClick={handleAddShow}> <LabelIcons /> Add Labels </button>
            </div> */}
          </div>
        </div>
      </div>
      <AddLabelModal
        show={addModalshow}
        onHide={handleAddClose}
        updateItem={updateItem}
        fetchProjectLabel={fetchProjectLabel}
        labelData={labelData}
      />
      <UpdateLabelModal
        show={updateModalshow}
        onHide={handleUpdateClose}
        updateItem={labelItems}
        fetchProjectLabel={fetchProjectLabel}
      />
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Label'
        btnComponent={<button type="button" onClick={handleDeleteLabel} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default ProjectLabels
