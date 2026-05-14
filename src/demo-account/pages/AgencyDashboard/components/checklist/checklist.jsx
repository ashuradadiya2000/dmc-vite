import React, { useEffect, useState } from "react";
import CustomTable from "../../../../../components/table";
import AddChecklistModal from "./add-checklist";
import { Spinner } from "react-bootstrap";
import TablePagination from "../../../../../components/table/table-pagination";
import moment from "moment";
import DeleteModal from "../../../../../components/common-modal/delete-modal";
import { ChecklistIcons } from "../../../../../components/icons/icons";
import { ProjectChecklistList } from "./data";

const ProjecChecklist = ({ updateItem }) => {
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

  const handleUpdateShow = (item) => {
    setUpdateModalShow(true);
    setChecklistItems(item);
  }
  useEffect(() => {
    setCheckListData(ProjectChecklistList);
  }, []);

  const columns = [
    {
      dataField: "completed",
      text: "",
      formatter: (cellContent, row) => (
        <input type="checkbox" checked={row.completed} readOnly />
      ),
      headerStyle: { width: "25px" },
    },
    {
      dataField: "task",
      text: "Task",
      formatter: (_, value) => (
        <>
          {value.task}
        </>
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

  const tableId = 'checkList-list';
  const { pagination } = TablePagination(checkListData, tableId, 10);
  return (
    <>
      <div className="project-user-wrap">
        <h6 className="mb-3">Checklist</h6>
        <div className="card-body mb-3">
          <CustomTable
            bootstrap4
            keyField="id"
            data={checkListData || []}
            columns={columns}
            pagination={pagination}
            loading={loading}
          />
        </div>
        <div className='project-btn-wrap'>
          <button className="btn-service" onClick={handleAddShow}>
            <ChecklistIcons />
            <span>Add Task</span>
          </button>
        </div>
      </div>
      <AddChecklistModal
        show={addModalshow}
        onHide={handleAddClose}
        updateItem={updateItem}
      />

      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Budget'
        btnComponent={<button type="button"  disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ProjecChecklist;
