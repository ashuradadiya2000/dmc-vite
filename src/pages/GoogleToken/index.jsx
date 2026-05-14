import React, { useEffect, useState } from 'react';
import ListTable from './components/list-table';
import { toast } from 'react-toastify';
import { CheckSubscription, errorToast } from '../../helper';
import { GoogleList } from '../../services/google-token';

const GoogleToken = () => {
  const { expired, varified } = CheckSubscription();
  const [tokenList, setTokenList] = useState([]);
  const [loading, setLoading] = useState(false);
  const fetchGoogleTokenList = async () => {
    try {
      setLoading(true);
      const { data, status } = await GoogleList();
      if (status === 200) {
        setTokenList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  useEffect(() => {
    if (expired && varified) {
      fetchGoogleTokenList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <ListTable
        data={tokenList}
        fetchGoogleTokenList={fetchGoogleTokenList}
        loading={loading}
      />
    </>
  );
};

export default GoogleToken;
