import React, { useState } from "react";
import CustomTable from "../../../../../components/table";
import SearchSelect from "../../../../../components/select";

const ProjectBilling = () => {
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [data, setData] = useState([
    {
      id: 1,
      clientName: "Orlando Rodrigues",
      service: "SEO",
      packageValue: 750,
      monthlyValue: 750,
      startDate: "2024/04/01",
      endDate: "2024/04/01",
      salesManager: "Salomi Chavan",
      paymentReceivedDate: "2024/04/01",
      projectManager: "Jyoti Singh",
    },
    {
      id: 2,
      clientName: "Orlando Rodrigues",
      service: "SEO",
      packageValue: 750,
      monthlyValue: 750,
      startDate: "2024/04/01",
      endDate: "2024/04/01",
      salesManager: "Salomi Chavan",
      paymentReceivedDate: "2024/04/01",
      projectManager: "Jyoti Singh",
    },
    {
      id: 3,
      clientName: "Orlando Rodrigues",
      service: "SEO",
      packageValue: 750,
      monthlyValue: 750,
      startDate: "2024/04/01",
      endDate: "2024/04/01",
      salesManager: "Salomi Chavan",
      paymentReceivedDate: "2024/04/01",
      projectManager: "Jyoti Singh",
    },
    {
      id: 4,
      clientName: "Orlando Rodrigues",
      service: "SEO",
      packageValue: 750,
      monthlyValue: 750,
      startDate: "2024/04/01",
      endDate: "2024/04/01",
      salesManager: "Salomi Chavan",
      paymentReceivedDate: "2024/04/01",
      projectManager: "Jyoti Singh",
    },
    {
      id: 5,
      clientName: "Orlando Rodrigues",
      service: "SEO",
      packageValue: 750,
      monthlyValue: 750,
      startDate: "2024/04/01",
      endDate: "2024/04/01",
      salesManager: "Salomi Chavan",
      paymentReceivedDate: "2024/04/01",
      projectManager: "Jyoti Singh",
    },
  ]);

  const clientsOptions = [
    { value: "orlando", label: "Orlando Rodrigues" },
    { value: "john", label: "John Doe" },
    { value: "jane", label: "Jane Smith" },
  ];

  const statusOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ];

  const dateOptions = [
    { value: "2024-01", label: "January 2024" },
    { value: "2024-02", label: "February 2024" },
    { value: "2024-03", label: "March 2024" },
  ];

  const columns = [
    {
      dataField: "clientName", text: "Client Name", sort: true,
      formatter: (clientName) => {
        return (
          <div><span className="avavatar">JD</span> {clientName}</div>
        );
      }
    },
    { dataField: "service", text: "Service", sort: true },
    {
      dataField: "packageValue",
      text: "Package Value",
      sort: true,
      formatter: formatCurrency,
    },
    {
      dataField: "monthlyValue",
      text: "Monthly Value",
      sort: true,
      formatter: formatCurrency,
    },
    { dataField: "startDate", text: "Start Date", sort: true },
    { dataField: "endDate", text: "End Date", sort: true },
    { dataField: "salesManager", text: "Sales Manager ", sort: true },
    { dataField: "paymentReceivedDate", text: "Payment Received Date", sort: true },
    { dataField: "projectManager", text: "Project Manager", sort: true },
  ];


  function formatCurrency(cell) {
    return <span className="currency">${cell.toFixed(2)}</span>;
  }

  const customSortCaret = (order) => {
    if (!order) return <span className="sort-icon">↕</span>; // Default icon
    else if (order === "asc") return <span className="sort-icon sort-asc">↑</span>;
    else if (order === "desc") return <span className="sort-icon sort-desc">↓</span>;
    return null;
  };

  return (
    <div className="client-payment-table">
      <div className="payment-table-head">
        <div>
          <h6>Client Payment History</h6>
          <p>Check the latest transactions made by clients.</p>
        </div>
        <div className="filters-container">
          <div className="search-box">
            <input type="text" placeholder="Search" />
            <i className="ri-search-line search-icon"></i>
          </div>
          <div className="dropdowns">
            <SearchSelect
              className="react-select"
              placeholder="Clients"
              options={clientsOptions}
              value={selectedClient}
              onChange={setSelectedClient}
            />
            <SearchSelect
              className="react-select"
              placeholder="Client by Status"
              options={statusOptions}
              value={selectedStatus}
              onChange={setSelectedStatus}
            />
            <SearchSelect
              className="react-select"
              placeholder="Date"
              options={dateOptions}
              value={selectedDate}
              onChange={setSelectedDate}
            />
          </div>
        </div>
      </div>
      <CustomTable
        keyField="id"
        data={data}
        columns={columns}
        bordered={false}
        hover
        wrapperClasses="table-responsive"
        condensed
      />
    </div>
  );
};

export default ProjectBilling;
