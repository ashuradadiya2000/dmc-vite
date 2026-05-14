import React, { useEffect, useState } from 'react';
import { autoLinkText, CustomShortTime, formatMoney, isArrayValid } from '../../../../../../helper';
import AvatarImg from '../../../../../../assets/images/default-avatar.png';
import { SuccessChecked } from '../../../../../../components/icons/icons';
import moment from 'moment';
import { useParams } from 'react-router-dom';
import { LinkedinPostDocuments, LinkedinPostImage, LinkedinPostVideos } from '../../../../../../services/linkedin';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { Spinner } from 'react-bootstrap';

const ViewPost = ({ postItem, selectAccountList, selectedProject }) => {
  const { id } = useParams();
  const [commentsData, setCommentsData] = useState([]);
  const [postData, setPostData] = useState('');
  const [domainData, setDomainData] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (postItem) {
      setCommentsData(postItem);
      if (postItem?.c_type !== "poll") {
        LinkedinGetImage(postItem?.content);
      }
      if (postItem?.c_type === "article") {
        const domainUrl = postItem?.content?.data?.source
        const domain = new URL(domainUrl).hostname;
        setDomainData(domain);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postItem]);

  const LinkedinGetImage = async (contentItem) => {
    try {
      setLoading(true);
      const payload = {
        project_id: selectedProject?.id ? selectedProject?.id : atob(id),
        content: contentItem,
      }
      if (postItem?.c_type === "image" || postItem?.c_type === "multiImage" || postItem?.c_type === "carousel") {
        var { data, status } = await LinkedinPostImage(payload);
        if (status === 200) {
          setPostData(data?.data);
        }
      } else if (postItem?.c_type === "video") {
        var { data, status } = await LinkedinPostVideos(payload);
        if (status === 200) {
          setPostData(data?.data);
        }
      } else if (postItem?.c_type === "document") {
        var { data, status } = await LinkedinPostDocuments(payload);
        if (status === 200) {
          setPostData(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const highestVoteItem = commentsData?.content && commentsData?.content?.data?.options?.reduce((max, item) => item?.voteCount > max.voteCount ? item : max, commentsData?.content?.data?.options[0]);

  return (
    <>
      <div className='post-item-block modal-body'>
        <div className='linkedin-post-block'>
          <div className="post-img-block">
            <div className="post-img">
              <img src={selectAccountList?.logo ? selectAccountList?.logo : AvatarImg} alt="DM Cockpit" />
            </div>
            <div className="post-img-content">
              <h5>{selectAccountList && selectAccountList?.name}</h5>
              <span>{selectAccountList?.followers ? formatMoney(selectAccountList?.followers) : 0} followers</span>
              <span><time title={moment(commentsData?.created_at).format("DD MMM YYYY, HH:mm:ss")}><CustomShortTime date={commentsData?.created_at} /></time></span>
            </div>
          </div>
          <div className='message-chat-block'>
            <div className='comments-list'>
              <div className="post-message">{autoLinkText(postItem?.text, 'linkedin')}</div>
              {commentsData?.c_type === 'poll' &&
                <div className='linkedin-content-data'>
                  <h6>{commentsData?.content && commentsData?.content?.data?.question}</h6>
                  <div className='linkedin-progress-block'>
                    {isArrayValid(commentsData?.content?.data?.options)?.map((el, i) => {
                      return (
                        <div className='content-item' key={i}>
                          <div className='progress-block' style={{ '--total': Math.round((el?.voteCount / commentsData?.content?.data?.uniqueVotersCount) * 100) + '%', '--bg-color': highestVoteItem?.voteCount === el?.voteCount ? '#d7e9fa' : '#e8e8e8' }}>
                            <span>{el?.text} {el?.isVotedByViewer === true ? <SuccessChecked /> : ''}</span>
                          </div>
                          <div className='progress-total'>{el?.voteCount == 0 ? 0 : Math.round((el?.voteCount / commentsData?.content?.data?.uniqueVotersCount) * 100)}%</div>
                        </div>
                      );
                    })}
                  </div>
                  <p className='total-votes'>{commentsData?.content && commentsData?.content?.data?.uniqueVotersCount} votes</p>
                </div>
              }
              {postItem?.c_type === "image" || postItem?.c_type === "multiImage" || postItem?.c_type === "carousel" || postItem?.c_type === "video" || postItem?.c_type === "document" ?
                <div className="post-image-slider mb-0">
                  {loading ? <div className='page-loading'><Spinner animation="border" size='sm' variant="secondary" /></div> :
                    <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
                      {isArrayValid(postData)?.map((item, i) => {
                        return (
                          <>
                            {commentsData?.c_type === "video" ?
                              <>
                                <SplideSlide>
                                  <video
                                    controls="controls"
                                    width={"100%"}
                                    height={"100%"}
                                    title="Welcome to DM Cockpit"
                                    loop
                                    src={item?.url}
                                    autoPlay={true}
                                    muted="muted">
                                  </video>
                                </SplideSlide>
                              </> :
                              postItem?.c_type === "document" ? <SplideSlide><embed src={item} type="application/pdf" height="340px" width="100%"></embed></SplideSlide> : <SplideSlide> <img src={item} alt="DM Cockpit" /> </SplideSlide>
                            }
                          </>
                        );
                      })}
                    </Splide>}
                </div>
                : ''}
              {commentsData?.c_type === 'article' &&
                <div className='article-block'>
                  <div className='article-card'>
                    <a href={commentsData?.content?.data?.source} target='_blank' rel="noreferrer">
                      <div className='d-block'>{commentsData?.content?.data?.title}</div>
                      <span>{domainData && domainData}</span>
                    </a>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ViewPost