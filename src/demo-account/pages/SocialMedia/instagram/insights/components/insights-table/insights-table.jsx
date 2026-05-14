import React, { useEffect, useState } from 'react';
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import TablePagination from '../../../../../../../components/table/table-pagination';
// import ViewPost from './view-post';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ReadMore from '../../../../../../../components/read-more';
import CustomTable from '../../../../../../../components/table';
import { postData } from '../../data';
import ViewPost from './view-post';

const InsightsTable = () => {
  const [postItem, setPostItem] = useState('');
  const [postShow, setPostShow] = useState(false);
  const [postDataList, setPostDataList] = useState([]);

  const handlePostShow = (item) => {
    setPostItem(item);
    setPostShow(true);
    localStorage.removeItem('add_comments');
  };
  const handlePostClose = () => {
    setPostItem('');
    setPostShow(false);
  };
  useEffect(() => {
    if (postData) {
      const sortedData = postData?.data && postData?.data?.sort((a, b) => new Date(b?.created_time) - new Date(a?.created_time));
      setPostDataList(sortedData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postData]);

  const columns = [
    {
      dataField: 'thumbnail_url',
      text: 'post',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: '100px', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.thumbnail_url ? <img src={item?.thumbnail_url} alt="" className='post-table-img' /> : '-'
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
      dataField: 'media_type',
      text: 'type',
      formatter: (_, item) => {
        return (
          item?.media_type ? <span className="text-capitalize">{item?.media_type === 'VIDEO' ? 'REEL' : item?.media_type?.replaceAll('_', ' ')}</span> : '-'
        );
      },
    },
    {
      dataField: 'likes',
      text: 'likes',
      formatter: (_, item) => {
        return (
          item?.insights?.likes ? <span>{item?.insights?.likes}</span> : '0'
        );
      },
    },
    {
      dataField: 'comments',
      text: 'comments',
      formatter: (_, item) => {
        return (
          item?.insights?.comments ? <span>{item?.insights?.comments}</span> : '0'
        );
      },
    },
    {
      dataField: 'shares',
      text: 'shares',
      formatter: (_, item) => {
        return (
          item?.insights?.shares ? <span>{item?.insights?.shares}</span> : '0'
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

  const tableId = 'fbInsights';
  const { pagination } = TablePagination(postDataList, tableId, 10);

  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={postDataList || []}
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
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
      <Modal
        className="insta-post-modal"
        size={'lg'}
        show={postShow}
        onHide={handlePostClose}
        centered
        keyboard={false}
        backdrop="static"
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
