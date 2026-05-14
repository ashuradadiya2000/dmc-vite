import React, { useEffect, useState } from 'react';
import { Modal, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import moment from 'moment';
import { InstaStoryData } from '../../../../../../services/instagram';
import ViewStory from './view-story';
import { getPagination } from '../../../../../../helper';

const InsightsStoryTable = ({ instaPageId, selectAccountList, storyData, setStoryData, setPdfData }) => {
  const { id } = useParams();
  const [postShow, setPostShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [postItem, setPostItem] = useState('');

  useEffect(() => {
    if (instaPageId) {
      FbGetPostData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instaPageId]);

  const FbGetPostData = async () => {
    setStoryData([]);
    try {
      setLoading(true);
      const payload = {
        project_id: atob(id),
        account_id: instaPageId,
        // date_range:selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate ?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate ?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await InstaStoryData(payload);
      if (status === 200) {
        const sortedData = data?.data && data?.data?.sort((a, b) => new Date(b?.created_time) - new Date(a?.created_time));
        setStoryData(sortedData);
        setPdfData((prevData) => ({
          ...prevData,
          storyData: [...sortedData],
        }));
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };
  const handlePostShow = (item) => {
    setPostItem(item);
    setPostShow(true);
  };
  const handlePostClose = () => {
    setPostItem('');
    setPostShow(false);
  };
  const columns = [
    {
      dataField: 'thumbnail_url',
      text: 'post',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          item?.thumbnail_url ? <img src={item?.thumbnail_url} alt="" className='post-table-img' /> : '-'
        );
      },
    },
    // {
    //   dataField: 'message',
    //   text: 'caption',
    //   headerStyle: () => {
    //     return { width: '450px',minWidth:'450px' };
    //   },
    //   formatter: (_, item) => {
    //     return (
    //       item?.message ? <ReadMore text={item?.message} maxLength={50} /> : '-'
    //     );
    //   },
    // },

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
      dataField: 'reach',
      text: 'reach',
      // sort: true,
      formatter: (_, item) => {
        return (
          item?.insights?.reach ? <span>{item?.insights?.reach}</span> : '0'
        );
      },
    },
    {
      dataField: 'profile_visits',
      text: 'profile visits',
      // sort: true,
      formatter: (_, item) => {
        return (
          item?.insights?.profile_visits ? <span>{item?.insights?.profile_visits}</span> : '0'
        );
      },
    },
    {
      dataField: 'replies',
      text: 'replies',
      // sort: true,
      formatter: (_, item) => {
        return (
          item?.insights?.replies ? <span>{item?.insights?.replies}</span> : '0'
        );
      },
    },
    {
      dataField: 'shares',
      text: 'shares',
      // sort: true,
      formatter: (_, item) => {
        return (
          item?.insights?.shares ? <span>{item?.insights?.shares}</span> : '0'
        );
      },
    },
    {
      dataField: 'created_time',
      text: 'create time',
      formatter: (_, item) => {
        return (
          item?.created_time ? moment(item?.created_time).format('DD MMM YYYY hh:mm A') : '-'
        );
      },
    },
    {
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className="d-flex">
            <button className='me-2 text-danger p-1' style={{ border: 0 }}>
              <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">Story Link</Tooltip>}>
                <Link to={item?.post_link} target='_blank'>
                  <i className="ri-external-link-line font-size-16"></i>
                </Link>
              </OverlayTrigger>
            </button>
            <button className='text-primary p-1' style={{ border: 0 }} onClick={() => handlePostShow(item)}>
              <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">View Story</Tooltip>}>
                <i className="ri-eye-line font-size-16"></i>
              </OverlayTrigger>
            </button>
          </div>
        );
      },
      headerStyle: () => {
        return { width: 150, minWidth: 150 };
      },
    }
  ];

  const tableId = 'fbInsightsstory';
  const { pagination } = TablePagination(storyData, tableId, 10);

  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={storyData || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(storyData, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
      <Modal
        className="insta-story-modal"
        size={'md'}
        show={postShow}
        onHide={handlePostClose}
        centered
        keyboard={false}
        backdrop="static"
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> View Story </h5>
            <button type="button" className="btn-close" onClick={handlePostClose}></button>
          </div>
          <ViewStory
            setPostShow={setPostShow}
            postItem={postItem}
            selectAccountList={selectAccountList}
          />
        </>
      </Modal>
    </>
  )
}

export default InsightsStoryTable
