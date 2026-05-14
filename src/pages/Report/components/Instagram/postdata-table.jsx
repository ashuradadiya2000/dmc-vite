import React, { useEffect, useState } from 'react';
import { Modal, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../../../components/table';
import TablePagination from '../../../../components/table/table-pagination';
import ReadMore from '../../../../components/read-more';
import { getPagination } from '../../../../helper';
import ViewPost from '../../../SocialMedia/instagram/insights/components/insights-table/view-post';
import { InstaInsightPages } from '../../../../services/instagram';

const PostTableData = ({ data, loading, currentItem, selectedToken }) => {
  const [postItem, setPostItem] = useState('');
  const [postData, setPostData] = useState([]);
  const [postShow, setPostShow] = useState(false);
  const [selectAccountList, setSelectAccountList] = useState("");

  useEffect(() => {
    if (selectedToken?.insta_acc_id) {
      InstaGetAccount();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedToken?.id, selectedToken?.insta_acc_id]);

  const InstaGetAccount = async () => {
    try {
      const payload = {
        project_id: selectedToken?.id,
        account_id: selectedToken?.insta_acc_id
      }
      var { data, status } = await InstaInsightPages(payload);
      if (status === 200) {
        setSelectAccountList(data?.data);
      }
    } catch (error) {
      console.log("error", error);
    }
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
    if (data?.length > 0) {
      const sortedData = data && data?.sort((a, b) => new Date(b?.created_time) - new Date(a?.created_time));
      setPostData(sortedData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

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

  const tableId = 'insta_post';
  const { pagination } = TablePagination(postData, tableId, currentItem?.number_row ?? 10);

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
            selectedToken={selectedToken}
          />
        </>
      </Modal>
    </>
  )
}

export default PostTableData
