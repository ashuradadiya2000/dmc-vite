import React, { useEffect, useState } from 'react';
import ListTable from './components/list-table';

const UserManagement = () => {
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const [loading, setLoading] = useState(false);
  const teams = localStorage.getItem('teams');


  useEffect(() => {
    if (teams === 'true') {
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 2);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="card mb-0">
        <div className="card-body p-4">
          <div className="gtable">
            <ListTable
              show={show}
              setShow={setShow}
              loading={loading}
              handleShow={handleShow}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default UserManagement;

