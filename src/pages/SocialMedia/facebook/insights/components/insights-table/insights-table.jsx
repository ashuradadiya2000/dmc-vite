import React, { useEffect, useState } from 'react';
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { FbDeletePost, FbPostData } from '../../../../../../services/facebook-meta';
import TablePagination from '../../../../../../components/table/table-pagination';
import UpdateList from './update-list';
import { toast } from 'react-toastify';
import FbViewPost from './view-post';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ReadMore from '../../../../../../components/read-more';
import CustomTable from '../../../../../../components/table';
import DeleteModal from '../../../../../../components/common-modal/delete-modal';
import { useSelector } from 'react-redux';
import { getPagination } from '../../../../../../helper';

const InsightsTable = ({ fbPageId, fbInsightsToken, postData, setPostData, selectAccountList, selectCustomDate, selectChartStatus, setPostStatsData }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const fb_insight_token = localStorage.getItem('fb_insight_token');
  const [postItem, setPostItem] = useState('');
  const [updateShow, setUpdateShow] = useState(false);
  const [postShow, setPostShow] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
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
  const handleUpdateShow = (item) => {
    setPostItem(item);
    setUpdateShow(true);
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
    if (fbPageId && fbInsightsToken) {
      FbGetPostData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fbPageId, selectCustomDate, selectChartStatus]);

  const FbGetPostData = async () => {
    setPostData([]);
    try {
      setLoading(true);
      const payload = {
        project_id: atob(id),
        access_token: fbInsightsToken,
        page_id: fbPageId,
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FbPostData(payload);
      if (status === 200) {
        const sortedData = data?.data && data?.data?.sort((a, b) => new Date(b?.created_time) - new Date(a?.created_time));
        setPostData(sortedData);
        setPostStatsData(data?.stats);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const FbMetaPostDelete = async () => {
    try {
      setIsLoading(true);
      const payload = {
        project_id: atob(id),
        post_id: postItem?.id,
        access_token: fb_insight_token,
        user_id:userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id
      }
      const { data, status } = await FbDeletePost(payload);
      if (status === 200) {
        setPostItem('');
        await FbGetPostData();
        setShowDelete(false);
        toast.success(data?.message);
      }
      setIsLoading(false);
    } catch (error) {

      setIsLoading(false);
      setShowDelete(false);

    }
  };

  const columns = [
    {
      dataField: 'full_picture',
      text: 'post',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.full_picture ? <img src={item?.full_picture} alt={item?.message} title={item?.message} className='post-table-img' /> : '-'
        );
      },
    },
    {
      dataField: 'message',
      text: 'caption',
      headerStyle: () => {
        return { width: '450px', minWidth: '450px' };
      },
      formatter: (_, item) => {
        return (
          item?.message ? <ReadMore text={item?.message} maxLength={50} /> : '-'
        );
      },
    },
    {
      dataField: 'view_type',
      text: 'type',
      formatter: (_, item) => {
        return (
          item?.view_type ? <span className="text-capitalize">{item?.view_type}</span> : '-'
        );
      },
    },
    {
      dataField: 'reaction_count',
      text: 'reactions',
      // sort: true,
      formatter: (_, item) => {
        return (
          <>
            {/* {item?.reaction_count ? <span>{item?.reaction_count}</span> : '0'} */}
            <div className='reactions-icon-block'>
              {item?.reactions?.like ? <span><img className='icon' src={require('../../../../../../assets/images/emoji/like.png')} alt='like' />{item?.reactions?.like}</span> : ''}
              {item?.reactions?.love ? <span><img className='icon' src={require('../../../../../../assets/images/emoji/love.png')} alt='love' />{item?.reactions?.love}</span> : ''}
              {item?.reactions?.care ? <span><img className='icon' src={require('../../../../../../assets/images/emoji/care.png')} alt='care' />{item?.reactions?.care}</span> : ''}
              {item?.reactions?.haha ? <span><img className='icon' src={require('../../../../../../assets/images/emoji/haha.png')} alt='haha' />{item?.reactions?.haha}</span> : ''}
              {item?.reactions?.wow ? <span><img className='icon' src={require('../../../../../../assets/images/emoji/wow.png')} alt='wow' />{item?.reactions?.wow}</span> : ''}
              {item?.reactions?.sad ? <span><img className='icon' src={require('../../../../../../assets/images/emoji/sad.png')} alt='sad' />{item?.reactions?.sad}</span> : ''}
              {item?.reactions?.angry ? <span><img className='icon' src={require('../../../../../../assets/images/emoji/angry.png')} alt='angry' />{item?.reactions?.angry}</span> : ''}
              {item?.reactions?.thankful ? <span><img className='icon' src={require('../../../../../../assets/images/emoji/thankful.png')} alt='thankful' />{item?.reactions?.thankful}</span> : ''}
              {item?.reactions?.hundred ? <span><img className='icon hundred-icon' src={require('../../../../../../assets/images/emoji/hundred.png')} alt='hundred' />{item?.reactions?.hundred}</span> : ''}
            </div>
          </>
        );
      },
    },
    {
      dataField: 'comment_count',
      text: 'comments',
      sort: true,
      formatter: (_, item) => {
        return (
          item?.comment_count ? <span>{item?.comment_count}</span> : '0'
        );
      },
    },
    {
      dataField: 'share_count',
      text: 'share',
      sort: true,
      formatter: (_, item) => {
        return (
          item?.share_count ? <span>{item?.share_count}</span> : '0'
        );
      },
    },
    {
      dataField: 'avg_watch_time',
      text: 'avg. watch time',
      sort: true,
      formatter: (_, item) => {
        return (
          item?.avg_watch_time ? <span>{item?.avg_watch_time}</span> : '0'
        );
      },
    },
    {
      text: 'Total Reactions',
      sort: true,
      formatter: (_, item) => {
        const reactionsSum = Object.values(item?.reactions).reduce((total, value) => total + value, 0);
        return (
          reactionsSum ? <span>{reactionsSum}</span> : '0'
        );
      },
    },
    {
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className="d-flex">
            {item?.is_editable === true ? <>
              {/* {item?.view_type !== 'reel' && <button className='me-2 p-1 text-primary' disabled={item?.view_type === 'reel'} style={{ border: 0 }} onClick={() => handleUpdateShow(item)}>
                <i className="ri-pencil-fill font-size-16"></i>
              </button>} */}
            </> :
              ''}
            <button className='me-2 text-danger p-1' style={{ border: 0 }} onClick={() => handleShowDelete(item)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
            <button className='me-2 text-danger p-1' style={{ border: 0 }}>
              <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">Post Link</Tooltip>}>
                <Link to={item?.post_link} target='_blank'>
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
        return { width: 120, minWidth: 120 };
      },
    }
  ];

  const tableId = 'fbInsights';
  const { pagination } = TablePagination(postData, tableId, 10);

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
                  pagination={getPagination(postData, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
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
            FbGetPostData={FbGetPostData}
            postItem={postItem}
          />
        </>
      </Modal>
      <Modal
        className="view-post-modal"
        size={'lg'}
        show={postShow}
        onHide={handlePostClose}
        centered
        scrollable={true}
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> View Post </h5>
            <button type="button" className="btn-close" onClick={handlePostClose}></button>
          </div>
          <FbViewPost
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
        btnComponent={<button type="button" onClick={FbMetaPostDelete} disabled={isLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {isLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default InsightsTable
