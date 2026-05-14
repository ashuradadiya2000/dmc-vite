import React, { useEffect, useState } from 'react'
import CustomTable from '../../../../../components/table';
import ReadMore from '../../../../../components/read-more';
import VideosModal from './video-modal';
import { YoutubePlaylist } from '../../../../../services/youtube';
import { useParams } from 'react-router-dom';
import moment from 'moment';

const PlayListTable = ({ acccountConnect, selectCustomDate, setShowReConnect, setExpireToken }) => {
  const { id } = useParams();
  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [videoItem, setVideoItem] = useState('');
  const [show, setShow] = useState(false);
  const handleShow = (item) => {
    setVideoItem(item);
    setShow(true);
  }
  useEffect(() => {
    if (id && acccountConnect) {
      GetYoutubePlaylist();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, acccountConnect, selectCustomDate]);
  const GetYoutubePlaylist = async () => {
    setDataList([]);
    try {
      setLoading(true);
      var { data, status } = await YoutubePlaylist(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'));
      if (status === 200) {
        setDataList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
      if (error?.response?.status == 422) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
      }
    }
  }
  const columns = [
    {
      dataField: 'title',
      text: 'preview',
      headerClasses: 'ps-4',
      classes: 'ps-4',
      formatter: (_, item) => {
        // onClick={() => handleShow(item)}
        return (
          <div className='playlist-img-block'>{item?.thumbnail ? <img src={item?.thumbnail} alt="" /> : ''}
            {item?.title ? <ReadMore text={item?.title} maxLength={50} /> : '-'}
          </div>
        )
      },
    },
    {
      dataField: 'status',
      text: 'status',
      headerStyle: () => {
        return { width: '200px', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <span className='search-volume'>{item?.status ? item?.status : '-'}</span>
        )
      },
    },
    {
      dataField: 'item_count',
      text: 'count',
      headerStyle: () => {
        return { width: '200px', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <span className='search-volume'>{item?.item_count ? item?.item_count : '-'}</span>
        )
      },
    },
    {
      dataField: 'saves',
      text: 'saves',
      headerStyle: () => {
        return { width: '200px', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <span className='search-volume'>{item?.saves ? item?.saves : '-'}</span>
        )
      },
    },
    {
      dataField: 'views',
      text: 'total views',
      headerStyle: () => {
        return { width: '200px', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <span className='search-volume'>{item?.views ? item?.views : '-'}</span>
        )
      },
    },
    // {
    //   text: 'actions',
    //   formatter: (_, item) => {
    //     return (
    //       <div className="d-flex project-btn">
    //         <button className="text-primary p-1" style={{ border: 0 }} >
    //           <i className="ri-pencil-fill font-size-16"></i>
    //         </button>
    //         <button className="text-danger p-1 ms-2" style={{ border: 0 }} >
    //           <i className="ri-delete-bin-5-fill font-size-16"></i>
    //         </button>
    //       </div>
    //     )
    //   },
    // },
  ];

  return (
    <>
      <div className='gtable'>
        <CustomTable
          bootstrap4
          keyField="id"
          data={dataList || []}
          columns={columns}
          loading={loading}
        />
      </div>
      <VideosModal
        show={show}
        setShow={setShow}
        itemData={videoItem}
        setVideoItem={setVideoItem}
        play_list={true}
      />
    </>
  )
}

export default PlayListTable
