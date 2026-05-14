import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import { formatCash, selectOptionsConvert, textCapitalize } from '../../../../../../helper';
import SearchSelect from '../../../../../../components/select';

const LikesBox = ({ data, loadingInsights }) => {
  const [insightsData, setInsightsData] = useState('');
  const [selectViewers, setSelectViewers] = useState({
    value: 'likes',
    label: 'likes'
  });
  useEffect(() => {
    if (data) {
      setInsightsData({
        curr: data?.curr,
        pre: data?.pre
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const InsightBox = ({ title, bgColor, imageSrc, currValue, prevValue, dropDownMenu, youtube_watchtime }) => {
    const difference = currValue - prevValue;
    return (
      <div className='col-sm-6 col-md-6 col-xl'>
        <div className='insights-boxs' style={{ "--bgcolor": bgColor }}>
          <div className={`box-title ${dropDownMenu ? 'dropdown-title' : ''}`}>{title} {youtube_watchtime && selectViewers?.label === "watch_time" && '(hours)'} {dropDownMenu ? dropDownMenu : ''}</div>
          {loadingInsights ? (
            <div className='text-center'><Spinner animation="grow" size="sm" /></div>
          ) : (
            <div className='dec-content'>
              <img src={imageSrc} alt="" />
              <div className='likes-content'>
                <div className='number'>
                  {difference !== 0 && <sup><i className={difference > 0 ? 'ri-arrow-up-line text-green' : `ri-arrow-down-line text-white`}></i></sup>}
                  {youtube_watchtime && selectViewers?.label === "watch_time" ? (currValue / 60)?.toFixed(1) : formatCash(currValue) || 0}
                </div>
                {difference !== 0 && <div className='like-date-list ps-4'>
                  <strong>{difference !== 0 && `${difference > 0 ? '+' : '-'}`}{formatCash(Math.abs(difference))}</strong>
                </div>}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const viewList = ["likes", "comments", "dislikes", "watch_time", "subscriber_lost"]
  const viewData = selectOptionsConvert(viewList);

  return (
    <div className='mb-4'>
      <div className='row g-3 g-xxl-4'>
        <InsightBox
          title="Views"
          bgColor="#000000"
          imageSrc={require('../../../../../../assets/images/content_you_shared.png')}
          currValue={insightsData?.curr?.views ?? 0}
          prevValue={insightsData?.pre?.views ?? 0}
        />
        <InsightBox
          title="Shares"
          bgColor="#00000080"
          imageSrc={require('../../../../../../assets/images/feed.png')}
          currValue={insightsData?.curr?.shares ?? 0}
          prevValue={insightsData?.pre?.shares ?? 0}
        />
        <InsightBox
          dropDownMenu={
            <SearchSelect
              options={viewData || []}
              getOptionLabel={(opt) => opt?.label}
              getOptionValue={(opt) => opt.value}
              value={selectViewers ?? ''}
              onChange={(item) => {
                setSelectViewers(item);
              }}
              placeholder="Select Viewers"
              maxMenuHeight={150}
              formatOptionLabel={viewersData => (
                <div className="project-item">
                  <span>{textCapitalize(viewersData?.label?.replaceAll('_', ' '))}</span>
                </div>
              )}
              className="viewers-dropdown"
              isSearchable={false}
            />
          }
          title={textCapitalize(selectViewers?.value?.replaceAll('_', ' '))}
          bgColor="#FD0100"
          imageSrc={require('../../../../../../assets/images/thumbs-up.png')}
          currValue={insightsData?.curr?.likes ? insightsData?.curr[selectViewers?.value] ?? 0 : 0}
          prevValue={insightsData?.pre?.likes ? insightsData?.pre[selectViewers?.value] ?? 0 : 0}
          youtube_watchtime={true}
        />
        <InsightBox
          title="Subscribers"
          bgColor="#B50304"
          imageSrc={require('../../../../../../assets/images/followers-youtube.png')}
          currValue={insightsData?.curr?.subscriber_gained ?? 0}
          prevValue={insightsData?.pre?.subscriber_gained ?? 0}
        />
      </div>
    </div>
  )
}

export default LikesBox
