import React, { useEffect, useState } from 'react';
import CustomTable from '../../../components/table';
import { Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../../components/table/table-pagination';
import { useNavigate } from 'react-router-dom';
import { BlogDestroy, BlogRestore, BlogSoftDelete } from '../../../services/cms-blog';
import moment from 'moment/moment';
import { CommonSearchBar, errorToast, getPagination, isArrayValid } from '../../../helper';
import DeleteModal from '../../../components/common-modal/delete-modal';

const TrashListTable = () => {
  const navigate = useNavigate();
  const [blogTrashList, setBlogTrashList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [itemId, setItemId] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [restoreLoading, setRestoreLoading] = useState(false);

  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true)
  };
  const handleGotoBlog = () => {
    navigate(`/cms/blog`);
  };
  const fetchBlogsTrashList = async () => {
    try {
      setLoading(true);
      const { data, status } = await BlogSoftDelete();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          project_title: item?.project?.title,
          author_name: item?.author?.name,
          ...item
        }));
        setBlogTrashList(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  useEffect(() => {
    fetchBlogsTrashList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleRestore = async (id) => {
    try {
      setRestoreLoading(true);
      const { data, status } = await BlogRestore(id);
      if (status === 200) {
        toast.success(data?.message);
        setBlogTrashList([]);
        await fetchBlogsTrashList(data?.data);
        // navigate(`/cms/blog`);
      }
      setRestoreLoading(false);
    } catch (error) {
      setRestoreLoading(false);

      errorToast(error);
    }
  };
  const handleRestoreDeleteBlog = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await BlogDestroy(itemId);
      if (status === 200) {
        setBlogTrashList([]);
        setShowDelete(false);
        await fetchBlogsTrashList(data?.data);
        toast.success(data?.message);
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
      text: 'Action',
      headerStyle: () => {
        return { minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <div className='white-space'>
            <button className="me-2 p-1 text-primary custom-tooltip" style={{ border: 0 }} disabled={restoreLoading} onClick={() => handleRestore(item?.id)}>
              <i className="ri-loop-left-line font-size-16"></i>
              <span className="hover-tooltip">Restore</span>
            </button>
            <button className="text-danger p-1 custom-tooltip" style={{ border: 0 }} onClick={() => handleShowDelete(item?.id)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
              <span className="hover-tooltip">Permanently Delete</span>
            </button>
          </div>
        );
      },
    },
  ];

  const tableId = 'restore-list';
  const { pagination } = TablePagination(blogTrashList, tableId, 50);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={blogTrashList || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block'>
                <h4 className="g-title">Blogs Trash</h4>
                <CommonSearchBar searchProps={props.searchProps} />
                <div className='action-btn'>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleGotoBlog}>
                    Go to Blogs
                  </button>
                </div>
              </div>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(blogTrashList, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
      <DeleteModal
        show={showDelete}
        onHide={handleCloseDelete}
        contentText="blog"
        btnComponent={<button type="button" onClick={handleRestoreDeleteBlog} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default TrashListTable;
