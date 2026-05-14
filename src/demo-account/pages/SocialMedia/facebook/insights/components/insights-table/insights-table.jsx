import React, { useEffect, useState } from 'react';
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { postDetails } from '../../data';
import TablePagination from '../../../../../../../components/table/table-pagination';
import ReadMore from '../../../../../../../components/read-more';
import CustomTable from '../../../../../../../components/table';
import ViewPost from './view-post';

const InsightsTable = () => {
  const [loading, setLoading] = useState(false);
  const [postItem, setPostItem] = useState('');
  const [postData, setPostData] = useState('');
  const [postShow, setPostShow] = useState(false);
  
  const handlePostShow = (item) => {
    setPostItem(item);
    setPostShow(true);
  };
  const handlePostClose = () => {
    setPostItem('');
    setPostShow(false);
  };
  useEffect(() => {
    if (postDetails) {
      const sortedData = postDetails && postDetails?.data?.sort((a, b) => new Date(b?.created_time) - new Date(a?.created_time));
      setPostData(sortedData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postDetails]);

  const columns = [
    {
      dataField: 'full_picture',
      text: 'post',
      classes: 'ps-4',
      headerClasses: 'ps-4',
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
              {item?.reactions?.like ? <span><img className='icon' src={require('../../../../../../../assets/images/emoji/like.png')} alt='like' />{item?.reactions?.like}</span> : ''}
              {item?.reactions?.love ? <span><img className='icon' src={require('../../../../../../../assets/images/emoji/love.png')} alt='love' />{item?.reactions?.love}</span> : ''}
              {item?.reactions?.care ? <span><img className='icon' src={require('../../../../../../../assets/images/emoji/care.png')} alt='care' />{item?.reactions?.care}</span> : ''}
              {item?.reactions?.haha ? <span><img className='icon' src={require('../../../../../../../assets/images/emoji/haha.png')} alt='haha' />{item?.reactions?.haha}</span> : ''}
              {item?.reactions?.wow ? <span><img className='icon' src={require('../../../../../../../assets/images/emoji/wow.png')} alt='wow' />{item?.reactions?.wow}</span> : ''}
              {item?.reactions?.sad ? <span><img className='icon' src={require('../../../../../../../assets/images/emoji/sad.png')} alt='sad' />{item?.reactions?.sad}</span> : ''}
              {item?.reactions?.angry ? <span><img className='icon' src={require('../../../../../../../assets/images/emoji/angry.png')} alt='angry' />{item?.reactions?.angry}</span> : ''}
              {item?.reactions?.thankful ? <span><img className='icon' src={require('../../../../../../../assets/images/emoji/thankful.png')} alt='thankful' />{item?.reactions?.thankful}</span> : ''}
              {item?.reactions?.hundred ? <span><img className='icon hundred-icon' src={require('../../../../../../../assets/images/emoji/hundred.png')} alt='hundred' />{item?.reactions?.hundred}</span> : ''}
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
            <button className='me-2 text-primary p-1' style={{ border: 0 }} disabled>
              <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">Post Link</Tooltip>}>
                  <i className="ri-external-link-line font-size-16"></i>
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
                  pagination={pagination}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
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
          <ViewPost
            setPostShow={setPostShow}
            postItem={postItem}
          />
        </>
      </Modal>
    </>
  )
}

export default InsightsTable
