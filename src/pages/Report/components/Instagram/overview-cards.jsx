import { Spinner } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../helper';

const InstaOverviewCards = ({ data, postData, currentItem, loading }) => {
  const Reached = data?.reach?.follower || data?.reach?.non_follower ? data?.reach?.follower + data?.reach?.non_follower : 0

  const cardData = [
    { label: "Total Reached", value: "reached", color: "#a308ae", img: require('../../../../assets/images/accounts_reached.png') },
    { label: "Views", value: "views", color: "#e63cca", img: require('../../../../assets/images/accounts_engaged.png') },
    { label: "Content Interactions", value: "content_interactions", color: "#f9a98a", img: require('../../../../assets/images/content_you_shared.png') },
    { label: "Total Post", value: "total_post", color: "#f7dc61", img: require('../../../../assets/images/posts-engagement.png') }
  ];

  const getValue = (key) => {
    switch (key) {
      case 'reached':
        return Reached ?? 0;
      case 'views':
        return data?.views ?? 0;
      case 'content_interactions':
        return data?.total_interactions ?? 0;
      case 'total_post':
        return {
          likes: postData?.likes ? postData?.likes : 0,
          comments: postData?.comments ? postData?.comments : 0,
          shares: postData?.shares ? postData?.shares : 0,
          saved: postData?.saved ? postData?.saved : 0,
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
                          <li><span>Likes</span>{formatCash(getValue(item?.value)?.likes) ?? 0}</li>
                          <li><span>Comments</span>{formatCash(getValue(item?.value)?.comments) ?? 0}</li>
                          <li><span>Shares</span>{formatCash(getValue(item?.value)?.shares) ?? 0}</li>
                          <li><span>Link Clicks</span>{formatCash(getValue(item?.value)?.clicks) ?? 0}</li>
                        </ul>
                      ) : (
                        <div className="likes-content">
                          <div className="number">{formatCash(getValue(item?.value))}</div>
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

export default InstaOverviewCards
