import React, { useEffect, useState } from 'react'
import { CommonChart, MatrixChartDropdown, ProjectDropdown, TimeRangeDropdown } from './common-chart';
import { ChartDropDownList } from './dropdown-menu';
import { useSelector } from 'react-redux';
import { LoadingMessage } from '../../../../helper';

const ProjectChartData = ({ projectList, setSelectProject, selectProject, loading, chartData, selectMatrix, setSelectMatrix, selectTimeRange, setSelectTimeRange, fetchChartList, activeTab, navItems }) => {
  const [matrixData, setMatrixData] = useState([]);
  const { projectDataList } = useSelector((state) => state?.projectListItem);

  useEffect(() => {
    setSelectTimeRange({ label: "Weekly", value: "weekly" });
    const matrixData = ChartDropDownList[activeTab];
    if (matrixData) {
      setMatrixData(matrixData);
    }
  }, [activeTab]);

  const selectTab = navItems?.length > 0 ? navItems?.find(el => el?.eventKey === activeTab) : ''
  return (
    <>
      <div className='title-block'>
        <div className='icons'><img src={require(`../../../../assets/images/agency-icons/${selectTab?.icon}`)} alt="" className='tab-image' /></div>
        <span className='icons-title text-capitalize'>{selectTab?.label} Insight</span>
      </div>
      {loading ? <LoadingMessage className='page-loading' /> :
        projectList?.length > 0 && chartData?.length > 0 ?
          <>
            <div className='title-list-block'>
              <ProjectDropdown
                projectData={projectDataList}
                value={selectProject ?? ''}
                onChange={(obj) => {
                  setSelectProject(obj);
                  fetchChartList(obj?.id, selectMatrix?.value, selectTimeRange?.value);
                }}
              />
              <MatrixChartDropdown
                matrixData={matrixData}
                value={selectMatrix ?? ''}
                onChange={(obj) => {
                  setSelectMatrix(obj);
                  fetchChartList(selectProject?.id, obj?.value, selectTimeRange?.value);
                }}
              />
              <TimeRangeDropdown
                value={selectTimeRange ?? ''}
                onChange={(obj) => {
                  setSelectTimeRange(obj);
                  fetchChartList(selectProject?.id, selectMatrix?.value, obj?.value);
                }}
              />
            </div>
            <CommonChart
              loadingData={loading}
              chartData={chartData}
              selectMatrix={selectMatrix}
            />
          </> :
          <div className='google-loading page-loading'>No Data Found</div>
      }
    </>
  )
}

export default ProjectChartData