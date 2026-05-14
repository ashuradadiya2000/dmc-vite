import React, { useEffect, useState } from 'react'
import { CommonChart, ProjectDropdown, TimeRangeDropdown } from '../../../../../pages/AgencyDashboard/components/project-chart/common-chart';
import { projectArrayList } from '../../../../components/Header/data';
import { DemoUpdateChartData, timeRangeMapping } from '../../../../../helper';
const OnpageChart = ({ setSelectProject, selectProject }) => {
  const [chartData, setChartData] = useState([]);
  const [selectMatrix, setSelectMatrix] = useState({ label: "Count", value: 'count' });
  const [selectTimeRange, setSelectTimeRange] = useState({ label: "Weekly", value: "weekly" });

  useEffect(() => {
    const selectedRange = timeRangeMapping[selectTimeRange?.value];
    if (selectedRange) {
      const updatedData = DemoUpdateChartData(selectedRange.data, selectedRange.dates);
      setChartData(updatedData);
    }
  }, [selectTimeRange, selectMatrix, selectProject]);

  return (
    <>
      <div className='title-list-block'>
        <ProjectDropdown
          projectData={projectArrayList}
          value={selectProject ?? ''}
          onChange={(obj) => {
            setSelectProject(obj);
          }}
        />
        <TimeRangeDropdown
          value={selectTimeRange ?? ''}
          onChange={(obj) => {
            setSelectTimeRange(obj);
          }}
          className='ms-auto'
        />
      </div>
      <CommonChart
        chartData={chartData}
        selectMatrix={selectMatrix}
      />
    </>
  )
}

export default OnpageChart