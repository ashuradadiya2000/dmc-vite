import { useEffect, useState } from "react";
import ToolkitProvider from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { Modal, Spinner } from "react-bootstrap";
import { CommonSearchBar, errorToast, getPagination, isArrayValid, isValidHttpUrl, numericSortFunc } from "../../../../../../helper";
import CustomTable from "../../../../../../components/table";
import TablePagination from "../../../../../../components/table/table-pagination";
import {
  formatOrganicValues,
  modifyExportCrCompetitorsDashboard,
  sortCaretFormatterFunction,
} from "../../../utils/common";
import CRTableDownload from "../../../Common/CRTableDownload";
import LogoSvg from "../../../../../../components/logo";
import { toast } from "react-toastify";
import { addCompetitors } from "../../../../../../services/competitive-research";
import ToolTipCustom from "../../../../../../components/tooltip";
const CompetitorsTabSectionTable = ({
  loading = false,
  setUrlValue,
  tableData,
}) => {
  const [filteredTableData, setFilteredTableData] = useState(tableData);
  const [selectedRows, setSelectedRows] = useState([]);

  useEffect(() => {
    if (tableData?.length > 0) {
      setFilteredTableData(tableData);
    }
  }, [tableData]);

  const storedArrayList = localStorage.getItem("competitorTabSectionTable");
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleGetUrl = (domain) => {
    setUrlValue(domain);
    localStorage.setItem("new_domain", domain);
  }

  const columns = [
    {
      dataField: "domain",
      text: `Domains (${filteredTableData?.length})`,
      hidden: parsedArrayList?.domain === true ? true : false,
      headerStyle: () => {
        return { minWidth: 380 };
      },
      formatter: (_, item) => {
        return (
          <div className="audit-title-url">
            <span className="url" onClick={() => handleGetUrl("https://" + item?.domain)}>
              <a href="#urlId" style={{ cursor: "pointer", textDecoration: "underline", color: "#0d6efd" }} >
                {item?.domain}
              </a>
            </span>
          </div>
        );
      },
    },
    {
      dataField: "new_keywords_organic",
      text: "New Keywords Organic",
      hidden: parsedArrayList?.new_keywords_organic === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.new_keywords_organic);
      },
    },
    {
      dataField: "avg_position",
      text: "Average Position",
      hidden: parsedArrayList?.avg_position === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.avg_position);
      },
    },
    {
      dataField: "intersections",
      text: "Intersections",
      hidden: parsedArrayList?.intersections === true ? true : false,
      sort: true,
      sortCaret: sortCaretFormatterFunction,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.intersections);
      },
    },
    {
      dataField: "keyword_total",
      text: "Keyword Total",
      hidden: parsedArrayList?.keyword_total === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return formatOrganicValues(item?.keyword_total);
      },
    },
    {
      dataField: "estimated_paid_traffic_cost",
      text: "Traffic Cost",
      hidden:
        parsedArrayList?.estimated_paid_traffic_cost === true ? true : false,
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      sortCaret: sortCaretFormatterFunction,
      headerStyle: () => {
        return { minWidth: 150 };
      },
      formatter: (_, item) => {
        return (
          <span className="">
            {item?.estimated_paid_traffic_cost
              ? "$" + formatOrganicValues(item?.estimated_paid_traffic_cost)
              : "-"}
          </span>
        );
      },
    },
  ];

  const selectRow = {
    mode: "checkbox",
    onSelect: (row, isSelect) => {
      if (isSelect) {
        setSelectedRows((prev) => [...prev, row]);
      } else {
        setSelectedRows((prev) => prev.filter((r) => r.id !== row.id));
      }
    },

    onSelectAll: (isSelect, rows) => {
      if (isSelect) {
        setSelectedRows(rows);
      } else {
        setSelectedRows([]);
      }
    },

    selected: selectedRows.map((r) => r.id),
  };

  const tableId = "competitorTabSection";
  const { pagination } = TablePagination(filteredTableData, tableId, 10);

  const [showCompetitor, setShowCompetitor] = useState(false);
  const [loadingCompetitor, setLoadingCompetitor] = useState(false);
  const [competitorError, setCompetitorError] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);
  const [tagsUrl, setTagsUrl] = useState([]);
  const [editedValue, setEditedValue] = useState('');
  const [competitorurl, setCompetitorurl] = useState(null);
  const [alreadyDomain, setAlreadyDomain] = useState("");

  const handleCloseCompetitor = () => {
    setShowCompetitor(false);
    setCompetitorurl('');
    setTagsUrl('');
    setCompetitorError('')
  };

  const handleOpenCompetitor = () => {
    setShowCompetitor(true);
    setAlreadyDomain("");
  };

  const location_data = localStorage.getItem("location_data")
  const domain_url = localStorage.getItem("domain_url")
  const comp_res_id = localStorage.getItem("comp_res_id")

  const handleSubmit = async () => {
    try {
      if (tagsUrl?.length > 0) {
        const removeSlash = tagsUrl && tagsUrl?.map((ele) => {
          return ele?.replace(/\/+$/, '');
        });
        const removeFilteredArr = [...new Set(removeSlash)];
        const invalidUrls = removeFilteredArr.filter((url) => !isValidHttpUrl(url));
        if (invalidUrls?.length > 0) {
          setCompetitorError('Please enter valid URLs.');
          setAlreadyDomain("");
          return;
        }

        if (removeFilteredArr?.length >= 11) {
          setCompetitorError('You can add up to 10 competitors only.');
          setAlreadyDomain("");
          return;
        }

        if (removeFilteredArr && Array.isArray(removeFilteredArr) && removeFilteredArr?.length > 0) {
          setLoadingCompetitor(true);
          setCompetitorError(null);
          let payload = {
            target: domain_url,
            intersecting_domains: removeFilteredArr,
            language_name: "English",
            location_code: location_data,
            comp_res_id: comp_res_id,
            limit: removeFilteredArr?.length > 10 ? removeFilteredArr?.length : 10,
          };
          const { status, data } = await addCompetitors(payload);
          if (status === 200) {
            const updatedList = [...data?.data, ...filteredTableData];
            setFilteredTableData(updatedList);
            toast.success(data?.message ?? 'Competitor url created successfully!');
            setCompetitorurl('');
            setTagsUrl('');
            setShowCompetitor(false);
          }
        }
      } else {
        setCompetitorError('Please Enter you Competitor');
      }
      setLoadingCompetitor(false);
    } catch (error) {
      setLoadingCompetitor(false);
      setAlreadyDomain(error?.response?.data);

      errorToast(error);
    }
  };

  const handleInputChangeUrl = (e) => {
    let value = e.target.value.trim();
    value = value.replace(/\s+/g, '');
    value = value.replace(/^:\/\//, '');
    value = value.replace(/^(https?:\/\/)(https?:\/\/)*/i, '$1');
    if (!/^https?:\/\//i.test(value)) {
      value = 'https://' + value;
    }
    if (!value || value === 'https://' || value === 'http://') {
      value = 'https://';
    }

    setCompetitorurl(value);
  };

  const addTag = (value) => {
    if (value.trim() && !tagsUrl.includes(value)) {
      setTagsUrl((prevTags) => [...prevTags, value.trim()]);
      setCompetitorurl('');
    }
  };

  const handleFocusOut = (e) => addTag(e.target.value);

  const handleKeyDown = (e) => {
    const selectionStart = e.target.selectionStart;
    const selectionEnd = e.target.selectionEnd;
    const currentValue = competitorurl;

    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();

      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setCompetitorurl('');
      } else if (selectionStart !== selectionEnd) {
        const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
        setCompetitorurl(updatedValue);
      } else if (selectionStart > 0) {
        const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
        setCompetitorurl(updatedValue);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      addTag(competitorurl);
    }
  };

  const handleInputEditChange = (e) => setEditedValue(e.target.value);

  const handleEditClick = (index) => {
    setEditingIndex(index);
    setEditedValue(tagsUrl[index]);
  };

  const handleInputBlur = () => {
    if (editedValue.trim()) {
      setTagsUrl((prevTags) => prevTags.map((tag, idx) => (idx === editingIndex ? editedValue.trim() : tag)));
    } else {
      removeTag(editingIndex);
    }
    setEditingIndex(null);
    setEditedValue('');
  };

  const handleKeyEditDown = (e) => {
    if (e.key === 'Enter') {
      handleInputBlur();
    }
  };

  const removeTag = (index) => {
    setTagsUrl((prevTags) => prevTags.filter((_, idx) => idx !== index));
  };


  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={filteredTableData || []}
        columns={columns}
        columnToggle
        search
      >
        {(props) => (
          <>
            <div className="title-list-block flex-wrap p-3 justify-between">
              <CommonSearchBar searchProps={props.searchProps} placeholder="Search for domain" />
              <div className="flex flex-wrap">
                <div className="download-column-block">
                  <button className="btn btn-primary btn-sm" onClick={handleOpenCompetitor}>
                    <i className="ri-add-fill me-2 font-size-16"></i>
                    Add Competitors
                  </button>
                  <CRTableDownload
                    csvdata={
                      selectedRows?.length === 0
                        ? filteredTableData
                        : selectedRows || []
                    }
                    exportFunction={modifyExportCrCompetitorsDashboard}
                    page_name="competitors"
                  />
                </div>
              </div>
            </div>
            <div className=" cr-table">
              <CustomTable
                {...props.baseProps}
                selectRow={selectRow}
                pagination={getPagination(filteredTableData, pagination)}
                noDataIndication={
                  loading ? (
                    <div className="google-loading">
                      Fetching your data... It can take a few seconds.{" "}
                      <Spinner animation="border" variant="secondary" />
                    </div>
                  ) : (
                    "No Data Found"
                  )
                }
              />
            </div>
          </>
        )}
      </ToolkitProvider>
      <Modal backdropClassName="backdrop-overly" className="project-flow-modal" backdrop="static" keyboard={false} size="xl" show={showCompetitor} onHide={handleCloseCompetitor} centered fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <div className='logo-breadcrumb-block'>
              <LogoSvg />
              <div className="breadcrumb">
                <li style={{ cursor: 'pointer' }} onClick={handleCloseCompetitor}><i className="ri-arrow-left-s-line"></i>Back to return</li>
              </div>
            </div>
            <div className='row project-card-item'>
              <div className='col-md-12 col-xl-10 col-xxl-6 mx-auto'>
                <div className='project-flow-title'>
                  <h4>Add Competitors <ToolTipCustom values="You can add up to 10 competitors only." icons={<i className="ri-information-line"></i>} /></h4>
                </div>
                <div className='modal-inner-body'>
                  <div className='add-card-block'>
                    <div className="row g-3 mb-3">
                      <div className="col-md-12">
                        <div className="form-group">
                          <div className="competitor-url">
                            <ul className="tag-lists">
                              {isArrayValid(tagsUrl)?.map((el, index) => (
                                <li key={index}>
                                  {editingIndex === index ? (
                                    <input
                                      type="text"
                                      value={editedValue}
                                      onChange={handleInputEditChange}
                                      onBlur={handleInputBlur}
                                      onKeyDown={handleKeyEditDown}
                                      autoFocus
                                      className="edit-input"
                                    />
                                  ) : (
                                    <>
                                      <span className="tag-url">
                                        {el}
                                        <span className="close" onClick={() => removeTag(index)}>&times;</span>
                                      </span>
                                      <span className="edit" onClick={() => handleEditClick(index)}>
                                        <i className="ri-pencil-fill"></i>
                                      </span>
                                    </>
                                  )}
                                </li>
                              ))}
                            </ul>
                            <textarea
                              value={competitorurl}
                              onBlur={handleFocusOut}
                              onChange={handleInputChangeUrl}
                              onKeyDown={handleKeyDown}
                              placeholder="https://www.demo.com"
                              rows="9"
                              className="form-control"
                              required
                            />
                          </div>
                        </div>
                        {competitorError && <small className="text-danger">{competitorError}</small>}
                        {alreadyDomain && alreadyDomain?.error?.length > 0 ? <div className='mt-3'>
                          <ul className='specialchar-keyword-list'>
                            {isArrayValid(alreadyDomain?.error).map((el, i) => {
                              return <li key={i}>{el} </li>
                            })}
                          </ul>
                          <small className="text-danger">{alreadyDomain?.message}</small>
                        </div> : ''}
                      </div>
                    </div>
                    <div className="add-card-btn">
                      <button type="submit" disabled={loadingCompetitor} onClick={handleSubmit} className="btn btn-primary">
                        Submit  {loadingCompetitor && <Spinner className="ms-2" size='sm' />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      </Modal>
    </>
  );
};

export default CompetitorsTabSectionTable;
