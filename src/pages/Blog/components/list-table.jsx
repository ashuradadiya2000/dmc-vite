import { useState } from 'react';
import CustomTable from '../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../../components/table/table-pagination';
import { useNavigate } from 'react-router-dom';
import { BlogDraftStatus, DeleteBlog } from '../../../services/cms-blog';
import moment from 'moment/moment';
import { useSelector } from 'react-redux';
import { CommonSearchBar, errorToast, getPagination } from '../../../helper';

const ListTable = ({ data, loading, fetchBlogsList, setBlogList }) => {
  const navigate = useNavigate();
  const { role } = useSelector((state) => state?.user);  const [itemId, setItemId] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true)
  };

  const handleUpdateShow = (id) => {
    navigate(`/cms/update-blog/${id}`)
  };
  const handleAddShow = () => {
    navigate(`/cms/add-blog`);
  };

  const handleTrashShow = () => {
    navigate(`/cms/blog-restore`);
  };

  const handleDeleteBlog = async () => {
    setBlogList([]);
    try {
      setDeleteLoading(true);
      const { data, status } = await DeleteBlog(itemId);
      if (status === 200) {
        toast.success(data?.message);
        setShowDelete(false);
        await fetchBlogsList();
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);

    }
  };

  const handleDraftStatus = async (id) => {
    setBlogList([]);
    try {
      const { data, status } = await BlogDraftStatus(id);
      if (status === 200) {
        toast.success(data?.message);
        await fetchBlogsList();
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const columns = [
    {
      dataField: 'id',
      text: 'No.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'project_title',
      text: 'Project name',
      formatter: (_, item) => {
        return (
          <>{item?.project_title ? item?.project_title : '-'}</>
        )
      },
    },
    {
      dataField: 'project_id',
      text: 'Project ID',
      formatter: (_, item) => {
        return (
          <>{item?.project_id ? item?.project_id : '-'}</>
        )
      },
    },
    {
      dataField: 'title',
      text: 'Title',
      formatter: (_, item) => {
        return (
          <>{item?.title ? item?.title : '-'}</>
        )
      },
    },
    {
      dataField: 'slug',
      text: 'Slug',
      formatter: (_, item) => {
        return (
          <>{item?.slug ? item?.slug : '-'}</>
        )
      },
    },
    {
      dataField: 'category',
      text: 'category',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.category ? item?.category : '-'}</>
        )
      },
    },
    {
      dataField: 'post_type',
      text: 'post type',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.post_type ? item?.post_type : '-'}</>
        )
      },
    },
    {
      dataField: 'author_name',
      text: 'author name',
      headerStyle: () => {
        return { minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.author_name ? item?.author_name : '-'}</>
        )
      },
    },
    {
      dataField: 'added_date',
      text: 'added date',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.added_date ? moment(item?.added_date).format("DD MMM YYYY") : '-'}</>
        )
      },
    },
    {
      dataField: 'image_url',
      text: 'image',
      headerStyle: () => {
        return { minWidth: 90 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.image_url ? <img src={item?.image_url} className='blog-images' alt={item?.title} /> : '-'}</>
        )
      },
    },
    {
      dataField: 'feature_image_credit',
      text: 'Image dec',
      headerStyle: () => {
        return { minWidth: 90 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.feature_image_credit ? item?.feature_image_credit : '-'}</>
        )
      },
    },
    {
      dataField: 'is_draft',
      text: 'Draft',
      headerStyle: () => {
        return { minWidth: 90 };
      },
      formatter: (_, item) => {
        return (
          <div className='form-check form-switch custom-switch'>
            <input className="form-check-input"
              type="checkbox"
              role="switch"
              onChange={() => handleDraftStatus(item?.id)}
              checked={item?.is_draft == 1 ? true : false}
            />
          </div>
        )
      },
    },
    {
      text: 'Action',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <div className='white-space'>
            <button className="me-2 p-1 text-primary" style={{ border: 0 }} onClick={() => handleUpdateShow(item?.id)} >
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className="text-danger p-1 custom-tooltip" style={{ border: 0 }} onClick={() => handleShowDelete(item?.id)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
              <span className="hover-tooltip">Move to Trash</span>
            </button>
          </div>
        );
      },
    },
  ];

  const tableId = 'blog-list';
  const { pagination } = TablePagination(data, tableId, 50);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block'>
                <h4 className="g-title">Blogs Post</h4>
                <CommonSearchBar searchProps={props.searchProps} />
                <div className='action-btn'>
                  {role === 'cms' &&
                    <button type="button" className="btn btn-danger btn-sm me-2" onClick={handleTrashShow}>
                      <i className="ri-delete-bin-3-line align-middle me-2"></i> Trash List
                    </button>
                  }
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleAddShow}>
                    <i className="ri-add-line align-middle me-2"></i> Add Blogs
                  </button>
                </div>
              </div>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(data, pagination)}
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
            <div className="font-size-16">Are you sure? You won't to move this blog in Trash?</div>
          </div>
          <div className="action-btn text-center">
            <button type="button" onClick={handleCloseDelete} className="btn btn-secondary btn-sm">No, cancel!</button>
            <button type="button" onClick={handleDeleteBlog} disabled={deleteLoading} className="btn btn-danger btn-sm">
              Yes, Delete {deleteLoading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ListTable;
