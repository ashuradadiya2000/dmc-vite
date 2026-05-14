import React, { useState } from 'react'
import TablePagination from '../../../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../../../components/table';
import { getPagination } from '../../../../helper';

const FinalKeywordTable = ({ setStep, setConnectionModalShow }) => {

  const data = [
    {
      id: 1,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Services',
      clicks: '250',
      impressions: '150',
      position: '15'
    }, {
      id: 2,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Agency',
      clicks: '260',
      impressions: '170',
      position: '12'
    },
    {
      id: 3,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Services',
      clicks: '230',
      impressions: '170',
      position: '14'
    }, {
      id: 4,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Agency',
      clicks: '250',
      impressions: '170',
      position: '35'
    },
    {
      id: 5,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Services',
      clicks: '220',
      impressions: '160',
      position: '55'
    }, {
      id: 6,
      url: 'https://www.example.com/page1',
      keyword: 'SEO Agency',
      clicks: '250',
      impressions: '180',
      position: '15'
    }
  ]

  const columns = [
    {
      text: 'Sr.no',
      formatter: (_, item, index) => {
        return (
          index + 1
        );
      },
    },
    {
      dataField: 'keyword',
      text: 'Queries',
      formatter: (_, item) => {
        return (
          item?.keyword ? item?.keyword : '-'
        );
      },
    },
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
      dataField: 'impressions',
      text: 'Impressions',
      formatter: (_, item) => {
        return (
          item?.impressions ? item?.impressions : '-'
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

  const tableId = 'internal';
  const { pagination } = TablePagination(data, tableId, 10);

  const handleChangeStep = () => {
    setConnectionModalShow(false);
    setStep('');
  }
  return (
    <>
      <div className='step-cards-block'>
        <div className='card-header'>
          <h6>Final Keyword List</h6>
        </div>
        <div className='card-body'>
          <div className='urls-check-block'>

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
                        pagination={getPagination(data, pagination)}
                      // loading={loading}
                      />
                    </div>
                    <div className='text-center'>
                      <button className='btn btn-sm btn-primary min-100' onClick={handleChangeStep}>Start</button>
                    </div>
                  </>
                )
              }
            </ToolkitProvider>
          </div>
        </div>
      </div>
    </>
  )
}

export default FinalKeywordTable
