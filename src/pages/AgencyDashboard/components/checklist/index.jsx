import React, { useEffect, useState } from "react";
import CustomTable from "../../../../components/table";
import { toast } from "react-toastify";
import { ChecklistDelete, GetProjectChecklist } from "../../../../services/agency-dashboard";
import AddChecklistModal from "./add-checklist";
import { Spinner } from "react-bootstrap";
import TablePagination from "../../../../components/table/table-pagination";
import moment from "moment";
import UpdateChecklistModal from "./update-checklist";
import DeleteModal from "../../../../components/common-modal/delete-modal";
import { ChecklistIcons } from "../../../../components/icons/icons";
import { errorToast, getPagination } from "../../../../helper";

const ProjectChecklist = ({ updateItem }) => {
  const [checkListData, setCheckListData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addModalshow, setAddModalShow] = useState(false);
  const [updateModalshow, setUpdateModalShow] = useState(false);
  const [checklistItems, setChecklistItems] = useState('');
  const [checklistDeleteItems, setChecklistDeleteItems] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);

  const handleAddClose = () => {
    setAddModalShow(false);
  }

  const handleAddShow = () => {
    setAddModalShow(true);
  }

  const handleShowDelete = (item) => {
    setChecklistDeleteItems(item);
    setShowDelete(true);
  };

  const handleCloseDelete = () => {
    setShowDelete(false);
    setChecklistDeleteItems('');
  }

  const handleUpdateClose = () => {
    setUpdateModalShow(false);
    setChecklistItems('');
  }

  const handleUpdateShow = (item) => {
    setUpdateModalShow(true);
    setChecklistItems(item);
  }

  const fetchProjectChecklist = async () => {
    setCheckListData([]);
    try {
      setLoading(true);
      const { data, status } = await GetProjectChecklist(updateItem?.id);
      if (status === 200) {
        setCheckListData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    if (updateItem?.id) {
      fetchProjectChecklist();
    }
  }, [updateItem]);

  const handleChecklistRemove = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await ChecklistDelete(checklistDeleteItems?.id);
      if (status === 200) {
        setShowDelete(false);
        setCheckListData(prev => prev?.filter(item => item?.id !== checklistDeleteItems?.id));
        setChecklistDeleteItems('');
        toast.success(data?.message);
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);

    }
  };

  const columns = [
    {
      dataField: "task",
      text: "Task",
      formatter: (_, value) => (
        <span className="text-capitalize"> {value?.task} </span>
      ),
    },
    {
      dataField: "user_id",
      text: "Assigned To",
      formatter: (_, value) => {
        const first_name = value?.user && value?.user?.first_name?.charAt(0);
        const last_name = value?.user && value?.user?.last_name?.charAt(0)
        return <span className="assigned-user">Assigned to: <span className="assigned-avatar">{first_name + last_name}</span></span>
      },
    },
    {
      dataField: 'start_date',
      text: 'Start Date',
      headerClasses: 'white-space',
      formatter: (_, value) => {
        return <span>{moment(value.start_date)?.format('DD MMM YYYY')}</span>
      },
    },
    {
      dataField: 'due_date',
      text: 'Due Date',
      headerClasses: 'white-space',
      formatter: (_, value) => {
        return <span>{moment(value.due_date)?.format('DD MMM YYYY')}</span>
      },
    },
    {
      text: 'Action',
      formatter: (_, value) => {
        return <>
          <div className="d-flex project-btn">
            <button className='me-2 p-1 text-primary' style={{ border: 0 }} onClick={() => handleUpdateShow(value)}>
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className='text-danger p-1' style={{ border: 0 }} onClick={() => handleShowDelete(value)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        </>
      },
    },
  ];

  const tableId = 'checkList_list';
  const { pagination } = TablePagination(checkListData, tableId, 10);
  return (
    <>
      <div className='tab-content-block'>
        <div className='tab-title project-user-wrap'>
          <span>Checklist</span>
          <div className='project-btn-wrap'>
            <button className="btn-service" onClick={handleAddShow}> <ChecklistIcons /> <span>Add Task</span> </button>
          </div>
        </div>
        <div className='tab-body'>
          <div className="project-user-wrap">
            <CustomTable
              bootstrap4
              keyField="id"
              data={checkListData || []}
              columns={columns}
              pagination={getPagination(checkListData, pagination)}
              loading={loading}
            />
            {/* <div className='project-btn-wrap user-modal-footer'>
              <button className="btn-service" onClick={handleAddShow}> <ChecklistIcons /> <span>Add Task</span> </button>
            </div> */}
          </div>
        </div>
      </div>
      <AddChecklistModal
        show={addModalshow}
        onHide={handleAddClose}
        updateItem={updateItem}
        fetchProjectChecklist={fetchProjectChecklist}
      />
      <UpdateChecklistModal
        show={updateModalshow}
        onHide={handleUpdateClose}
        updateItem={checklistItems}
        fetchProjectChecklist={fetchProjectChecklist}
      />

      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Budget'
        btnComponent={<button type="button" onClick={handleChecklistRemove} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ProjectChecklist;
