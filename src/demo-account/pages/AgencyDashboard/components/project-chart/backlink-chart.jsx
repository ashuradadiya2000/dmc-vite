import React, { useEffect, useState } from 'react'
import { CommonChart, MatrixChartDropdown, ProjectDropdown, TimeRangeDropdown } from '../../../../../pages/AgencyDashboard/components/project-chart/common-chart';
import { projectArrayList } from '../../../../components/Header/data';
import { DemoUpdateChartData, timeRangeMapping } from '../../../../../helper';
const BacklinkChart = ({ setSelectProject, selectProject }) => {
  const [chartData, setChartData] = useState([]);
  const [selectMatrix, setSelectMatrix] = useState({ label: "No. Of domains", value: "domains" });
  const [selectTimeRange, setSelectTimeRange] = useState({ label: "Weekly", value: "weekly" });

  const timeRange = [
    { label: "No. Of domains", value: "domains" },
    { label: "No. Of Backlinks", value: "backlinks" },
    { label: "Toxic Score", value: "toxic_score" }
  ];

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
          matrixData={timeRange}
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

export default BacklinkChart