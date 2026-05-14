import React, { useEffect, useState } from 'react'
import { projectArrayList } from '../../../../components/Header/data';
import { CommonChart, MatrixChartDropdown, ProjectDropdown, TimeRangeDropdown } from '../../../../../pages/AgencyDashboard/components/project-chart/common-chart';
import { AnalyticsPageData } from '../../../../../pages/AgencyDashboard/components/project-chart/dropdown-menu';
import { DemoUpdateChartData, timeRangeMapping } from '../../../../../helper';
const AnalyticsChart = ({ setSelectProject, selectProject }) => {
  const [chartData, setChartData] = useState([]);
  const [selectMatrix, setSelectMatrix] = useState({ label: "Total Users", value: 'User' });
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
        <MatrixChartDropdown
          matrixData={AnalyticsPageData}
          value={selectMatrix ?? ''}
          onChange={(obj) => {
            setSelectMatrix(obj);
          }}
        />
        <TimeRangeDropdown
          value={selectTimeRange ?? ''}
          onChange={(obj) => {
            setSelectTimeRange(obj);
          }}
        />
      </div>
      <CommonChart
        chartData={chartData}
        selectMatrix={selectMatrix}
      />
    </>
  )
}

export default AnalyticsChart