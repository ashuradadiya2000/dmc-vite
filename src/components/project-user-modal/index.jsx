import { Modal } from "react-bootstrap";
import DashboardAddProject from "../dashbord-add-project"
import UserDashboardAssignProject from "../dashbord-add-project/user-assign-project"

const ProjectUserModal = ({ showAdd, setShowAdd, setUserModalShow, userModalShow }) => {
  const handleCloseAdd = () => setShowAdd(false);
  return (
    <>
      <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject setShowAdd={setShowAdd} setUserModalShow={setUserModalShow} />
          </div>
        </>
      </Modal>
      {showAdd && <UserDashboardAssignProject
        setUserModalShow={setUserModalShow}
        userModalShow={userModalShow}
        setShowAdd={setShowAdd}
      />}
    </>
  )
}

export default ProjectUserModal
