import React, { useEffect, useState } from 'react';
import ListTable from './components/list-table';
import { CheckSubscription, errorToast } from '../../helper';
import { CouponList } from '../../services/coupon';
import { useDebounce } from '../../components/debounce';
import CustomPagination from '../../components/custom-pagination';
import RowPerPageSelect from '../../components/custom-rowperpage';

const Coupon = () => {
  const { expired, varified } = CheckSubscription();
  const [tokenList, setTokenList] = useState([]);
  const [loading, setLoading] = useState(false);
  const page_coupon = localStorage.getItem('page_coupon');
  const [rowParPage, setRowParPage] = useState(page_coupon ?? '10');
  const [searchValue, setSearchValue] = useState(null);
  const [sortValue, setSortValue] = useState(null);
  const [columnValue, setColumnValue] = useState(null);
  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    if (expired && varified) {
      fetchCouponList();
      localStorage.setItem('page_coupon', rowParPage)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified])

  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      handleSearchProject(searchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  useEffect(() => {
    if (columnValue && sortValue) {
      handleSorting();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortValue, columnValue])

  const fetchCouponList = async () => {
    try {
      setLoading(true);
      const { data, status } = await CouponList(rowParPage ?? "10");
      if (status === 200) {
        setTokenList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const handleChangePage = async (label) => {
    setTokenList([]);
    try {
      setLoading(true);
      if (label) {
        const { status, data } = await CouponList(rowParPage ?? "10", '', label);
        if (status === 200) {
          setTokenList(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
      errorToast(error);
    }
  }

  const handleShowRowParPage = async (val) => {
    setTokenList([]);
    try {
      setLoading(true);
      setRowParPage(val);
      const { data, status } = await CouponList(val, searchValue, '')
      if (status === 200) {
        setTokenList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  }

  const handleSearchProject = async (e) => {
    try {
      if (e) {
        setSearchValue(e);
        const { status, data } = await CouponList(rowParPage ?? "10", e, '');
        if (status === 200) {
          setTokenList(data?.data);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  }

  const handleSearchChange = (e) => {
    if (!e.target.value) {
      fetchCouponList();
    }
    setSearchValue(e.target.value);
  };

  const handleSorting = async () => {
    setTokenList([]);
    try {
      setLoading(true);
      const { status, data } = await CouponList(rowParPage ?? "10", '', "", columnValue, sortValue);
      if (status === 200) {
        setTokenList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
      errorToast(error);
    }
  }
  const tableName = 'coupon';
  return (
    <>
      <div className="gtable">
        <ListTable
          data={tokenList}
          fetchCouponList={fetchCouponList}
          loading={loading}
          searchValue={searchValue}
          handleSearchChange={handleSearchChange}
          setSearchValue={setSearchValue}
          setSortValue={setSortValue}
          setColumnValue={setColumnValue}
        />
      </div>
      <div className='row g-3 align-items-center'>
        <div className='col'>
          <div className='show-pagination-block'>
            {/* <select className="form-control form-select" value={rowParPage} onChange={(e)=>handleShowRowParPage(e.target.value)}>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
              <option value="0">Show All</option>
            </select> */}
            <RowPerPageSelect value={rowParPage} onChange={handleShowRowParPage} tableName={tableName} />
          </div>
        </div>
        <div className='col-md-8'>
          <CustomPagination data={tokenList} handleChangePage={handleChangePage} />
        </div>
      </div>
    </>
  );
};

export default Coupon;
