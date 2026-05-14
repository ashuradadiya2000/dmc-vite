import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import CustomTable from '../../../components/table';
import { Link } from 'react-router-dom';

const RecheckUrlList = ({ data, loading, setSelectUrl, selectUrl }) => {

  const columns = [
    {
      dataField: 'url',
      text: 'URL',
      formatter: (_, item) => {
        return (
          <div className='link-title'>
            <span className='url'>{item?.url} </span>
            {item?.broken_link ? <strong className='ms-1'>({item?.broken_code})</strong> : ''}
            <OverlayTrigger overlay={<Tooltip className="url-tooltip">{item?.url}</Tooltip>}>
              <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link>
            </OverlayTrigger>
          </div>
        );
      },
    },
  ];

  const handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      // if (selectUrlList && selectUrlList?.length > 0) {
      //   setSelectUrlList([...selectUrlList, row]);
      // } else {
      //   setSelectUrlList([row]);
      // }
      if (!selectUrl.includes(row?.id)) {
        setSelectUrl([...selectUrl, row?.id])
      }
    } else {
      setSelectUrl(selectUrl?.filter((j) => j != row.id));
      // setSelectUrlList(selectUrlList?.filter((x) => x.id !== row.id));
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    const ids = rows;
    if (isSelect && ids?.length > 0) {
      // setSelectUrlList(ids);
      setSelectUrl(ids?.map((el) => el?.id))
    } else {
      // setSelectUrlList([]);
      setSelectUrl([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };

  return (
    <div className='gtable'>
      <CustomTable
        bootstrap4
        keyField="url"
        data={data || []}
        columns={columns.sort((a, b) => a.id - b.id)}
        selectRow={selectRow}
        loading={loading}
      />
    </div>
  )
}

export default RecheckUrlList
