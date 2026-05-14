import React from 'react';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Modal from 'react-bootstrap/Modal';
import { toast } from 'react-toastify';
import { CheckSubscription, errorToast } from '../../helper';
import ListTable from './components/list-table';
import { deleteCompany, getCompany } from '../../services/company';
import AddCompany from './AddCompany';
import UpdateCompany from './UpdateCompany';
import { Spinner } from 'react-bootstrap';
import DeleteModal from '../../components/common-modal/delete-modal';

export default function CompanyTable() {
  const [companys, setCompanys] = useState([]);
  const [companyId, setCompanyId] = useState(null);
  const [isUpdated, setIsUpdated] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);
  const { token } = useSelector((state) => state.user);
  const { expired, varified } = CheckSubscription();
  const [loading, setLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const teams = localStorage.getItem('teams');

  const handleShowDelete = (id, name) => {
    setCompanyId(id);
    setCompanyName(name);
    setShowDelete(true);
  };
  const fetchCompany = async () => {
    try {
      setLoading(true);
      const { data, status } = await getCompany();
      if (status === 200) {
        setCompanys(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }
  useEffect(() => {
    if (expired && varified) {
      fetchCompany();
    }
    if (teams === 'true') {
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    // if (teams === 'true') {
    //   fetchCompany();
    // }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUpdated, token])

  const handleCloseAdd = () => setShowAdd(false);
  const handleShowAdd = () => {
    setShowAdd(true);
    setIsProcessing(false);
  };

  const handleCloseUpdate = () => setShowUpdate(false);
  const handleShowUpdate = (id) => {
    setCompanyId(id);
    setShowUpdate(true);
  };
  const handleDeleteCompany = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await deleteCompany(companyId);
      if (status === 200) {
        toast.success(data?.message);
        setShowDelete(false);
        setCompanyName('');
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      
      errorToast(error);
    }
  }
  return (
    <>
      <ListTable
        data={companys}
        handleShowUpdate={handleShowUpdate}
        handleShowAdd={handleShowAdd}
        loading={loading}
        handleShowDelete={handleShowDelete}
      />
      <Modal show={showAdd} onHide={handleCloseAdd} size={'xl'}>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Company </h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <AddCompany setIsUpdated={setIsUpdated} setShowAdd={setShowAdd} setIsProcessing={setIsProcessing} isProcessing={isProcessing} />
        </>
      </Modal>
      <Modal show={showUpdate} onHide={handleCloseUpdate} size={'xl'}>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Update Company</h5>
            <button type="button" className="btn-close" onClick={handleCloseUpdate}></button>
          </div>
          <UpdateCompany companyId={companyId} setIsUpdated={setIsUpdated} setShowUpdate={setShowUpdate} />
        </>
      </Modal>
      <DeleteModal
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText={companyName}
        btnComponent={<button type="button" onClick={handleDeleteCompany} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
}
