import React, { useEffect, useState } from 'react';
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import UpdateList from './update-list';
import { toast } from 'react-toastify';
import ViewPost from './view-post';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ReadMore from '../../../../../../components/read-more';
import CustomTable from '../../../../../../components/table';
import { LinkedinDeletePost, LinkedinPostData } from '../../../../../../services/linkedin';
import LinkedinPagination from '../../../../../../components/custom-pagination/pagination-custom';
import DeleteModal from '../../../../../../components/common-modal/delete-modal';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { errorToast } from '../../../../../../helper';

const InsightsTable = ({ linkedinPageId, postData, setPostData, selectAccountList }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [postItem, setPostItem] = useState('');
  const [updateShow, setUpdateShow] = useState(false);
  const [postShow, setPostShow] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const linkedin_page = localStorage.getItem('linkedin_page');
  const [rowParPage, setRowParPage] = useState(linkedin_page ?? '10');
  const [paginationList, setPaginationList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { userInfo } = useSelector((state) => state?.userInfo);

  const handleCloseDelete = () => {
    setPostItem('');
    setShowDelete(false);
  }

  const handleShowDelete = (item) => {
    setPostItem(item);
    setShowDelete(true);
  };

  const handleUpdateClose = () => {
    setPostItem('');
    setUpdateShow(false);
  };

  const handlePostShow = (item) => {
    setPostItem(item);
    setPostShow(true);
  };

  const handlePostClose = () => {
    setPostItem('');
    setPostShow(false);
  };

  useEffect(() => {
    if (linkedinPageId) {
      LinkedinGetPostData();
      localStorage.setItem('linkedin_page', linkedin_page ?? '10');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkedinPageId]);

  const LinkedinGetPostData = async () => {
    setPostData([]);
    try {
      setLoading(true);
      var { data, status } = await LinkedinPostData(atob(id), 0, rowParPage, linkedinPageId);
      if (status === 200) {
        const sortedData = data?.data && data?.data?.sort((a, b) => new Date(b?.created_at) - new Date(a?.created_at));
        setPostData(sortedData);
        setPaginationList(data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };
  const handleChangePage = async (label) => {
    setPostData([]);
    setCurrentPage(label);
    try {
      setLoading(true);
      if (label) {
        const { status, data } = await LinkedinPostData(atob(id), (label - 1) * rowParPage, rowParPage ?? "10", linkedinPageId);
        if (status === 200) {
          const sortedData = data?.data && data?.data?.sort((a, b) => new Date(b?.created_at) - new Date(a?.created_at));
          setPostData(sortedData);
          setPaginationList(data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }
  const handleShowRowParPage = async (val) => {
    setPostData([]);
    localStorage.setItem('linkedin_page', val);
    setCurrentPage(1);
    try {
      setLoading(true);
      setRowParPage(val);
      const { status, data } = await LinkedinPostData(atob(id), '0', val, linkedinPageId);
      if (status === 200) {
        const sortedData = data?.data && data?.data?.sort((a, b) => new Date(b?.created_at) - new Date(a?.created_at));
        setPostData(sortedData);
        setPaginationList(data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }

  const LinkedinPostDelete = async () => {
    try {
      setIsLoading(true);
      const { data, status } = await LinkedinDeletePost(atob(id), postItem?.id, userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id);
      if (status === 200) {
        setShowDelete(false);
        toast.success(data?.message);
        setPostItem('');
        await LinkedinGetPostData();
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      setShowDelete(false);
      errorToast(error);
    }
  };

  const columns = [
    {
      dataField: "id",
      text: "Sr. No.",
      headerStyle: { width: 30, minWidth: 30 },
      formatter: (_, item, index) => (
        <span>{index + 1}.</span>
      ),
    },
    {
      dataField: 'text',
      text: 'post title',
      headerStyle: () => {
        return { minWidth: '450px', width: '450px' };
      },
      formatter: (_, item) => {
        return (
          item?.text ? <span style={{ wordBreak: 'break-all', whiteSpace: 'normal', display: 'block' }}><ReadMore text={item?.text} maxLength={50} /></span> : '-'
        );
      },
    },
    {
      dataField: 'c_type',
      text: 'type',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.c_type ? <span className="text-capitalize">{item?.c_type}</span> : '-'
        );
      },
    },
    {
      dataField: 'likeCount',
      text: 'likes',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.stat?.likeCount ? <span>{item?.stat?.likeCount}</span> : '0'
        );
      },
    },
    {
      dataField: 'commentCount',
      text: 'comments',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.stat?.commentCount ? <span>{item?.stat?.commentCount}</span> : '0'
        );
      },
    },
    {
      dataField: 'shareCount',
      text: 'shares',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.stat?.shareCount ? <span>{item?.stat?.shareCount}</span> : '0'
        );
      },
    },
    {
      dataField: 'clickCount',
      text: 'click',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.stat?.clickCount ? <span>{item?.stat?.clickCount}</span> : '0'
        );
      },
    },
    {
      dataField: 'engagement',
      text: 'engagement',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.stat?.engagement ? <span>{(item?.stat?.engagement * 100)?.toFixed(2)}%</span> : '0%'
        );
      },
    },
    {
      dataField: 'impressionCount',
      text: 'impression',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.stat?.impressionCount ? <span>{item?.stat?.impressionCount}</span> : '0'
        );
      },
    },
    {
      dataField: 'uniqueImpressionsCount',
      text: 'Unique Visitors',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.stat?.uniqueImpressionsCount ? <span>{item?.stat?.uniqueImpressionsCount}</span> : '0'
        );
      },
    },
    {
      dataField: 'published_at',
      text: 'Published date',
      sort: true,
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.published_at ? moment(item?.published_at)?.format("DD MMM YY, hh:mm:ss A") : ''
        );
      },
    },
    {
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className="d-flex">
            <button className='me-2 text-danger p-1' style={{ border: 0 }} onClick={() => handleShowDelete(item)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
            <button className='me-2 text-danger p-1' style={{ border: 0 }}>
              <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">Post Link</Tooltip>}>
                <Link to={item?.url} target='_blank'>
                  <i className="ri-external-link-line font-size-16"></i>
                </Link>
              </OverlayTrigger>
            </button>
            <button className='text-primary p-1' style={{ border: 0 }} onClick={() => handlePostShow(item)}>
              <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">View Post</Tooltip>}>
                <i className="ri-eye-line font-size-16"></i>
              </OverlayTrigger>
            </button>
          </div>
        );
      },
      headerStyle: () => {
        return { width: 100, minWidth: 100 };
      },
    }
  ];
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={postData || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
      {paginationList?.total_pages ?
        <div className='row g-3 align-items-center'>
          <div className='col'>
            <div className='show-pagination-block'>
              <select className="form-control form-select" value={rowParPage} onChange={(e) => handleShowRowParPage(e.target.value)}>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
                {/* <option value="0">Show All</option> */}
              </select>
            </div>
          </div>
          <div className='col-md-8'>
            <LinkedinPagination currentPage={currentPage} totalPages={paginationList?.total_pages} onPageChange={handleChangePage} />
          </div>
        </div>
        : ''}
      <Modal
        className="add-features-modal"
        size={'md'}
        show={updateShow}
        onHide={handleUpdateClose}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Update Post </h5>
            <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
          </div>
          <UpdateList
            setUpdateShow={setUpdateShow}
            LinkedinGetPostData={LinkedinGetPostData}
            postItem={postItem}
          />
        </>
      </Modal>
      <Modal
        size={'md'}
        show={postShow}
        onHide={handlePostClose}
        centered
        keyboard={false}
        backdrop="static"
      // scrollable={true}
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> View Post </h5>
            <button type="button" className="btn-close" onClick={handlePostClose}></button>
          </div>
          <ViewPost
            setPostShow={setPostShow}
            postItem={postItem}
            selectAccountList={selectAccountList}
          />
        </>
      </Modal>
      <DeleteModal
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText="post"
        btnComponent={<button type="button" onClick={LinkedinPostDelete} disabled={isLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {isLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default InsightsTable
