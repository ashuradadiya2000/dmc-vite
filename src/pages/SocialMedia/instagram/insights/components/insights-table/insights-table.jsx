import React, { useEffect, useState } from 'react';
import { Modal, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import TablePagination from '../../../../../../components/table/table-pagination';
import UpdateList from './update-list';
import ViewPost from './view-post';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ReadMore from '../../../../../../components/read-more';
import CustomTable from '../../../../../../components/table';
import { InstaPostData } from '../../../../../../services/instagram';
import { getPagination } from '../../../../../../helper';

const InsightsTable = ({ instaPageId, postData, setPostData, selectAccountList, selectCustomDate, selectChartStatus, setPostStatsData, setPostLoading, setPdfData }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [postItem, setPostItem] = useState('');
  const [updateShow, setUpdateShow] = useState(false);
  const [postShow, setPostShow] = useState(false);
  const add_comments = localStorage.getItem('add_comments')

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
    localStorage.removeItem('add_comments');
  };
  const handlePostClose = () => {
    setPostItem('');
    setPostShow(false);
  };
  useEffect(() => {
    if (instaPageId) {
      InstaGetPostData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instaPageId, selectCustomDate, selectChartStatus, add_comments]);

  const InstaGetPostData = async () => {
    setPostData([]);
    setPostStatsData(null);
    try {
      setLoading(true);
      setPostLoading(true);
      const payload = {
        project_id: atob(id),
        account_id: instaPageId,
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await InstaPostData(payload);
      if (status === 200) {
        const sortedData = data?.data && data?.data?.sort((a, b) => new Date(b?.created_time) - new Date(a?.created_time));
        setPostData(sortedData);
        setPostStatsData(data?.stats);
        setPdfData((prevData) => ({
          ...prevData,
          postData: [...sortedData],
        }));
      }
      setLoading(false);
      setPostLoading(false);
    } catch (error) {
      setLoading(false);
      setPostLoading(false);
    }
  };

  const columns = [
    {
      dataField: 'thumbnail_url',
      text: 'post',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: '120px', minWidth: '120px' };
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
      headerStyle: () => {
        return { width: '120px', minWidth: '120px' };
      },
      formatter: (_, item) => {
        return (
          item?.insights?.likes ? <span>{item?.insights?.likes}</span> : '0'
        );
      },
    },
    {
      dataField: 'comments',
      text: 'comments',
      headerStyle: () => {
        return { width: '120px', minWidth: '120px' };
      },
      formatter: (_, item) => {
        return (
          item?.insights?.comments ? <span>{item?.insights?.comments}</span> : '0'
        );
      },
    },
    {
      dataField: 'shares',
      text: 'shares',
      headerStyle: () => {
        return { width: '120px', minWidth: '120px' };
      },
      formatter: (_, item) => {
        return (
          item?.insights?.shares ? <span>{item?.insights?.shares}</span> : '0'
        );
      },
    },
    {
      dataField: 'reach',
      text: 'reach',
      headerStyle: () => {
        return { width: '120px', minWidth: '120px' };
      },
      formatter: (_, item) => {
        return (
          item?.insights?.reach ? <span>{item?.insights?.reach}</span> : '0'
        );
      },
    },
    {
      dataField: 'total_interactions',
      text: 'interactions',
      headerStyle: () => {
        return { width: '120px', minWidth: '120px' };
      },
      formatter: (_, item) => {
        return (
          item?.insights?.total_interactions ? <span>{item?.insights?.total_interactions}</span> : '0'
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
            {/* <button className='me-2 text-danger p-1' style={{ border: 0 }} onClick={() => handleShowDelete(item)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button> */}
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
        return { width: 100, minWidth: 100 };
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
            InstaGetPostData={InstaGetPostData}
            postItem={postItem}
          />
        </>
      </Modal>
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
            selectAccountList={selectAccountList}
          />
        </>
      </Modal>
    </>
  )
}

export default InsightsTable
