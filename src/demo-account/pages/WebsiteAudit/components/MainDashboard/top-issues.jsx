import React, { useEffect, useState } from 'react'
import CustomTable from '../../../../../components/table';
import { calculateSum, formatMoney, isArrayValid } from '../../../../../helper';
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../assets/images/warnings.png";
import SuggestionsIcon from "../../../../../assets/images/suggestion.png";
import NoticesIcon from "../../../../../assets/images/notices.png";
import { KeyCount } from './topissue-data';
const TopIssues = ({ data, loading, handleSeoFilter, handleCollapse }) => {
  const [topIsseueData, setTopIsseueData] = useState([]);
  useEffect(() => {
    if (data) {
      const arrayList = [];
      for (const key in data) {
        if (typeof data[key] === 'object') {
          for (const subKey in data[key]) {
            arrayList.push({ category: key, name: subKey, value: data[key][subKey] });
          }
        }
      }

      const matchedErrors = isArrayValid(arrayList)?.map(item => {
        const title = KeyCount[item?.name];
        if (title) {
          return {
            category: item?.category,
            name: item?.name,
            title: title,
            value: item?.value ? item?.value : 0
          };
        }
        return null;
      }).filter(item => item !== null);
      setTopIsseueData(matchedErrors)
    }
  }, [data])

  const viewAllSum = calculateSum(isArrayValid(topIsseueData)?.map(el => el?.value));

  const columns = [
    {
      dataField: 'name',
      text: '',
      classes: 'ps-4 pe-0',
      headerClasses: 'ps-4 pe-0',
      headerStyle: () => {
        return { width: '40px', minWidth: '40px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.title ? <div className='top-issue-title'>
            {item?.category === "errors" && <img src={ErrorsIcon} alt="Errors" style={{ "--bg-color": "#f15249a6", }} />}
            {item?.category === "warnings" && <img src={WarningsIcon} alt="Warnings" style={{ "--bg-color": "#f0c419a6", }} />}
            {item?.category === "suggestions" && <img src={SuggestionsIcon} alt="SuggestionsIcon" style={{ "--bg-color": "#c989ffa6", }} />}
            {item?.category === "notices" && <img src={NoticesIcon} alt="Notices" style={{ "--bg-color": "#c7ced2", }} />}
          </div> : '-'}</>
        )
      },
    },
    {
      dataField: 'name',
      text: 'Top Issues',
      formatter: (_, item) => {
        return (
          <>{item?.title ? item?.title : '-'}</>
        )
      },
    },
    {
      dataField: 'value',
      text: <a href='#title' className='view-all' onClick={() => { handleSeoFilter("all_issues"); handleCollapse("title") }}>View All ({viewAllSum ? formatMoney(viewAllSum) : 0}) 
      {/* <i className="ri-more-2-fill ms-2"></i> */}
      </a>,
      classes: 'text-end',
      headerClasses: 'pe-4 text-end',
      formatter: (_, item) => {
        return (
          <>{item?.value ? item?.value : '0'}</>
        )
      },
    }
  ];
  return (
    <>
      <div className="gtable left-right-shape">
        <CustomTable
          bootstrap4
          keyField="id"
          data={topIsseueData || []}
          columns={columns}
          loading={loading}
        />
      </div>
    </>
  )
}

export default TopIssues
