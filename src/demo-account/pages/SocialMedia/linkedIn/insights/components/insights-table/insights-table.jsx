import React, { useEffect, useState } from 'react';
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ViewPost from './view-post';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ReadMore from '../../../../../../../components/read-more';
import CustomTable from '../../../../../../../components/table';
import { feedsData } from '../../data';
import TablePagination from '../../../../../../../components/table/table-pagination';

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
    if (feedsData) {
      const sortedData = feedsData && feedsData?.sort((a, b) => new Date(b?.created_at) - new Date(a?.created_at));
      setPostData(sortedData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const columns = [
    {
      dataField: 'text',
      text: 'post title',
      classes: 'ps-4',
      headerClasses: 'ps-4',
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

  const tableId = 'linkdin_age';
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
        size={'md'}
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
