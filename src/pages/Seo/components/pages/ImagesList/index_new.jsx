import React, { useState } from 'react';
import CustomTable from '../../../../../components/table';
import ExportSeoImage from '../../../../../components/export-seo-image';
import TablePagination from '../../../../../components/table/table-pagination';
import { getPagination } from '../../../../../helper';

const ImagesLinkListNew = ({ data, imageFilterStatus }) => {
  const [imageData, setImageData] = useState([]);
  const [selected, setSelected] = useState([]);
  const [selectImage, setSelectImage] = useState([]);
  const [checkedAll, setCheckedAll] = useState(false);

  const columns = [
    {
      dataField: 'image_url',
      text: 'Image',
      sort: true,
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: '25%', minWidth: '25%' };
      },
      formatter: (_, item) => {
        return (
          <>
            <div className='image-list-link'>
              <img src={item?.image_url} alt="" />
            </div>
          </>
        );
      },
    },
    {
      dataField: 'alt_text',
      text: 'Alt Text',
      sort: true,
      headerStyle: () => {
        return { width: '25%', minWidth: '25%' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.alt_text ? item?.alt_text : '-'}
          </>
        );
      },
    },
    {
      dataField: 'image_url',
      text: 'Image URL',
      sort: true,
      headerStyle: () => {
        return { width: '25%', minWidth: '25%' };
      },
      formatter: (_, item) => {
        const url = item?.image_url;
        const urlArray = url.split('/');
        const url_name = urlArray?.slice(-1)[0];
        return (
          <div style={{ wordBreak: 'break-all' }}>{item?.image_url ? url_name?.replaceAll('-', ' ') : '-'}</div>
        );
      },
    },

    {
      dataField: 'size',
      text: 'Image Size',
      sort: true,
      headerStyle: () => {
        return { width: '25%', minWidth: '25%' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.size ? item?.size : '-'}</>
        );
      },
    },
  ];

  const handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      if (imageData && imageData?.length > 0) {
        setImageData([...imageData, row]);
        setSelected([...selected, row?.id])
      } else {
        setSelected([row?.id])
        setImageData([row]);
      }
      if (!selectImage.includes(row?.id)) {
        setSelectImage([...selectImage, row?.id])
      }
    } else {
      setSelectImage(selectImage?.filter((j) => j != row?.id));
      setImageData(imageData?.filter((x) => x.id !== row?.id));
      setSelected(selected.filter((x) => x !== row.id))
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    const ids = data;
    setCheckedAll(isSelect)
    if (isSelect && ids?.length > 0) {
      const all = data?.map((el) => el?.id);
      setSelected(all);
      setImageData(ids);
      setSelectImage(ids?.map((el) => el?.id))
    } else {
      setSelected([]);
      setImageData([]);
      setSelectImage([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    selected: selected,
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };

  const tableId = 'imagelink';
  const { pagination } = TablePagination(data, tableId, 8);
  return (
    <>
      <div className='modal-body title-modal'>
        <div className={`image-table pt-0 ${imageFilterStatus == "imagealt" ? "bg-error" : imageFilterStatus == "imagesize" ? "bg-warnings" : imageFilterStatus == "imagealtlength" ? "bg-suggestion" : ''}`}>
          <div className='export-image-block'>
            {imageFilterStatus == "imagealt" ? <div className='image-message'>The image is missing an alt tag altogether.</div> : imageFilterStatus == "imagesize" ? <div className='image-message'>Large image file sizes.</div> : imageFilterStatus == "imagealtlength" ? <div className='image-message'>Keep alt tags concise and to the point, typically within 125 characters.</div> : ''}
            <ExportSeoImage
              csvdata={imageData}
              defaultData={data}
              checkedAll={checkedAll}
              selectImage={selectImage}
            />
          </div>
          <div className="gtable">
            <CustomTable
              bootstrap4
              keyField="id"
              data={data || []}
              columns={columns}
              selectRow={selectRow}
              pagination={getPagination(data, pagination)}
              noDataIndication={data?.length == "0" || data?.length == 0 ? 'No Data Found' : ''}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default ImagesLinkListNew
