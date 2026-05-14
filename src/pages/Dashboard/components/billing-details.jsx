import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { useState, useEffect } from "react";
import TablePagination from "../../../components/table/table-pagination";
import CustomTable from "../../../components/table";
import { CommonSearchBar, getPagination } from "../../../helper";
import { BillingIcon } from "../../../components/icons/icons";
import AddBillingModal from "./add-billing";
import { Modal } from "react-bootstrap";
import { getBillindDetails } from "../../../services/agency-dashboard";
import { errorToast } from "../../../helper";

const BillingUserDetails = () => {
  const [show, setShow] = useState(false);
  const handleShow = () => {
    setShow(true);
  };
  const handleClose = () => setShow(false);
  const [loading, setLoading] = useState(false);
  const [billingData, setBillingData] = useState([]);

  const fetchBillings = async () => {
    try {
      setLoading(true);
      const { data, status } = await getBillindDetails();
      if (status === 200 && Array.isArray(data?.data)) {
        const mappedData = data.data.map((item) => ({
          name: item.hosting || "-",
          cost: item.cost || "-",
          date: item.date || "-",
          type: item.type || "-",
        }));
        setBillingData(mappedData);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error(error);
      errorToast(error);
    }
  };

  useEffect(() => {
    fetchBillings();
  }, []);

  const hostingLabelMap = {
    aws: "AWS",
    hosting_cost: "Hosting Cost",
    employee_cost: "Employee Cost",
    dataforseo: "Dataforseo",
    marketing_cost: "Marketing Cost",
  };

  const columns = [
    {
      dataField: 'id',
      text: 'No.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: "name",
      text: "Name",
      formatter: (_, item) => {
        const label = hostingLabelMap[item?.name] || item?.name || "-";
        return label;
      },
    },
    {
      dataField: "cost",
      text: "Cost",
      formatter: (_, item) => {
        return item?.cost ? item?.cost : "-";
      },
    },
    {
      dataField: "date",
      text: "Date",
      formatter: (_, item) => {
        return item?.date ? item?.date : "-";
      },
    },
    {
      dataField: "type",
      text: "Type",
      formatter: (_, item) => {
        return item?.type ? item?.type : "-";
      },
    },
  ];

  const tableId = "audit_user_table";
  const { pagination } = TablePagination(billingData, tableId, 10);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={billingData || []}
        columns={columns}
        search
      >
        {(props) => (
          <>
            <div className="title-list-block mb-0 card-title-list">
              <div className="flex-grow-1">
                <h5 className="text-capitalize mb-0">Billing Details</h5>
                <p className="dec-text mt-1">
                  A descriptive body text comes here
                </p>
              </div>
              <CommonSearchBar searchProps={props.searchProps} />
              <button className="btn btn-primary btn-sm rounded-2 gap-2" onClick={handleShow} >
                <BillingIcon /> Add Billing
              </button>
            </div>
            <div className="gtable mb-4 card-table-block">
              <CustomTable
                {...props.baseProps}
                pagination={getPagination(billingData, pagination)}
                loading={loading}
              />
            </div>
          </>
        )}
      </ToolkitProvider>
      <Modal
        backdrop="static"
        keyboard={false}
        className="billing-details-modal"
        size={"md"}
        show={show}
        onHide={handleClose}
        centered
      >
        <>
          <div className="modal-header">
            <h5 className="modal-title"> Add Billing Details </h5>
            <button
              type="button"
              className="btn-close"
              onClick={handleClose}
            ></button>
          </div>
          <AddBillingModal setShow={setShow} fetchBillings={fetchBillings} />
        </>
      </Modal>
    </>
  );
};

export default BillingUserDetails;
