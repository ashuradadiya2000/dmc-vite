import { Splide, SplideSlide } from '@splidejs/react-splide';
import { CustomShortTime, isArrayValid } from '../../../../../../helper';
import moment from 'moment';
const ViewStory = ({ postItem, selectAccountList }) => {
  return (
    <>
      <div className='post-item-block modal-body'>
        <div className="post-image-slider">
          <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
            {isArrayValid(postItem?.attachments)?.map((item, i) => {
              return (
                <>
                  {item?.src && item?.media_type === "VIDEO" ? <SplideSlide>
                    <video
                      width={"100%"}
                      height={"100%"}
                      title="Welcome to DM Cockpit"
                      loop
                      src={item?.src}
                      autoPlay={true}
                      muted="muted">
                    </video>
                  </SplideSlide> : item?.src && item?.media_type === "IMAGE" ? <SplideSlide> <img src={item?.src} alt="DM Cockpit" /> </SplideSlide> : ''
                  }
                </>
              );
            })}
          </Splide>
          <div className="post-img-block">
            <div className="post-img">
              <img src={selectAccountList && selectAccountList?.profile_picture_url} alt="DM Cockpit" />
            </div>
            <div className="post-img-content">
              <h5>{selectAccountList && selectAccountList?.name} <time title={moment(postItem?.created_time).format("DD MMM YYYY")}><CustomShortTime date={postItem?.created_time} /></time></h5>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ViewStory