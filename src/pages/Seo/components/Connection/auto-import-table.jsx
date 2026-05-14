import React, { useState } from 'react'
import TablePagination from '../../../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../../../components/table';
import { getPagination } from '../../../../helper';

const AutoImportTable = () => {
  const [selectKeyword, setSelectKeyword] = useState([]);

  const data = [
    {
      id: 1,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Services',
      search_volume: '250',
      position: '15'
    }, {
      id: 2,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Agency',
      search_volume: '270',
      position: '19'
    },
    {
      id: 3,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Services',
      search_volume: '250',
      position: '15'
    }, {
      id: 4,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Agency',
      search_volume: '270',
      position: '19'
    },
    {
      id: 5,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Services',
      search_volume: '250',
      position: '15'
    }, {
      id: 6,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Agency',
      search_volume: '270',
      position: '19'
    }
  ]

  const columns = [
    {
      dataField: 'url',
      text: 'URL',
      formatter: (_, item) => {
        return (
          <div className='link-title'>
            <span className='url'>{item?.url}</span>
          </div>
        );
      },
    },
    {
      dataField: 'keyword',
      text: 'Keyword',
      formatter: (_, item) => {
        return (
          item?.keyword ? item?.keyword : '-'
        );
      },
    },
    {
      dataField: 'search_volume',
      text: 'search volume',
      formatter: (_, item) => {
        return (
          item?.search_volume ? item?.search_volume : '-'
        );
      },
    },
    {
      dataField: 'position',
      text: 'Position',
      formatter: (_, item) => {
        return (
          item?.position ? item?.position : '-'
        );
      },
    },
    {
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className='action-block'>
            <button className="text-danger p-1" style={{ border: 0 }}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    }
  ];

  const handleOnSelectAll = (isSelect, rows) => {
    if (isSelect) {
      setSelectKeyword(rows);
    } else {
      setSelectKeyword([]);
    }
  };

  const handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      if (!selectKeyword.includes(row)) {
        setSelectKeyword((prev) => [...prev, row]);
      }
    } else {
      setSelectKeyword((prev) => prev.filter((item) => item !== row));
    }
  };

  const selectRow = {
    mode: "checkbox",
    // clickToSelect: true,
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
    selected: selectKeyword.map((item) => item.id),
  };

  const tableId = 'internal';
  const { pagination } = TablePagination(data, tableId, 10);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='gtable'>
                <CustomTable
                  {...props.baseProps}
                  selectRow={selectRow}
                  pagination={getPagination(data, pagination)}
                // loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
    </>
  )
}

export default AutoImportTable
