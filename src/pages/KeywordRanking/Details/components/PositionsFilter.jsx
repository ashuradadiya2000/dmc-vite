import { useEffect, useState } from 'react';
import ToggleButtonGroups from '../../../../components/ToggleButtonGroup';
import ToolTipCustom from '../../../../components/tooltip';
import { isArrayValid } from '../../../../helper';
import { Spinner } from 'react-bootstrap';

const PositionsFilter = ({ detailsEventsData, current, getSummaryByTopPositions, loading }) => {
  const [filterData, setFilterData] = useState(null);

  useEffect(() => {
    if (detailsEventsData?.position_filter) {
      setFilterData(detailsEventsData?.position_filter);
    } else {
      setFilterData(null);
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [detailsEventsData]);

  const topPositions = [
    { label: 'All', value: 'all' },
    { label: 'Top 1', value: '1,1' },
    { label: 'Top 3', value: '1,3' },
    { label: 'Top 5', value: '1,5' },
    { label: 'Top 10', value: '1,10' },
    { label: 'Top 30', value: '1,30' },
    { label: ' > 100', value: '100,100' },
  ];

  const positionData = filterData ? [
    { label: 'Top 1', data: filterData?.top1 },
    { label: 'Top 3', data: filterData?.top3 },
    { label: 'Top 5', data: filterData?.top5 },
    { label: 'Top 10', data: filterData?.top10 },
    { label: 'Top 30', data: filterData?.top30 },
    { label: '> 100', data: filterData?.graterThen100 },
  ] : [];


  const PositionFilterItem = ({ total, upDown }) => (
    <div className="pos-fil">
      {loading ? <Spinner animation="grow" size="sm" /> : <>
        {total}
        {upDown === null || upDown === 0 ? '' : (
          upDown && <span className={upDown > 0 ? 'text-success' : 'text-danger'}>
            <i className={`font-size-14 ${upDown > 0 ? 'ri-arrow-up-s-fill' : 'ri-arrow-down-s-fill'}`}> </i>
            {Math.abs(upDown)}
          </span>
        )}
      </>}
    </div>
  );

  return (
    <div className="row no-gutters align-items-center">
      <div className="col-xl-8">
        <div className="card-body px-0 pt-0">
          <h4 className="card-title">Positions Filters: <ToolTipCustom values="Position filters provide valuable insights into the word distribution in top lists based on the latest check for the chosen period. Compare dynamics to previous checks for a comprehensive analysis." /></h4>
          <div className="pos-fil-manin">
            <div className="pos-fil">&nbsp;&nbsp;&nbsp;</div>
            {isArrayValid(positionData)?.map((position, index) => (
              <div key={index} className="pos-fil">
                {loading ? <Spinner animation="grow" size="sm" /> : position.data?.percentage}
              </div>
            ))}
          </div>
          <ToggleButtonGroups
            type="radio"
            name="top-position-d"
            className="posfiltt"
            defaultValue={'all'}
            list={topPositions}
            value={current}
            checked="all"
            variant="secondary"
            onChange={getSummaryByTopPositions}
          />
          <div className="pos-fil-manin">
            <div className="pos-fil">
              {loading ? <Spinner animation="grow" size="sm" /> : filterData?.total_keyword}
            </div>
            {isArrayValid(positionData)?.map((position, index) => (
              <PositionFilterItem
                key={index}
                total={position?.data?.total}
                upDown={position?.data?.upDown}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PositionsFilter;
