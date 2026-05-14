import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Modal, Spinner } from "react-bootstrap";
import TablePagination from "../../../../components/table/table-pagination";
import CustomTable from "../../../../components/table";
import { toast } from "react-toastify";
import { CompetitorsDelete, CompetitorsDetail, CompetitorsUpdate } from "../../../../services/keyword-ranking";
import DeleteModal from "../../../../components/common-modal/delete-modal";
import { errorToast, getPagination } from "../../../../helper";

const CompetitorListTable = ({ data, fetchCompetitorsList, competitorLoading, setShowCompetitor, getCompetitorList, countryList, ranking_step, setUpdateCompetitorCount, competitor_page }) => {
  const { id } = useParams();
  const [updateShow, setUpdateShow] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const table_name = localStorage.getItem('table_name');
  const [updateCompetitor, setUpdateCompetitor] = useState({
    url: null,
    errors: null,
  });

  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true)
  };

  const handleUpdateClose = () => {
    setItemId(null);
    setUpdateShow(false);
  }
  const handleUpdateShow = (id) => {
    setItemId(id);
    setUpdateShow(true);
  };

  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId]);

  const fetchById = async () => {
    try {
      var { data, status } = await CompetitorsDetail(itemId);
      if (status === 200) {
        setUpdateCompetitor(data?.data);
      }
    } catch (error) {
      
    }
  };
  const handleDeleteCompetitor = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await CompetitorsDelete(itemId);
      if (status === 200) {
        setItemId(null);
        setShowDelete(false);
        await fetchCompetitorsList();
        setShowDelete(false);
        // setShowCompetitor(false);
        setUpdateCompetitorCount(true);
        if (!ranking_step || competitor_page) {
          await getCompetitorList(countryList);
        }
        toast.success(data?.message);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      
      errorToast(error);
    }
  };

  const handleUpdateCompetitor = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      let error = {};
      if (!updateCompetitor?.url) {
        error.url = 'Please fill this required field!';
      }
      setUpdateCompetitor({ ...updateCompetitor, errors: error });
      if (Object.keys(error)?.length == 0) {
        const project_id = ranking_step ? atob(table_name) : atob(id)
        const formData = new FormData();
        formData.append('url', updateCompetitor?.url?.replace(/\/+$/, ''));
        formData.append('project_id', project_id);
        var { data, status } = await CompetitorsUpdate(itemId, formData);
        if (status === 200) {
          if (!ranking_step) {
            await getCompetitorList(countryList);
          }
          toast.success(data?.message);
          setUpdateShow(false);
          // setShowCompetitor(false);
          await fetchCompetitorsList();
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setIsProcessing(false);
    } catch (error) {
      
      setIsProcessing(false);
      setUpdateShow(false);
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    setUpdateCompetitor({ ...updateCompetitor, [e.target.name]: e.target.value });
  };


  const columns = [
    {
      dataField: "url",
      text: <>Competitors Added ({data?.length})</>,
      formatter: (_, item) => {
        return (
          <>
            <Link to={item?.url} target="_blank"> {item?.url} </Link>
          </>
        );
      },
    },
    {
      dataField: "url",
      text: "Actions",
      formatter: (_, item) => {
        return (
          <>
            <div className='white-space'>
              <button className="me-2 p-1 text-primary" style={{ border: 0 }} onClick={() => handleUpdateShow(item?.id)}>
                <i className="ri-pencil-fill font-size-16"></i>
              </button>
              <button className="text-danger p-1" style={{ border: 0 }} onClick={() => handleShowDelete(item?.id)}>
                <i className="ri-delete-bin-5-fill font-size-16"></i>
              </button>
            </div>
          </>
        );
      },
    }
  ];

  const tableId = 'competitor-url';
  const { pagination } = TablePagination(data, tableId, 10);

  return (
    <>{data?.length > 0 &&
      <div className="gtable competitor-table-list mb-3">
        <CustomTable
          bootstrap4
          keyField="title"
          data={data || []}
          columns={columns}
          pagination={getPagination(data, pagination)}
          loading={competitorLoading}
        />
      </div>}
      <Modal
        backdropClassName="backdrop-overly"
        className="add-features-modal"
        size={'md'}
        show={updateShow}
        onHide={handleUpdateClose}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Update competitor </h5>
            <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
          </div>
          <div className="modal-body">
            <form className="add-features-form" onSubmit={handleUpdateCompetitor}>
              <div className="mb-3 form-group">
                <label className="form-label">url</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter url"
                  value={updateCompetitor?.url ?? ''}
                  onChange={handleChangeFields}
                  name="url"
                />
                {updateCompetitor?.errors && (
                  <small className="text-danger">{updateCompetitor?.errors?.url}</small>
                )}
              </div>
              <div className="action-btn text-end">
                <button type="submit" style={{ minWidth: '78px' }} disabled={isProcessing} className="btn btn-primary btn-sm">
                  Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
                </button>
              </div>
            </form>
          </div>
        </>
      </Modal>
      <DeleteModal
        backdropClassName="backdrop-overly"
        show={showDelete}
        onHide={handleCloseDelete}
        contentText="Competitor"
        btnComponent={<button type="button" onClick={handleDeleteCompetitor} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default CompetitorListTable;
