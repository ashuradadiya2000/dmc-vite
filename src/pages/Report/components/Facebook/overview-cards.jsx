import { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import { isArrayValid } from '../../../../helper';

const OverviewCards = ({ data, postData, currentItem, loading }) => {
  const [likesData, setLikesData] = useState(null);
  useEffect(() => {
    if (data?.length > 0) {
      ManageListStatus(data);
    }
  }, [data]);

  const ManageListStatus = (data) => {
    const obj = {
      page_views: data?.reduce((acc, cur) => acc + (cur?.page_views ?? 0), 0),
      impression: data?.reduce((acc, cur) => acc + (cur?.total_impressions ?? 0), 0),
      engagement: data?.reduce((acc, cur) => acc + (cur?.engagement ?? 0), 0),
      link_clicks: data?.reduce((acc, cur) => acc + (cur?.link_clicks ?? 0), 0),
    }
    setLikesData(obj);
  }

  const cardData = [
    { label: "Total Views", value: "total_views", color: "#0015a7", img: require('../../../../assets/images/accounts_reached.png') },
    { label: "Impressions", value: "impressions", color: "#385af9", img: require('../../../../assets/images/accounts_engaged.png') },
    { label: "Content Interactions", value: "content_interactions", color: "#10aef1", img: require('../../../../assets/images/total-posts.png') },
    { label: "Total Post", value: "total_post", color: "#93bde1", img: require('../../../../assets/images/posts-engagement.png') }
  ];

  const getValue = (key) => {
    switch (key) {
      case 'total_views':
        return likesData?.page_views ?? 0;
      case 'impressions':
        return likesData?.impression ?? 0;
      case 'content_interactions':
        return likesData?.engagement ?? 0;
      case 'total_post':
        return {
          likes: postData?.like_count ?? 0,
          comments: postData?.comment_count ?? 0,
          shares: postData?.share_count ?? 0,
          clicks: likesData?.link_clicks ?? 0
        };
      default:
        return 0;
    }
  };
  return (
    <>
      <div className="row g-3">
        {isArrayValid(cardData)?.map((item, idx) => {
          const selectTab = currentItem?.tabs?.find(el => el?.value === item?.value);
          if (selectTab) {
            return (
              <div key={idx} className={`col-sm-6 col-md${item?.value === "total_post" ? " col-md-12 col-xxl-4" : ""}`} >
                <div className="insights-boxs" style={{ "--bgcolor": item?.color }}>
                  <div className="box-title">{item?.label}</div>

                  {loading ? (
                    <div className="text-center">
                      <Spinner animation="grow" size="sm" />
                    </div>
                  ) : (
                    <div className="dec-content">
                      <img src={item?.img} alt={item?.label} />

                      {item?.value === "total_post" ? (
                        <ul className="likes-list">
                          <li><span>Likes</span>{getValue(item?.value)?.likes}</li>
                          <li><span>Comments</span>{getValue(item?.value)?.comments}</li>
                          <li><span>Shares</span>{getValue(item?.value)?.shares}</li>
                          <li><span>Link Clicks</span>{getValue(item?.value)?.clicks}</li>
                        </ul>
                      ) : (
                        <div className="likes-content">
                          <div className="number">{getValue(item?.value)}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          }
        })}
      </div>
    </>
  )
}

export default OverviewCards
