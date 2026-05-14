import React from 'react'
import { Modal } from 'react-bootstrap';

const VideosModal = ({ setShow, show, itemData, setVideoItem, play_list }) => {

  const handleClose = () => {
    setVideoItem('');
    setShow(false);
  }

  const VideoPlayer = ({ data, videoId }) => {
    if (!data) return null;
    let modifiedPlayer;

    if (play_list) {
      modifiedPlayer = data.replace(
        `http://www.youtube.com/embed/videoseries?list=${videoId}`,
        `http://www.youtube.com/embed/videoseries?list=${videoId}&autoplay=1&mute=1`
      );
    } else {
      modifiedPlayer = data.replace(
        `youtube.com/embed/${videoId}`,
        `youtube.com/embed/${videoId}?autoplay=1&mute=1`
      );
    }
    
    return (
      <div className="video-container mb-2" dangerouslySetInnerHTML={{ __html: modifiedPlayer }} />
    );
  };

  return (
    <>
      <Modal size={'md'} show={show} onHide={handleClose} centered className='top-video-modal'>
        <div className="modal-header ghead">
          <h5 className="modal-title">Top Video </h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className="modal-body">
          <VideoPlayer data={itemData?.player} videoId={itemData?.id} />
          <div className='sort-dec'>{itemData?.title}</div>
        </div>
      </Modal>
    </>
  )
}

export default VideosModal
