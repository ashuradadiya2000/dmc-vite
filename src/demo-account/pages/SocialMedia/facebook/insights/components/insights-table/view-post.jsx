import React, { useEffect, useState } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { CustomShortTime, formatDate, isArrayValid } from '../../../../../../../helper';
import moment from 'moment';
import { pageDetail } from '../../data';
const ViewPost = ({ postItem }) => {
  const [reactionsData, setReactionsData] = useState(null);
  const autoLinkText = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const wwwUrlRegex = /(^|[^\/])(www\.[\S]+(\b|$))/g;
    const tagRegex = /(#\w+[^\s])/g;
    const splitTag = /(https?:\/\/[^\s]+)|(#\w+[^\s])|(^|[^\/])(www\.[\S]+(\b|$))/g;
    return text && text?.split(splitTag)?.map((part, index) => {
      try {
        if (part && part.match(urlRegex)) {
          return (
            <a key={index} href={part} target="_blank" rel="noopener noreferrer">
              {part}
            </a>
          );
        } else if (part && part.match(tagRegex)) {
          const tag = part.replace('#', '');
          return (
            <a key={index} href={`https://www.facebook.com/hashtag/${tag}`} target="_blank" rel='noopener noreferrer'>
              {part}
            </a>
          );
        } else if (part && part.match(wwwUrlRegex)) {
          return (
            <a key={index} href={`https://${part}`} target="_blank" rel="noopener noreferrer">
              {part}
            </a>
          );
        }
        return part;
      } catch (error) {
         
        return null;
      }
    });
  };

  useEffect(() => {
    if (postItem && postItem?.reactions) {
      const reactionsSum = Object.values(postItem.reactions).reduce((total, value) => total + value, 0);
      setReactionsData(reactionsSum);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className='post-item-block modal-body'>
      <div className="post-img-block">
        <div className="post-img">
          <img src={pageDetail && pageDetail?.profile_img} alt="DM Cockpit" />
        </div>
        <div className="post-img-content">
          <h5>{pageDetail && pageDetail?.name}</h5>
          <span>{formatDate(postItem?.created_time)}</span>
        </div>
      </div>
      <div className="post-message">{autoLinkText(postItem?.message)}</div>
      <div className="post-image-slider">
        <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
          {isArrayValid(postItem?.attachments)?.map((item, i) => {
            return (
              <>
                {item?.src && postItem?.view_type === "video" || postItem?.view_type === "reel" ? <SplideSlide>
                  <video
                    width={"100%"}
                    height={"100%"}
                    title="Welcome to DM Cockpit"
                    loop
                    src={item?.src}
                    autoPlay={true}
                    muted="muted">
                  </video>
                </SplideSlide> : item?.src && postItem?.view_type === "photo" ? <SplideSlide> <img src={item?.src} alt="DM Cockpit" /> </SplideSlide> : ''
                }
              </>
            );
          })}
        </Splide>
      </div>
      <div className='reaction-block'>
        <div className='reactions-icon-block'>
          {postItem?.reactions?.like ? <OverlayTrigger placement="bottom" key="tooltip" overlay={<Tooltip className="url-tooltip reactions-custom-tooltip" id="tooltip"><span>like</span> {postItem?.reactions?.like}</Tooltip>}>
            <span><img className='icon' src={require('../../../../../../../assets/images/emoji/like.png')} alt='like' /></span>
          </OverlayTrigger> : ''}
          {postItem?.reactions?.love ? <OverlayTrigger placement="bottom" key="tooltip" overlay={<Tooltip className="url-tooltip reactions-custom-tooltip" id="tooltip"><span>love</span> {postItem?.reactions?.love}</Tooltip>}>
            <span><img className='icon' src={require('../../../../../../../assets/images/emoji/love.png')} alt='love' /></span>
          </OverlayTrigger> : ''}
          {postItem?.reactions?.care ? <OverlayTrigger placement="bottom" key="tooltip" overlay={<Tooltip className="url-tooltip reactions-custom-tooltip" id="tooltip"><span>care</span> {postItem?.reactions?.care}</Tooltip>}>
            <span><img className='icon' src={require('../../../../../../../assets/images/emoji/care.png')} alt='care' /></span>
          </OverlayTrigger> : ''}
          {postItem?.reactions?.haha ? <OverlayTrigger placement="bottom" key="tooltip" overlay={<Tooltip className="url-tooltip reactions-custom-tooltip" id="tooltip"><span>haha</span> {postItem?.reactions?.haha}</Tooltip>}>
            <span><img className='icon' src={require('../../../../../../../assets/images/emoji/haha.png')} alt='haha' /></span>
          </OverlayTrigger> : ''}
          {postItem?.reactions?.wow ? <OverlayTrigger placement="bottom" key="tooltip" overlay={<Tooltip className="url-tooltip reactions-custom-tooltip" id="tooltip"><span>wow</span> {postItem?.reactions?.wow}</Tooltip>}>
            <span><img className='icon' src={require('../../../../../../../assets/images/emoji/wow.png')} alt='wow' /></span>
          </OverlayTrigger> : ''}
          {postItem?.reactions?.sad ? <OverlayTrigger placement="bottom" key="tooltip" overlay={<Tooltip className="url-tooltip reactions-custom-tooltip" id="tooltip"><span>sad</span> {postItem?.reactions?.sad}</Tooltip>}>
            <span><img className='icon' src={require('../../../../../../../assets/images/emoji/sad.png')} alt='sad' /></span>
          </OverlayTrigger> : ''}
          {postItem?.reactions?.angry ? <OverlayTrigger placement="bottom" key="tooltip" overlay={<Tooltip className="url-tooltip reactions-custom-tooltip" id="tooltip"><span>angry</span> {postItem?.reactions?.angry}</Tooltip>}>
            <span><img className='icon' src={require('../../../../../../../assets/images/emoji/angry.png')} alt='angry' /></span>
          </OverlayTrigger> : ''}
          {postItem?.reactions?.thankful ? <OverlayTrigger placement="bottom" key="tooltip" overlay={<Tooltip className="url-tooltip reactions-custom-tooltip" id="tooltip"><span>thankful</span> {postItem?.reactions?.thankful}</Tooltip>}>
            <span><img className='icon' src={require('../../../../../../../assets/images/emoji/thankful.png')} alt='thankful' /></span>
          </OverlayTrigger> : ''}
          {postItem?.reactions?.hundred ? <OverlayTrigger placement="bottom" key="tooltip" overlay={<Tooltip className="url-tooltip reactions-custom-tooltip" id="tooltip"><span>hundred</span> {postItem?.reactions?.hundred}</Tooltip>}>
            <span><img className='icon hundred-icon' src={require('../../../../../../../assets/images/emoji/hundred.png')} alt='hundred' /></span>
          </OverlayTrigger> : ''}
          <span className='ms-2'>{reactionsData} Reactions</span>
        </div>

      </div>
      <div className='post-chart-block'>
        {isArrayValid(postItem?.comments)?.map((item, i) => {
          return (
            <div className='chart-items' key={i}>
              <div className='chart-item'>
                <div className='image-block'>
                  <img src={require('../../../../../../../assets/images/default-avatar.png')} alt="DM Cockpit" />
                </div>
                <div className='content-block'>
                  <div className='chart-list'>
                    {item?.message}
                    <div className='time-block'>
                      <time title={moment(item?.created_time).format("DD MMM YYYY")}><CustomShortTime date={item?.created_time} /></time>
                    </div>
                  </div>
                </div>
              </div>
              <div className='sub-comments'>
                {isArrayValid(item?.sub_comments)?.map((el, i) => {
                  return (
                    <div className='chart-item'>
                      <div className='image-block'>
                        <img src={require('../../../../../../../assets/images/default-avatar.png')} alt="DM Cockpit" />
                      </div>
                      <div className='content-block'>
                        <div className='chart-list'>
                          {el?.message}
                          <div className='time-block'>
                            <time title={moment(el?.created_time).format("DD MMM YYYY")}><CustomShortTime date={el?.created_time} /></time>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default ViewPost