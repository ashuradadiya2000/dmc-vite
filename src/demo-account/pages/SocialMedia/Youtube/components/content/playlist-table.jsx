import React, { useEffect, useState } from 'react'
import CustomTable from '../../../../../../components/table';
import ReadMore from '../../../../../../components/read-more';
import { Spinner } from 'react-bootstrap';
import { playlistData } from '../data';

const PlayListTable = () => {
  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (playlistData) {
      setDataList(playlistData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playlistData]);

  const columns = [
    {
      dataField: 'title',
      text: 'preview',
      headerClasses: 'ps-4',
      classes: 'ps-4',
      formatter: (_, item) => {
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
    </>
  )
}

export default PlayListTable
