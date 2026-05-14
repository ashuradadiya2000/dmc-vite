import { useState, useEffect } from 'react'
import { isArrayValid, LoadingMessage } from '../../../../../helper';
import AddLabelModal from './add-label';
import { LabelIcons } from '../../../../../components/icons/icons';
import DeleteModal from '../../../../../components/common-modal/delete-modal';
import { ProjectLabelList } from './data';

const ProjectLabels = ({ updateItem }) => {
  const [labelData, setLabelData] = useState([]);
  const [showDelete, setShowDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [labelUpdate, setLabelUpdate] = useState(false);
  const [addModalshow, setAddModalShow] = useState(false);
  const handleShowDelete = () => {
    setShowDelete(true);
  };
  const handleCloseDelete = () => {
    setShowDelete(false);
  }
  const handleAddClose = () => {
    setAddModalShow(false);
  }
  const handleAddShow = () => {
    setAddModalShow(true);
    setLabelUpdate(false);
  }
  
  useEffect(() => {
    setLabelData(ProjectLabelList);
  }, []);

  return (
    <>
      <div className="project-user-wrap">
        {loading ? <LoadingMessage className="page-loading"/> : <>
          <h6 className='mb-3'>Labels</h6>
          <div className='labels-wrapper-block mb-3'>
            {isArrayValid(labelData)?.map((item, i) => {
              return (
                <div className="label-box" key={i}>
                  <div className="label-circle" style={{ '--bg-color': item?.color }}></div>
                  <span>{item?.label}</span>
                  <div className='d-flex ms-2'>
                    <button className="icon-btn text-danger" onClick={() => handleShowDelete(item)}>
                      <i className="ri-delete-bin-7-line"></i>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className='project-btn-wrap'>
            <button className="btn-service" onClick={handleAddShow}> <LabelIcons /> Add Labels </button>
          </div>
        </>}
      </div>
      <AddLabelModal
        show={addModalshow}
        onHide={handleAddClose}
        updateItem={updateItem}
        labelData={labelData}
      />
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Label'
        btnComponent={<button type="button" className="btn btn-danger btn-sm">
          Yes, delete it!
        </button>}
      />
    </>
  )
}

export default ProjectLabels
