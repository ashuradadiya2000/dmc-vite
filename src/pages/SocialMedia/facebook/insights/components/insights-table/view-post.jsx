import React, { useEffect, useState } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { CustomShortTime, formatDate, isArrayValid } from '../../../../../../helper';
import moment from 'moment';
const FbViewPost = ({ postItem, selectAccountList }) => {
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
  }, [postItem]);

  const ReactionIcons = ({ reactions = {} }) => {
    return (
      <>
        {Object.entries(reactions).map(([key, value]) =>
          value ? (
            <OverlayTrigger
              key={key}
              placement="bottom"
              overlay={
                <Tooltip
                  className="url-tooltip reactions-custom-tooltip"
                  id={`tooltip-${key}`}
                >
                  <span>{key}</span> {value}
                </Tooltip>
              }
            >
              <span>
                <img
                  className={`icon ${key === "hundred" ? "hundred-icon" : ""}`}
                  src={require(`../../../../../../assets/images/emoji/${key}.png`)}
                  alt={key}
                />
              </span>
            </OverlayTrigger>
          ) : null
        )}
      </>
    );
  };

  return (
    <div className='post-item-block modal-body'>
      <div className="post-img-block">
        <div className="post-img">
          <img src={selectAccountList && selectAccountList?.profile_img} alt="DM Cockpit" />
        </div>
        <div className="post-img-content">
          <h5>{selectAccountList && selectAccountList?.name}</h5>
          <span>{formatDate(postItem?.created_time || postItem?.start_date * 1000)}</span>
        </div>
      </div>
      <div className="post-message">{autoLinkText(postItem?.message)}</div>
      <div className="post-image-slider">
        <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
          {isArrayValid(postItem?.attachments)?.map((item, i) => {
            return (
              <>
                {postItem?.view_type === "video" || postItem?.media_type === "VIDEO" || postItem?.view_type === "reel" || postItem?.media_type === "REEL" ? <SplideSlide>
                  <video
                    width={"100%"}
                    height={"100%"}
                    title="Welcome to DM Cockpit"
                    loop
                    src={item?.src}
                    autoPlay={true}
                    muted="muted">
                  </video>
                </SplideSlide> : (postItem?.view_type === "photo" || postItem?.media_type === "IMAGE" || postItem?.media_type === "STORY") ? <SplideSlide> <img src={item?.src} alt="DM Cockpit" /> </SplideSlide> : ''
                }
              </>
            );
          })}
        </Splide>
      </div>
      <div className='reaction-block'>
        <div className='reactions-icon-block'>
          <ReactionIcons
            reactions={postItem?.reactions}
          />
          <span className='ms-2'>{reactionsData} Reactions</span>
        </div>
      </div>
      <div className='post-chart-block'>
        {isArrayValid(postItem?.comments)?.map((item, i) => {
          return (
            <div className='chart-items' key={i}>
              <div className='chart-item'>
                <div className='image-block'>
                  <img src={require('../../../../../../assets/images/default-avatar.png')} alt="DM Cockpit" />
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
                        <img src={require('../../../../../../assets/images/default-avatar.png')} alt="DM Cockpit" />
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

export default FbViewPost