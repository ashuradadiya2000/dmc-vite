import React, { useEffect, useState } from 'react'
import { errorToast, getPercentage, renderRateChange } from '../../../helper'
import { toast } from 'react-toastify';
import { GadsOverview } from '../../../services/google-ads';
import moment from 'moment';

const TableRow = ({ item, selectChartStatus, selectCustomDate, currentKey, previousKey }) => {
  const [itemData, setItemData] = useState('');
  useEffect(() => {
    if (item?.id) {
      fetchRowData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);
  const fetchRowData = async () => {
    try {
      if (item?.project_con_token_count === 1 && item?.g_ads_customer_id !== null && item?.g_ads_manager_id !== null && item?.id) {
        try {
          const payload = {
            project_id: item?.id,
            customer_id: item?.g_ads_customer_id,
            manager_id: item?.g_ads_manager_id,
            date_range: selectChartStatus?.selectCustomDate === false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
          }
          const { data, status } = await GadsOverview(payload);
          if (status === 200) {
            if (item?.id) {
              setItemData({
                curr_ctr: data?.curr_data?.ctr ?? 0,
                pre_ctr: data?.pre_data?.ctr ?? 0,
                curr_impressions: data?.curr_data?.impressions ?? 0,
                pre_impressions: data?.pre_data?.impressions ?? 0,
              });
            }
          }
        } catch (error) {
           
          errorToast(error);
        }
      }
    } catch (error) {
      console.error("error", error);
      errorToast(error);
    }
  };
  const currentItem = itemData[currentKey];
  const previousItem = itemData[previousKey];
  const totalItem = getPercentage(currentItem, previousItem);

  return (
    <>
      {item?.project_con_token_count == 0 || item?.g_ads_customer_id == null ? '-' : <>
        {currentItem == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentItem}
        {renderRateChange(currentItem, previousItem, totalItem)}
      </>}
    </>
  )
}

export default TableRow
