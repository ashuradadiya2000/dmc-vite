import React, { useEffect, useState } from 'react'
import { ProjectForceDelete, ProjectTrashedList } from '../../services/projects';
import { toast } from 'react-toastify';
import CustomTable from '../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../components/table/table-pagination';
import moment from 'moment';
import { CheckSubscription, CommonSearchBar, errorToast, getFaviconUrl, getPagination, isArrayValid } from '../../helper';
import AvatarImg from '../../assets/images/default-avatar.png';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import RestoreRow from './restore-row';

const ProjectRestore = () => {

  const [projectsList, setProjectsList] = useState([])
  const [loading, setLoading] = useState(false);
  const { role } = useSelector((state) => state?.user);
  const [itemId, setItemId] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const { expired, varified } = CheckSubscription();

  const GetProjectTrashedList = async () => {
    try {
      setLoading(true);
      const { data, status } = await ProjectTrashedList();
      if (status === 200) {
        const arrList = isArrayValid(data?.data?.data)?.map((item, index) => ({
          fullname: item?.user ? item?.user?.first_name + ' ' + item?.user?.last_name : '',
          email: item?.user ? item?.user?.email : '',
          number_key: index + 1,
          ...item
        }));
        setProjectsList(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (expired && varified) {
      GetProjectTrashedList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified]);

  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true)
  };

  const ProjectDelete = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await ProjectForceDelete(itemId);
      if (status === 200) {
        await GetProjectTrashedList();
        toast.success(data?.message);
        setShowDelete(false);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);

      errorToast(error);
    }
  };

  const columns = [
    {
      dataField: 'id',
      text: 'No.',
      headerStyle: () => {
        return { minWidth: 35, width: '35px' };
      },
      formatter: (_, item) => {
        return item?.number_key
      },
    },
    {
      dataField: 'fullname',
      text: 'User Name',
      hidden: role === 'super_admin' ? false : true,
      formatter: (_, item) => {
        return <>
          <div className='project-user-name'>
            <div className="user-image">
              <img src={item?.user?.profile_url ? item?.user?.profile_url : AvatarImg} alt="" />
            </div>
            <div className="user-content">
              <span>{item?.fullname ? item?.fullname : ''}</span>
              {item?.email ? item?.email : ''}
            </div>
          </div>
        </>
      },
    },
    {
      dataField: 'email',
      hidden: true,
    },
    {
      dataField: 'title',
      text: 'Project title',
      sort: true,
      formatter: (_, item) => {
        return <div className='audit-title-url'>
          <span className='url'>
            <span>{item?.title}</span>
          </span>
        </div>
      },
    },

    {
      dataField: 'url',
      text: 'URL',
      sort: true,
      formatter: (_, item) => {
        return item?.url ? <div className='audit-title-url'>
          <span className='url'>
            <span>{item?.url && <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />}</span>
            {item?.url ? <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }} className='ms-2'>
              {item?.url}
            </Link> : ''}
          </span>
        </div> : '-'
      },
    },

    {
      dataField: 'deleted_at',
      text: 'Deleted Date',
      formatter: (_, item) => {
        return <>{item?.deleted_at ? moment(item?.deleted_at).format("DD MMM YYYY") : '-'}</>
      },
    },
    {
      dataField: 'restore_status',
      text: 'Action',
      formatter: (_, item) => {
        return (
          <div className='white-space restore-action'>
            <RestoreRow
              item={item}
              GetProjectTrashedList={GetProjectTrashedList}
            />
            {role === 'super_admin' &&
              <button className="text-danger p-1 ms-3" style={{ border: 0 }} onClick={() => handleShowDelete(item?.id)}>
                <i className="ri-delete-bin-5-fill font-size-16"></i>
              </button>}
          </div>
        );
      },
    },
  ];
  const tableId = 'project_list';
  const { pagination } = TablePagination(projectsList, tableId, 10);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={projectsList || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block card-title-list'>
                <h5 className="g-title">Project Restore</h5>
                <CommonSearchBar searchProps={props.searchProps} />
              </div>
              <div className="gtable card-table-block">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(projectsList, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
      <Modal show={showDelete} onHide={handleCloseDelete} centered size={'md'} className='detele-modal'>
        <div className="modal-body">
          <div className="delete-icons">
            <div className="icon-content">!</div>
          </div>
          <div className="content-block">
            <h5>Delete!</h5>
            <div className="font-size-16">Are you sure? Delete this Project?</div>
          </div>
          <div className="action-btn text-center">
            <button type="button" onClick={handleCloseDelete} className="btn btn-secondary btn-sm">No, cancel!</button>
            <button type="button" onClick={ProjectDelete} disabled={deleteLoading} className="btn btn-danger btn-sm">
              Yes, Delete {deleteLoading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ProjectRestore