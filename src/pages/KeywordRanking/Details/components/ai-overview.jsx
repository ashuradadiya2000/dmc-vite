import React, { useEffect, useState } from 'react'
import AISummaryCard from '../../../../components/summary-ai';
import { RankingCaptain } from '../../../../services/keyword-ranking';
import { useLocation, useParams } from 'react-router-dom';
import moment from 'moment';
import { useSelector } from 'react-redux';

const RankingAiOverview = () => {
  const { id } = useParams();
  const location = useLocation();
  const { start, end, customlist } = useSelector((state) => state?.dateRange);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  const [openCollapse, setOpenCollapse] = useState(null);
  const [loadingMap, setLoadingMap] = useState({});
  const [aiData, setAiData] = useState(null);
  const [aiError, setAiError] = useState(null);

  useEffect(() => {
    setOpenCollapse(null);
    setAiData(null);
    setAiError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  const handleSubmitCaptain = async (key) => {
    const isCurrentlyOpen = openCollapse === key;
    if (isCurrentlyOpen) {
      setOpenCollapse(null);
      return;
    }
    setLoadingMap(prev => ({ ...prev, [key]: true }));
    setOpenCollapse(key);
    try {
      const startDate = moment(start || customlist[0]).format("YYYY-MM-DD");
      const endDate = moment(end || customlist?.slice(-1)[0]).format("YYYY-MM-DD");
      const formData = new FormData();
      formData.append('startDate', moment(startDate).format('YYYY-MM-DD'));
      formData.append('endDate', moment(endDate).format('YYYY-MM-DD'));
      formData.append('locationId', selectedLocation?.location_id);
      formData.append('searchEngine', selectedLocation?.search_engine);
      const { data, status } = await RankingCaptain(atob(id), formData);
      if (status === 200) {
        setAiData(data?.data);
      }
    } catch (error) {
      if (error?.response?.data?.message) {
        setAiError(error?.response?.data?.message);
      }
    } finally {
      setTimeout(() => {
        setLoadingMap(prev => ({ ...prev, [key]: false }));
      }, 3000);
    }
  };
  return (
    <>
      <AISummaryCard
        title=" Would you like to check how your keywords are ranking?"
        openCollapse={openCollapse}
        collapseKey="summary-ai"
        loading={loadingMap["summary-ai"]}
        handleActionBtn={handleSubmitCaptain}
        contentText={aiData}
        errorContent={aiError}
      />
    </>
  )
}

export default RankingAiOverview