import React, { useEffect, useState } from 'react'
import { CheckSubscription, errorToast, isArrayValid } from '../../helper';
import ListTable from './components/list-table';
import { GetTeamsList } from '../../services/teams';

const TeamsManagement = () => {
  const { expired, varified } = CheckSubscription();
  const [allTeamsData, setAllTeamsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const teams = localStorage.getItem('teams');
  const FetchTeamsList = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetTeamsList();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map((item, index) => ({
          number_key: index + 1,
          ...item
        }));
        setAllTeamsData(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  useEffect(() => {
    if (expired && varified) {
      FetchTeamsList();
    }
    if (teams === 'true') {
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>

      <div className="gtable">
        <ListTable
          data={allTeamsData}
          FetchTeamsList={FetchTeamsList}
          loading={loading}
        />
      </div>
    </>
  )
}

export default TeamsManagement
