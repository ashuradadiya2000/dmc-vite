import React, { useState } from "react";
import CustomTable from "../../../components/table";
import ToolTipCustom from "../../../components/tooltip";
import { CommonSearchBar, formatCash, getPagination, isArrayValid } from "../../../helper";
import TablePagination from "../../../components/table/table-pagination";
import { Modal } from "react-bootstrap";
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';

const AdCopiesCards = ({ data, loading }) => {
  const [modalShow, setModalShow] = useState(false);

  const handleClose = () => {
    setModalShow(false);
  }
  const handleShow = () => {
    setModalShow(true);
  }

  const columns = [
    {
      dataField: "keyword",
      text: <>Keyword</>,
      formatter: (_, item) => {
        return (
          <span style={{ color: "#4180E5" }}>{item?.keyword}</span>
        )
      },
    },
    {
      dataField: "avg_monthly_searches",
      text: <>Avg. mon. <ToolTipCustom values="	Avg. Monthly Searches" /></>,
      formatter: (_, item) => {
        return (
          <>{formatCash(item?.avg_monthly_searches)}</>
        )
      },
    },
    {
      dataField: "competition_index",
      text: <>Comp. <ToolTipCustom values="Competition Index" /></>,
    },
  ];

  const tableId = 'question-keyword'
  const { pagination } = TablePagination(data, tableId, 10);

  const copiesData = [
    {
      id: 1,
      title: "Discover Radiant Skin — Skintature Serum",
      url: "skintature.com/product/ser",
      keywords: 24,
      dec: "Revitalize your skin with our advanced serum — clinically tested ingredients for visible results in 4 weeks.",
    },
    {
      id: 2,
      title: "Tattoo Removal Specialists Near You",
      url: "tattooremoval.co/local",
      keywords: 12,
      dec: "Safe and effective tattoo removal using medical-grade lasers. Book a free consult with certified technicians.",
    },
    {
      id: 3,
      title: "Get 20% Off — First Order Skincare",
      url: "skintature.com/product/ser",
      keywords: 24,
      dec: "Limited time — join thousands who transformed their skin. Free shipping over $50. Easy returns.",
    },
  ];
  return (
    <>
      <div className="card card-body mb-0 copies-wrapper">
        <div className="title-block">
          <h5 className="icons-title title-list-block">Ad Copies</h5>
          <div className="view-all-btn btn ms-auto" onClick={handleShow}>
            View all ad copies <i className="ri-arrow-right-line"></i>
          </div>
        </div>
        <div className="row g-4">
          {isArrayValid(copiesData)?.map((el, index) => {
            return (
              <div className="col-md-4 col-lg-4">
                <div className="card-items" key={index}>
                  <h3>{el?.title}</h3>
                  <div className="card-content">
                    <span className="card-url">{el?.url}</span>
                    <span className="total-value">{el?.keywords} keywords</span>
                  </div>
                  <div className="sort-dec">{el?.dec}</div>
                  <div className="card-content">
                    <span className="card-visit">Visit</span>
                    <div className="btn btn-sm btn-secondary">View Details</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <Modal
        className="keyword-research-wrapper"
        show={modalShow}
        onHide={handleClose}
        size={'lg'}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Question Keyword</h5>
            <button type="button" className="btn-close" onClick={handleClose} ></button>
          </div>
          <div className="modal-body">
            <ToolkitProvider
              bootstrap4
              keyField="keyword"
              data={data || []}
              columns={columns}
              search
            >
              {
                props => (
                  <>
                    <div className='title-list-block'>
                      <CommonSearchBar searchProps={props.searchProps} className="mxw-100" placeholder="Search keyword" />
                    </div>
                    <div className="gtable">
                      <CustomTable
                        {...props.baseProps}
                        pagination={getPagination(data, pagination)}
                        loading={loading}
                      />
                    </div>
                  </>
                )
              }
            </ToolkitProvider>
          </div>
        </>
      </Modal>
    </>
  );
};

export default AdCopiesCards;
