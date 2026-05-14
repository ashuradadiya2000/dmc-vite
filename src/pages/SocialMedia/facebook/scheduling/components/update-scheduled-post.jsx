import React, { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { FbUpdateScheduledPost } from '../../../../../services/facebook-meta';
import SearchSelect from '../../../../../components/select';
import timezones from 'timezones-list';
import DatePicker from 'react-multi-date-picker';
import TimePicker from 'react-multi-date-picker/plugins/time_picker';
import moment from 'moment';
import { errorToast, isArrayValid } from '../../../../../helper';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { InstaUpdateScheduledPost } from '../../../../../services/instagram';
import { LinkedinUpdateScheduledPost } from '../../../../../services/linkedin';

const UpdateSchedulingPost = ({ setUpdateSchedulingShow, FbGetPostData, postItem, setSelectedTimeZone, selectedTimeZone, fbInsightsToken, fbPageId, InstaGetPostData, selectInstaAccountList, selectLinkedinAccountList, LinkedInGetPostData }) => {
  const { id } = useParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [dateTime, setDateTime] = useState(null);
  const [attachments, setAttachments] = useState([]);
  const fileInputRef = useRef(null);
  const [videoFile, setVideoFile] = useState('');
  const [postValue, setPostValue] = useState({
    message: null,
    errors: null
  });
  useEffect(() => {
    if (postItem) {
      setPostValue(postItem);
      if (postItem?.start_date) {
        const convertedTime = postItem?.start_date && moment(postItem?.start_date).tz(selectedTimeZone?.tzCode);
        setDateTime(convertedTime?.format('YYYY-MM-DD HH:mm:ss'));
      } else if (postItem?.schedule_time) {
        const convertedTime = postItem?.schedule_time && moment(postItem?.schedule_time).tz(selectedTimeZone?.tzCode);
        setDateTime(convertedTime?.format('YYYY-MM-DD HH:mm:ss'));
      }
      if (postItem?.social_label === 'linkedin') {
        if (postItem && postItem?.content?.data?.length > 0) {
          const arrList = isArrayValid(postItem?.content?.data)?.map(item => ({
            data_url: item?.file_url,
            file_type: postItem?.c_type?.toLowerCase(),
            ...item
          }));
          setAttachments(arrList);
        }
      } else {
        if (postItem && postItem?.attachments?.length > 0) {
          const arrList = isArrayValid(postItem?.attachments)?.map(item => ({
            data_url: item?.src,
            file_type: item?.media_type?.toLowerCase(),
            ...item
          }));
          setAttachments(arrList);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postItem]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      if (postItem?.pname == "fb-story" || postItem?.pname == 'fb-post' || postItem?.pname == 'fb-reel') {
        const payload = {
          project_id: atob(id),
          access_token: fbInsightsToken,
          page_id: fbPageId,
          id: postValue?.id,
          pname: postValue?.pname
        }
        if (postValue?.message?.length > 0) {
          payload.message = postValue?.message;
        }
        if (timezones && timezones?.length > 0 && selectedTimeZone && dateTime) {
          payload.timezone = selectedTimeZone?.tzCode;
          payload.date_time = dateTime?.toString();
        }
        if (attachments && attachments?.length > 0) {
          let filePayload = [];
          for (let i = 0; i < attachments?.length; i++) {
            let fileObject = {
              name: attachments[i]?.name,
              media_type: attachments[i]?.media_type,
              size: attachments[i]?.size,
              file_type: attachments[i]?.file_type,
              data_url: attachments[i]?.name ? attachments[i]?.data_url : attachments[i]?.src,
            };
            filePayload.push(fileObject);
          }
          payload.files = filePayload;
        }
        if (postValue?.message || (attachments && attachments?.length > 0)) {
          var { data, status } = await FbUpdateScheduledPost(payload);
          if (status === 200) {
            toast.success(data?.message);
            setUpdateSchedulingShow(false);
            await FbGetPostData();
          }
        } else {
          toast.error("Please insert Media or Message");
        }
      } else if (postItem?.pname == 'insta-feed' || postItem?.pname == "insta-story" || postItem?.pname == 'insta-reel') {
        const payload = {
          project_id: atob(id),
          account_id: selectInstaAccountList?.id,
          id: postValue?.id,
          pname: postValue?.pname
        }
        if (postValue?.message?.length > 0) {
          payload.message = postValue?.message;
        }
        if (timezones && timezones?.length > 0 && selectedTimeZone && dateTime) {
          payload.timezone = selectedTimeZone?.tzCode;
          payload.date_time = dateTime?.toString();
        }
        if (attachments && attachments?.length > 0) {
          let filePayload = [];
          for (let i = 0; i < attachments?.length; i++) {
            let fileObject = {
              name: attachments[i]?.name,
              media_type: attachments[i]?.media_type,
              size: attachments[i]?.size,
              file_type: attachments[i]?.file_type,
              data_url: attachments[i]?.name ? attachments[i]?.data_url : attachments[i]?.src,
            };
            filePayload.push(fileObject);
          }
          payload.files = filePayload;
        }
        if (attachments && attachments?.length > 0) {
          var { data, status } = await InstaUpdateScheduledPost(payload);
          if (status === 200) {
            toast.success(data?.message);
            setUpdateSchedulingShow(false);
            await InstaGetPostData();
          }
        } else {
          toast.error("Please insert Media");
        }
      } else if (postItem?.social_label === 'linkedin') {
        const formData = new FormData();
        formData.append('project_id', atob(id));
        formData.append('org_id', selectLinkedinAccountList ? selectLinkedinAccountList?.id : '');
        const videoPayload = {
          type: postValue?.c_type?.toLowerCase(),
          text: postValue?.text,
        }
        // if (selectedMedia?.label === 'Poll') {
        //   const optionValues = pollOption?.map(ele => ele?.option);
        //   videoPayload.question = pollQuestion;
        //   videoPayload.duration = pollDuration?.value;
        //   videoPayload.options = optionValues;
        // }
        // if (selectedMedia?.label === 'Article') {
        //   videoPayload.title = articleTitle;
        //   videoPayload.source = articleLink;
        // }
        if (timezones && timezones?.length > 0 && selectedTimeZone && dateTime) {
          formData.append('schedule_timezone', selectedTimeZone?.tzCode);
          formData.append('schedule_time', dateTime?.toString());
        }
        if (videoFile && postValue?.c_type !== 'Text') {
          videoFile?.forEach((item, index) => {
            formData.append(`file${index}`, item);
          });
          formData.append('is_file_updated', true);
        } else if (attachments && attachments?.length > 0) {
          formData.append('is_file_updated', false);
        }
        formData.append('content', JSON.stringify(videoPayload));
        if (attachments && attachments?.length > 0) {
          var { data, status } = await LinkedinUpdateScheduledPost(formData);
          if (status === 201) {
            setUpdateSchedulingShow(false);
            toast.success(data?.message);
            await LinkedInGetPostData();
          }
        }
      }
      setIsProcessing(false);
    } catch (error) {
      
      setIsProcessing(false);
      errorToast(error);
    }
  };

  const handleChangeFields = (e) => {
    setPostValue({ ...postValue, [e.target.name]: e.target.value });
  };

  const onChangeHandler = (e) => {
    const files = Array.from(e.target.files);
    if (postItem?.social_label === 'linkedin') {
      setVideoFile(files);
    }
    const fileData = [];
    const MAX_FILES = 10;
    for (let i = 0; i < files?.length && i < MAX_FILES; i++) {
      const file = files[i];
      const fileArray = file?.type.split('/');
      if (fileArray?.length > 0) {
        const fileType = fileArray[0];
        const reader = new FileReader();
        reader.onloadend = () => {
          const dataURL = reader.result;
          const fileInfo = {
            name: file?.name,
            media_type: file?.type,
            file_type: fileType,
            size: file?.size,
            data_url: dataURL,
          };
          fileData.push(fileInfo);
          if (fileData?.length === Math.min(MAX_FILES, files?.length)) {
            const videoFiles = fileData?.filter(item => item?.file_type !== 'application');
            if (videoFiles?.length === Math.min(MAX_FILES, files?.length)) {
              setAttachments(videoFiles);
            } else {
              setAttachments([]);
              fileInputRef.current.value = '';
            }
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  return (
    <div className="modal-body scheduling-post-block">
      <form onSubmit={handleSubmit}>
        <div className='row mb-3'>
          <div className='col-md-6'>
            <div className='form-group mb-3'>
              <label className="form-label">Add Media</label>
              {postItem?.pname == "fb-story" || postItem?.pname == 'fb-post' || postItem?.pname == 'fb-reel' ? (
                <input
                  type="file"
                  id="image"
                  accept={postValue?.pname === "fb-reel" ? "video/*" : "image/*, video/*"}
                  onChange={onChangeHandler}
                  className="form-control"
                />
              ) :
                (
                  <input
                    type="file"
                    id="image"
                    className="form-control"
                    ref={fileInputRef}
                    onChange={onChangeHandler}
                    accept={
                      postValue?.pname === "insta-reel" ? "video/*" :
                        postValue?.pname === "insta-story" ? "image/*, video/*" :
                          "image/*, video/*"
                    }
                    multiple={postValue?.pname !== "insta-reel" && postValue?.pname !== "insta-story"}
                  />
                )
              }
            </div>
            <div className='form-group mb-3'>
              <label className="form-label">select timezones</label>
              <SearchSelect
                options={timezones || []}
                getOptionLabel={(opt) => opt?.label}
                getOptionValue={(opt) => opt?.label}
                onChange={(item) => {
                  setSelectedTimeZone(item);
                }}
                placeholder="Select timezones"
                value={selectedTimeZone ?? ''}
                formatOptionLabel={timezones => (
                  <div className="project-item">
                    <span>{timezones?.label}</span>
                  </div>
                )}
                maxMenuHeight={150}
              />
            </div>
            <div className='form-group mb-3'>
              <label className="form-label">Select schedule Date</label>
              <div className='daterangepicker-block coupon-datepicker'>
                <DatePicker
                  highlightToday={false}
                  minDate={new Date()}
                  value={dateTime}
                  placeholder='Select date & Time'
                  onChange={(value) => setDateTime(value)}
                  showTimePicker
                  plugins={[
                    <TimePicker
                      position="bottom"
                      hStep={1}
                      mStep={1}
                      sStep={1}
                    />,
                  ]}
                  format="YYYY-MM-DD HH:mm:ss"
                />
              </div>
            </div>
            <div className='form-group'>
              <label className="form-label">Message</label>
              <textarea
                className="form-control"
                type="text"
                placeholder="Enter Message"
                name="message"
                value={postValue?.message ?? postValue?.text}
                onChange={handleChangeFields}
                rows="5"
                disabled={postItem?.pname == "fb-story" || postItem?.pname == "insta-story"}
              >
              </textarea>
              {/* {postItem?.pname == "fb-story" || postItem?.pname == 'fb-post' || postItem?.pname == 'fb-reel' && <>
                  {postValue?.errors && (
                    <small className="text-danger">{postValue?.errors?.message}</small>
                  )}
                </>} */}

            </div>
          </div>
          <div className='col-md-6'>
            <div className='post-full-img'>
              <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
                {isArrayValid(attachments)?.map((item, i) => {
                  return (
                    <>
                      {item?.file_type == "video" ? <SplideSlide>
                        <video
                          width={"100%"}
                          height={"100%"}
                          loop
                          src={item?.data_url}
                          autoPlay={true}
                          muted="muted">
                        </video>
                      </SplideSlide> : item?.file_type == "image" ? <SplideSlide> <img src={item?.data_url} alt="dwedeuyfgsd" /> </SplideSlide> : ''
                      }
                    </>
                  );
                })}
              </Splide>
            </div>
          </div>
        </div>
        <div className="form-group text-end">
          <button className='btn btn-primary btn-sm' disabled={isProcessing} type="submit" >
            Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </form>
    </div>
  )
}

export default UpdateSchedulingPost