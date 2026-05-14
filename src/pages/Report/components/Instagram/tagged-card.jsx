import { Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { formatDate, isArrayValid } from '../../../../helper';
import ReadMore from '../../../../components/read-more';

const TaggedCard = ({ data, loading }) => {
  return (
    <>
      <div className='analytics-card card mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>Tagged</h6>
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          data?.length > 0 ?
            <div className='card-body p-3'>
              <div className='review-card-item'>
                {isArrayValid(data)?.map((item, i) => {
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

export default TaggedCard
