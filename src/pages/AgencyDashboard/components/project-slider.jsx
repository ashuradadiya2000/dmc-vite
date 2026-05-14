import { Splide, SplideSlide } from '@splidejs/react-splide';
import { isArrayValid, LoadingMessage } from '../../../helper';
import moment from 'moment';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DefultAvatar from '../../../assets/images/default-avatar.png';

const ProjectSliderCard = ({ blogData, blogLoading }) => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  return (
    <>
      <div className='card card-body p-0'>
        <div className='blog-slider-wrapper'>
          {blogLoading ? <LoadingMessage className="page-loading" /> : blogData?.length > 0 ?
            <>
              <div className='banner-slide'>
                <div className="project-logo">
                  <img src={userInfo?.profile_url ? userInfo?.profile_url : DefultAvatar} alt="" />
                  <h6>Industry News</h6>
                </div>
              </div>
              <Splide options={{ gap: '1rem', perPage: 1, type: 'loop', autoplay: true, arrows: false, arrowPath: 'M23.478 21.5568H10.9243V18.4428H23.478L18.6633 13.3157L20.7311 11.1138L29.0757 19.9998L20.7311 28.8858L18.6633 26.6838L23.478 21.5568V21.5568Z', }} >
                {isArrayValid(blogData)?.slice(0, 3)?.map((item, index) => (
                  <SplideSlide key={index}>
                    <div className='banner-slide'>
                      <Link to={`https://www.dmcockpit.com/blogs/${item?.slug}`} target='_blank' className='blog-content-wrapper'>
                        <div className='blog-images'>
                          <img src={item?.image_url} alt="" />
                          <div className='blog-date'>
                            <span className='days'>{moment(item?.added_date)?.format("DD")}</span>
                            <span className='months'>{moment(item?.added_date)?.format("MMMM")}</span>
                          </div>
                        </div>
                        {/* <div className='blog-content'>
                    <div className='blog-category'>{item?.category}</div>
                    <div className='blog-title'>{item?.meta_title}</div>
                    <div className='blog-dec'>{item?.meta_desc}</div>
                  </div> */}
                      </Link>
                    </div>
                  </SplideSlide>
                ))}
              </Splide>
            </> : <div className="page-loading">No Data Found</div>}
        </div>
      </div>
    </>
  )
}

export default ProjectSliderCard
