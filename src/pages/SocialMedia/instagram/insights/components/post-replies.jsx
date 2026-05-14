import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import { InstaTaggedPost } from '../../../../../services/instagram';
import { Link, useParams } from 'react-router-dom';
import { formatDate, isArrayValid } from '../../../../../helper';
import moment from 'moment';
import ReadMore from '../../../../../components/read-more';

const PostReplies = ({ instaPageId, selectCustomDate, selectChartStatus, setPdfData }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [taggedList, setTaggedList] = useState(false);
  useEffect(() => {
    if (instaPageId) {
      InstaTaggedPostData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instaPageId, selectCustomDate, selectChartStatus]);
  const InstaTaggedPostData = async () => {
    try {
      setLoading(true);
      const payload = {
        project_id: atob(id),
        account_id: instaPageId,
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await InstaTaggedPost(payload);
      if (status === 200) {
        setTaggedList(data?.data);
        setPdfData((prevData) => ({
          ...prevData,
          taggedData: [...data?.data],
        }));
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  };

  return (
    <>
      <div className='analytics-card card mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>Tagged</h6>
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          taggedList?.length > 0 ?
            <div className='card-body p-3'>
              <div className='review-card-item'>
                {isArrayValid(taggedList)?.map((item, i) => {
                  const username = item?.user?.split('/');
                  return (
                    <div onClick={() => window.open(item?.post_link, '_blank')} target='_blank' className='keyword-item' key={i}>
                      <div className='image-block'>
                        <img src={item?.full_picture} alt="" />
                      </div>
                      <div className='image-content'>
                        <h6><Link to={item?.user} target='_blank'>{username?.slice(-1)[0]}</Link></h6>
                        <span>{formatDate(item?.created_time)}</span>
                      </div>
                      <div className='dec-text' onClick={(e) => e.stopPropagation()}>{item?.message ? <ReadMore text={item?.message} maxLength={40} /> : '-'}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            : <div className='page-loading'><h6>No Data Found</h6></div>
        }
      </div>
    </>
  )
}

export default PostReplies
