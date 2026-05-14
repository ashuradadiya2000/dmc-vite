import React, { useRef, useState } from 'react'
import SearchSelect from '../../../../../../components/select';
import { Dropdown, Spinner } from 'react-bootstrap';
import DatePicker from 'react-multi-date-picker';
import timezones from 'timezones-list';
import AvatarImg from '../../../../../../assets/images/default-avatar.png';
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import { components } from "react-select";
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { isArrayValid } from '../../../../../../helper';
import { fbAccDetails, instaAccDetails, linAccDetails } from './data';
import Picker from "emoji-picker-react";

const CreatePostModal = ({ setShowPost }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPageAccount, setSelectedPageAccount] = useState([]);
  const [filesSet, setFilesSet] = useState([]);
  const [videoError, setVideoError] = useState('');
  const [check, setCheck] = useState(false);
  const [date, setDate] = useState(null);
  const [selectedMedia, setSelectedMedia] = useState({ value: 'Automatic posting of an image, a carousel or a video', label: "Post", icons: require('../../../../../../assets/images/post.png') });
  const fileInputRef = useRef(null);
  const [reelError, setReelError] = useState('');
  const [timeError, setTimeError] = useState('');
  const [messageText, setMessageText] = useState('');
  const [articleTitle, setArticleTitle] = useState('');
  const [articleLink, setArticleLink] = useState('');
  const [pollQuestion, setPollQuestion] = useState('');
  const [documentFile, setDocumentFile] = useState('');
  const [videoFile, setVideoFile] = useState('');
  const [selectedTimeZone, setSelectedTimeZone] = useState([]);
  const [pollOption, setPollOption] = useState([
    { option: '' },
    { option: '' }
  ]);
  const [pollDuration, setPollDuration] = useState({ value: 'ONE_DAY', label: "1 Day" });
  const [addPost, setAddPost] = useState({
    message: null,
    file: null,
    access_token: null,
    page_id: null,
    timezone: null,
    date_time: null,
    title: null,
    links: null,
    document: null,
    errors: null,
  });

  const handleDateTimeChange = (value) => {
    setDate(value);
  };

  const postAccountData = [
    { ...fbAccDetails },
    { ...instaAccDetails },
    { ...linAccDetails }
  ];

  const OptionWithIcon = ({ isSelected, data, ...props }) => (
    data?.name && <components.Option {...props}>
      <div className='post-account-option'>
        <input type="checkbox" checked={isSelected} />
        <span className={`icon ${data?.icons}`}></span>
        <span>{data?.name ?? data?.username}</span>
      </div>
    </components.Option>
  );

  const postStatusData = [
    { value: 'Automatic posting of an image, a carousel or a video', label: "Post", icons: require('../../../../../../assets/images/post.png'), disabled: false },
    { value: 'Automatic posting of a video', label: "Reel", icons: require('../../../../../../assets/images/reels.png'), disabled: true },
    { value: 'Automatic posting of one or multiple stories', label: "Story", icons: require('../../../../../../assets/images/story.png'), disabled: true },
  ]

  const postLinkedinData = [
    { value: 'Automatic posting of an video', label: "Video", icons: require('../../../../../../assets/images/reels.png'), disabled: false },
    { value: 'Automatic posting of an image', label: "Image", icons: require('../../../../../../assets/images/post-mages.png'), disabled: true },
    { value: 'Automatic posting of an article', label: "Article", icons: require('../../../../../../assets/images/article.png'), disabled: true },
    { value: 'Automatic posting of an poll', label: "Poll", icons: require('../../../../../../assets/images/poll.png'), disabled: true },
    { value: 'Automatic posting of an document', label: "Document", icons: require('../../../../../../assets/images/document.png'), disabled: true },
    { value: 'Automatic posting of an text', label: "Text", icons: require('../../../../../../assets/images/text.png'), disabled: false },
  ]

  const filteredStatusData = selectedPageAccount[0]?.label === 'linkedin' ? postLinkedinData : postStatusData;

  const onChangeHandler = (e) => {
    for (const account of selectedPageAccount) {
      if (account.label === 'facebook') {
        const files = Array.from(e.target.files);
        const fileData = [];
        const MAX_FILES = 1;
        for (let i = 0; i < files?.length && i < MAX_FILES; i++) {
          const file = files[i];
          const fileArray = file?.type.split('/');
          const MAX_FILE_SIZE = 4 * 1024 * 1024;
          if (selectedMedia?.label === "Story") {
            if (fileArray[0] === "image" && file?.size > MAX_FILE_SIZE) {
              setVideoError('Maximum 4MB files can be uploaded.');
            } else {
              setVideoError('');
            }
            if (fileArray[0] === "video") {
              const video = document.createElement('video');
              video.preload = 'metadata';
              video.onloadedmetadata = () => {
                URL.revokeObjectURL(video.src);
                const durationInSeconds = Math.floor(video.duration);
                if (!(3 <= durationInSeconds && durationInSeconds <= 90)) {
                  setVideoError(`Maximum video duration is ${durationInSeconds} seconds. It should be between 3 and 90 seconds.`);
                } else {
                  setVideoError('');
                }
              };
              video.src = URL.createObjectURL(file);
            }
          }
          if (fileArray?.length > 0) {
            const fileType = fileArray[0];

            if (fileType === 'video') {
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

                // Add video validation logic here
                const videoElement = document.createElement('video');
                videoElement.src = dataURL;

                videoElement.onloadedmetadata = () => {
                  if (selectedMedia?.label === "Reel") {
                    const frameRate = videoElement.duration ? Math.round(videoElement.seekable.end(0) / videoElement.duration) : 0;
                    const videoWidth = videoElement.videoWidth;
                    const videoHeight = videoElement.videoHeight;
                    const aspectRatio = videoWidth / videoHeight;
                    const durationInSeconds = Math.floor(videoElement.duration);
                    let errorMessage = '';

                    if (aspectRatio !== 0.5625) {
                      errorMessage = `Your video has an aspect ratio of ${aspectRatio?.toFixed(4)}. It should be 0.5625.`;
                    } else if (videoWidth < 540) {
                      errorMessage = `Your video has a width of ${videoWidth}. It should be minimum 540 pixels in width.`;
                    } else if (videoHeight < 960) {
                      errorMessage = `Your video has a height of ${videoHeight}. It should be minimum 960 pixels in height.`;
                    } else if (!(3 <= durationInSeconds && durationInSeconds <= 90)) {
                      errorMessage = `Your video has a duration of ${durationInSeconds} seconds. It should be between 3 and 90 seconds.`;
                    }

                    if (errorMessage) {
                      setVideoError(errorMessage);
                      return; // Stop further processing
                    }
                  }

                  fileData.push(fileInfo);

                  if (fileData?.length === Math.min(MAX_FILES, files?.length)) {
                    const videoFiles = fileData?.filter(item => item?.file_type === 'video');

                    if (videoFiles?.length === Math.min(MAX_FILES, files?.length)) {
                      setFilesSet(videoFiles);
                    } else {
                      setFilesSet([]);
                      fileInputRef.current.value = '';
                      setReelError("Please select only video files");
                    }
                  }
                };
              };
              reader.readAsDataURL(file);
            } else if (fileType === 'image') {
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
                setFilesSet([fileInfo]);
              };
              reader.readAsDataURL(file);
            } else {
              setReelError("Please select only video or image files");
            }
          }
        }
      }
      if (account.label === 'instagram') {
        const files = Array.from(e.target.files);
        const fileData = [];
        const MAX_FILES = 10;
        const MAX_FILE_SIZE = 8 * 1024 * 1024;
        const MAX_VIDEO_SIZE_MB = 100;
        for (let i = 0; i < files?.length && i < MAX_FILES; i++) {
          const file = files[i];
          const fileArray = file?.type.split('/');
          const fileSizeMB = file?.size / (1024 * 1024);
          if (fileArray[0] === "image" && file?.size > MAX_FILE_SIZE) {
            setReelError('Maximum 8MB files can be uploaded.');
          } else {
            setReelError('');
          }
          if (fileArray[0] === "video" && fileSizeMB > MAX_VIDEO_SIZE_MB) {
            if (selectedMedia?.label === "Story") {
              setReelError('Maximum 100MB files can be uploaded.');
            }
          } else {
            setReelError('');
          }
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
              if (selectedMedia?.label === "Reel") {
                const videoFiles = fileData?.filter(item => item?.file_type === 'video');
                if (videoFiles?.length === Math.min(MAX_FILES, files.length)) {
                  setFilesSet(videoFiles);
                  setReelError('');
                } else {
                  setFilesSet([]);
                  fileInputRef.current.value = '';
                  setReelError("Please select only video files");
                }
              } else if (fileData?.length === Math.min(MAX_FILES, files?.length)) {
                const videoFiles = fileData?.filter(item => item?.file_type !== 'application');
                if (videoFiles?.length === Math.min(MAX_FILES, files?.length)) {
                  setFilesSet(videoFiles);
                } else {
                  setFilesSet([]);
                  fileInputRef.current.value = '';
                  setReelError("Please select only video or image files");
                }
              }
            };
            reader.readAsDataURL(file);
          }
        }
        if (files?.length > MAX_FILES) {
          setReelError(`Maximum ${MAX_FILES} files can be uploaded.`);
        }
      }
      if (account.label === 'linkedin') {
        const files = Array.from(e.target.files);
        // if (selectedMedia?.label === 'Video' || selectedMedia?.label === 'Article') {
        // }
        setDocumentFile(files);
        setVideoFile(files);
        const fileData = [];
        const MAX_FILES = 20;
        const MAX_FILE_SIZE = 8 * 1024 * 1024;
        const MAX_VIDEO_SIZE_MB = 200;
        const MAX_PIXELS = 36152320;
        for (let i = 0; i < files?.length && i < MAX_FILES; i++) {
          const file = files[i];
          const fileArray = file?.type.split('/');
          const fileSizeMB = file?.size / (1024 * 1024);
          if (fileArray[0] === "image" && file?.size > MAX_FILE_SIZE) {
            setReelError('Maximum 8MB files can be uploaded.');
          } else {
            setReelError('');
          }
          if (fileArray[0] === "video" && fileSizeMB > MAX_VIDEO_SIZE_MB) {
            if (selectedMedia?.label === "Video") {
              setReelError(`Maximum ${MAX_VIDEO_SIZE_MB}MB files can be uploaded.`);
            }
          } else {
            setReelError('');
          }
          if (fileArray?.length > 0) {
            const fileType = fileArray[0];
            const reader = new FileReader();
            reader.onloadend = () => {
              const dataURL = reader.result;
              if (fileType === 'image') {
                const img = new Image();
                img.onload = () => {
                  const { width, height } = img;
                  if (width * height > MAX_PIXELS) {
                    setReelError('Image resolution exceeds the maximum allowed pixels.');
                    return;
                  }
                }
              }
              const fileInfo = {
                name: file?.name,
                media_type: file?.type,
                file_type: fileType,
                size: file?.size,
                data_url: dataURL,
              };
              fileData.push(fileInfo);
              if (fileData?.length === Math.min(MAX_FILES, files?.length)) {
                setFilesSet(fileData);
              } else {
                setFilesSet([]);
                fileInputRef.current.value = '';
                setReelError("Please select only .ppt,.pptx,.pdf,.doc,.docx");
              }
            };
            reader.readAsDataURL(file);
          }
        }
        if (files?.length > MAX_FILES) {
          setReelError(`Maximum ${MAX_FILES} files can be uploaded.`);
        }
      }
    }
  };

  const handleSelectMedia = (item) => {
    if (item) {
      setSelectedMedia(item);
      setFilesSet([]);
      setVideoError('');
      setReelError('');
      setVideoFile('')
      if (selectedMedia?.label !== 'Poll' && selectedMedia?.label !== 'Document' && selectedMedia?.label !== 'Document' && selectedMedia?.label !== 'Text') {
        fileInputRef.current.value = '';
      }
    }
    if (item?.label === 'Story') {
      setAddPost({ ...addPost, message: null });
    }
  }
  const handleSelectAccount = (item) => {
    setSelectedPageAccount(item);
    if (item?.length === 0 && selectedMedia?.label !== 'Poll' && selectedMedia?.label !== 'Document' && selectedMedia?.label !== 'Text') {
      fileInputRef.current.value = '';
    }
    for (const obj of item) {
      if (obj?.label === "instagram") {
        setCheck(false);
      }
    }
    if (item[0]?.label === "linkedin") {
      setSelectedMedia({ value: 'Automatic posting of an video', label: "Video", icons: require('../../../../../../assets/images/reels.png'), disabled: false });
    } else {
      setSelectedMedia('');
    }
  }

  const handleChangepoll = (index, key, val) => {
    const updatedOptions = [...pollOption];
    updatedOptions[index][key] = val;
    setPollOption(updatedOptions);
  };

  const appendPollOption = () => {
    if (pollOption.length < 4) {
      setPollOption([...pollOption, { option: '' }]);
    }
  };

  const handleDeleteButton = (index) => {
    if (pollOption?.length > 2 && index >= 2) {
      const values = [...pollOption];
      values.splice(index, 1);
      setPollOption(values);
    }
  };
  const pollPlaceholders = [
    "E.g., Public transportation",
    "E.g., Drive myself",
    "E.g., Carpool",
    "E.g., Other (please comment)"
  ];

  const pollDurationList = [
    { value: 'ONE_DAY', label: "1 Day" },
    { value: 'THREE_DAYS', label: "3 Day" },
    { value: 'SEVEN_DAYS', label: "1 Week" },
    { value: 'FOURTEEN_DAYS', label: "2 Weeks" }
  ]
  const [showPicker, setShowPicker] = useState(false);

  // Handle emoji click and add it to the textarea
  const onEmojiClick = (emojiObject) => {
    setMessageText((prevInput) => prevInput + emojiObject.emoji);
    setShowPicker(false);
  };
  return (
    <>
      <div className='row g-4'>
        <div className='col-md-7'>
          <div className='row g-3 mb-3'>
            <div className='col-md-6'>
              <div className='form-group scheduling-select-menu'>
                <label className="form-label">select account</label>
                <SearchSelect
                  className="select-post-account"
                  options={postAccountData || []}
                  components={{ Option: OptionWithIcon }}
                  getOptionLabel={(opt) => opt.name ?? opt.username}
                  getOptionValue={(opt) => opt.id}
                  isMulti
                  placeholder="Select page list"
                  onChange={(item) => {
                    handleSelectAccount(item);
                  }}
                  closeMenuOnSelect={false}
                  hideSelectedOptions={false}
                  value={selectedPageAccount}
                  formatOptionLabel={postAccountData => (
                    <div className="post-stats-item select-account">
                      <span className={`icon ${postAccountData?.icons}`}></span>
                      <div className='inner-content'>
                        <span>{postAccountData?.name}</span>
                        <p>{postAccountData?.value}</p>
                      </div>
                    </div>
                  )}
                  isOptionDisabled={(postAccountData) =>
                    postAccountData?.status === false
                  }
                />
                {addPost?.errors && <small className="text-danger">{addPost?.errors?.access_token}</small>}
              </div>
            </div>
            <div className='col-md-6'>
              <div className='form-group'>
                <label className="form-label">post Media</label>
                <SearchSelect
                  className="select-post-account"
                  options={filteredStatusData || []}
                  getOptionLabel={(opt) => opt?.value}
                  getOptionValue={(opt) => opt?.label}
                  onChange={(item) => {
                    handleSelectMedia(item);
                  }}
                  placeholder="Select Post Media"
                  value={selectedMedia ?? ''}
                  formatOptionLabel={filteredStatusData => (
                    <div className="post-stats-item">
                      <img src={filteredStatusData?.icons} alt="" width={16} />
                      <div className='inner-content'>
                        <span>{filteredStatusData?.label}</span>
                        <p>{filteredStatusData?.value}</p>
                      </div>
                    </div>
                  )}
                  classNamePrefix="react-select"
                  getOptionClassName={(option) => (option.isSelected ? 'active' : '')}
                  maxMenuHeight={200}
                />
              </div>
            </div>
            {selectedMedia?.label === 'Poll' &&
              <div className='col-md-12'>
                <div className='poll-block'>
                  <div className='form-group mb-2'>
                    <label className="form-label">Your question<span className="text-danger">*</span></label>
                    <textarea
                      className="form-control"
                      type="text"
                      placeholder='E.g., How do you commute to work?'
                      value={pollQuestion ?? ''}
                      onChange={(e) => setPollQuestion(e.target.value)}
                      rows="3"
                      maxLength={140}
                    >
                    </textarea>
                    <div className='text-end'>{<small className="text-count">{pollQuestion?.length ?? 0} / 140</small>}</div>
                    {addPost?.errors && <small className="text-danger">{addPost?.errors?.question}</small>}
                  </div>
                  <div className='row g-3'>
                    {isArrayValid(pollOption)?.map((item, i) => {
                      return (
                        <div className='col-md-6'>
                          <div className='form-group' key={i}>
                            <div className='poll-label'>
                              <label className="form-label">Option {i + 1}<span className="text-danger">*</span></label>
                              {pollOption?.length > 2 && i >= 2 && (
                                <span className='remove-poll' onClick={() => handleDeleteButton(i)}><i className="ri-delete-bin-5-line"></i></span>
                              )}
                            </div>
                            <input
                              className="form-control"
                              type="text"
                              value={item?.option ?? ''}
                              placeholder={pollPlaceholders[i] || "Enter option"}
                              onChange={(e) => handleChangepoll(i, 'option', e.target.value)}
                              maxLength={30}
                            />
                            <div className='text-end'>{<small className="text-count">{item?.option?.length} / 30</small>}</div>
                            {addPost?.errors?.feature_list && <small className="text-danger">{addPost?.errors?.feature_list[i]?.option}</small>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {pollOption?.length < 4 && (
                    <button type="button" className='btn btn-primary btn-sm mb-3' onClick={appendPollOption}>
                      Add option
                    </button>
                  )}
                  <div className='form-group'>
                    <label className="form-label">Poll duration</label>
                    <SearchSelect
                      className="select-post-account"
                      options={pollDurationList || []}
                      getOptionLabel={(opt) => opt?.label}
                      getOptionValue={(opt) => opt?.value}
                      onChange={(item) => {
                        setPollDuration(item);
                      }}
                      placeholder="Select Duration"
                      value={pollDuration ?? ''}
                      classNamePrefix="react-select"
                    />
                    {addPost?.errors && <small className="text-danger">{addPost?.errors?.poll_duration}</small>}
                  </div>
                </div>
              </div>
            }
            {selectedMedia?.label === 'Document' ? <>
              <div className='col-md-6'>
                <div className='form-group'>
                  <label className="form-label">Share a document<span className="text-danger">*</span></label>
                  <input
                    type="file"
                    className="form-control"
                    accept=".ppt,.pptx,.pdf,.doc,.docx"
                    ref={fileInputRef}
                    onChange={onChangeHandler}
                    disabled={selectedPageAccount?.length === 0}
                  />
                  {addPost?.errors && <small className="text-danger">{addPost?.errors?.document}</small>}
                </div>
              </div>
              <div className='col-md-6'>
                <div className='form-group'>
                  <label className="form-label">Title<span className="text-danger">*</span></label>
                  <input
                    className="form-control"
                    type="text"
                    value={articleTitle ?? ''}
                    placeholder="Enter title"
                    onChange={(e) => setArticleTitle(e.target.value)}
                  />
                  {addPost?.errors && <small className="text-danger">{addPost?.errors?.title}</small>}
                </div>
              </div>
            </>
              :
              selectedMedia?.label !== 'Poll' && selectedMedia?.label !== 'Text' &&
              <div className='col-md-6'>
                <div className='form-group'>
                  <label className="form-label">{`Add ${selectedMedia?.label === 'Article' ? 'Thumbnail' : 'Media'}`}</label>
                  {selectedPageAccount[0]?.label === 'facebook' ?
                    <input
                      type="file"
                      id="image"
                      accept={selectedMedia?.label === "Reel" ? "video/*" : "image/*, video/*"}
                      ref={fileInputRef}
                      className="form-control"
                      onChange={onChangeHandler}
                      disabled={selectedPageAccount?.length === 0}
                    /> :
                    <>
                      {selectedMedia?.label === 'Video' || selectedMedia?.label === 'Article' ? <input
                        type="file"
                        id="image"
                        accept={selectedMedia?.label === 'Video' ? "video/*" : "image/*"}
                        ref={fileInputRef}
                        className="form-control"
                        onChange={onChangeHandler}
                        disabled={selectedPageAccount?.length === 0}
                      /> :
                        <input
                          type="file"
                          id="image"
                          className="form-control"
                          ref={fileInputRef}
                          onChange={onChangeHandler}
                          accept={
                            selectedMedia?.label === "Reel" ? "video/*" :
                              selectedMedia?.label === "Story" ? "image/*, video/*" :
                                "image/*, video/*"
                          }
                          multiple={selectedMedia?.label !== "Reel" && selectedMedia?.label !== "Story"}
                          disabled={selectedPageAccount?.length === 0}
                        />}
                    </>
                  }
                  {videoError && <small className="text-danger video-error">{videoError}</small>}
                  {addPost?.errors && <small className="text-danger video-error">{addPost?.errors?.files}</small>}
                </div>
              </div>
            }
            {selectedMedia?.label === 'Article' && <>
              <div className='form-group'>
                <label className="form-label">Title<span className="text-danger">*</span></label>
                <input
                  className="form-control"
                  type="text"
                  value={articleTitle ?? ''}
                  placeholder="Enter title"
                  onChange={(e) => setArticleTitle(e.target.value)}
                />
                {addPost?.errors && <small className="text-danger">{addPost?.errors?.title}</small>}
              </div>
              <div className='form-group'>
                <label className="form-label">Source link<span className="text-danger">*</span></label>
                <input
                  className="form-control"
                  type="url"
                  value={articleLink ?? ''}
                  placeholder="https://www.demo.com"
                  required
                  onChange={(e) => setArticleLink(e.target.value)}
                />
                {addPost?.errors && <small className="text-danger">{addPost?.errors?.links}</small>}
              </div>
            </>
            }
            <div className='col-md-12'>
              <div className='form-group'>
                <label className="form-label">Messages</label>
                <div className={`emoji-picker ${selectedMedia?.label === "Story" ? "disabled" : ""}`}>
                <div className="picker-container">
                    <textarea
                      className="form-control"
                      value={messageText}
                      rows="8"
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Add description here..."
                    />
                    <Dropdown className="emoji-icon text-end" autoClose="outside">
                      <Dropdown.Toggle id="emoji-dropdown" className='emoji-dropdown btn-sm'>
                        <img
                          src="https://icons.getbootstrap.com/assets/icons/emoji-smile.svg"
                          alt="Emoji Picker"
                          onClick={() => setShowPicker((val) => !val)}
                        />
                      </Dropdown.Toggle>
                      <Dropdown.Menu className='emoji-dropdown-menu'>
                        <Picker
                          pickerStyle={{ width: "100%" }}
                          onEmojiClick={onEmojiClick}
                        />
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </div>
                {selectedPageAccount[0]?.label === 'linkedin' && addPost?.errors && <small className="text-danger video-error">{addPost?.errors?.message}</small>}
              </div>
            </div>
            <div className='col-md-12'>
              <div className="form-switch custom-switch d-flex align-items-center">
                <label className="form-label mb-0 me-2">schedule Post</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="Status"
                  checked={check ? true : false}
                  onChange={(e) => setCheck(e.target.checked)}
                  disabled={selectedPageAccount?.length === 0}
                />
              </div>
            </div>
            {/* {selectedPageAccount[0]?.label !== 'linkedin' &&
            } */}
            {check ? <>
              <div className='form-group col-md-6'>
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
                {addPost?.errors && <small className="text-danger">{addPost?.errors?.timezone}</small>}
              </div>
              <div className='form-group mb-3 col-md-6'>
                <label className="form-label">Select schedule Date</label>
                <div className='daterangepicker-block coupon-datepicker'>
                  <DatePicker
                    minDate={new Date()}
                    value={date}
                    placeholder='Select date & Time'
                    onChange={handleDateTimeChange}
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
                {addPost?.errors && <small className="text-danger">{addPost?.errors?.date_time}</small>}
                {timeError ? <small className="text-danger error-text">{timeError}</small> : ''}
              </div>
            </>
              : ''}
          </div>
          <div className="action-btn text-end">
            <button className="btn btn-secondary btn-sm min-w-100 me-2" type="button" disabled={isProcessing} onClick={() => setShowPost(false)}>Cancel</button>
            <button className='btn btn-primary btn-sm min-w-100' type="submit" disabled={isProcessing}>
              Create {isProcessing && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
        <div className='col-md-5'>
          <div className='create-post-img'>
            <div className='card-body post-block'>
              <div className='post-content-block'>
                {selectedPageAccount &&
                  <div className='post-img-block'>
                    <div className='post-img'>
                      {selectedPageAccount[0]?.label === 'facebook' ? (
                        <img
                          src={
                            selectedPageAccount[0]?.profile_img instanceof File
                              ? URL.createObjectURL(selectedPageAccount[0]?.profile_img)
                              : selectedPageAccount[0]?.profile_img || AvatarImg
                          }
                          alt="post"
                        />
                      ) : (
                        selectedPageAccount[0]?.label === 'linkedin' ?
                          <img
                            src={
                              selectedPageAccount[0]?.logo instanceof File
                                ? URL.createObjectURL(selectedPageAccount[0]?.logo)
                                : selectedPageAccount[0]?.logo || AvatarImg
                            }
                            alt="post"
                          /> : <img
                            src={
                              selectedPageAccount[0]?.profile_picture_url instanceof File
                                ? URL.createObjectURL(selectedPageAccount[0]?.profile_picture_url)
                                : selectedPageAccount[0]?.profile_picture_url || AvatarImg
                            }
                            alt="post"
                          />
                      )}
                    </div>
                    <div className='post-img-content'>
                      <h5> {selectedPageAccount[0]?.label === 'facebook' ? selectedPageAccount[0]?.name : selectedPageAccount[0]?.label === 'instagram' ? selectedPageAccount[0]?.name ?? selectedPageAccount[0]?.username : selectedPageAccount[0]?.label === 'linkedin' ? selectedPageAccount[0]?.name : ''} </h5>
                    </div>
                  </div>
                }
                {selectedPageAccount[0]?.label === 'facebook' && messageText && <div className='post-dec'> {messageText ?? ''} </div>}
              </div>
              {selectedPageAccount[0]?.label === 'facebook' ?
                <>
                  <div className="post-img-slider">
                    <div className='post-full-img'>
                      {isArrayValid(filesSet)?.map((item, i) => {
                        return (
                          <>
                            {item?.file_type === "video" ?
                              <video
                                width={"100%"}
                                height={"100%"}
                                loop
                                src={item?.data_url}
                                autoPlay={true}
                                muted="muted">
                              </video>
                              : item?.file_type === "image" ? <img src={item?.data_url} alt={item?.name} /> : ''
                            }
                          </>
                        );
                      })}
                    </div>
                  </div>
                </>
                :
                <>
                  <div className="post-img-slider">
                    {selectedMedia?.label === "Reel" || selectedMedia?.label === "Story" ?
                      <div className='post-full-img'>
                        {isArrayValid(filesSet)?.map((item, i) => {
                          return (
                            <>
                              {item?.file_type === "video" ?
                                <video
                                  width={"100%"}
                                  height={"100%"}
                                  loop
                                  src={item?.data_url}
                                  autoPlay={true}
                                  muted="muted">
                                </video>
                                : item?.file_type === "image" ? <img src={item?.data_url} alt={item?.name} /> : ''
                              }
                            </>
                          );
                        })}
                      </div>
                      :
                      <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
                        {isArrayValid(filesSet)?.map((item, i) => {
                          return (
                            <>
                              {item?.file_type === "video" ? <SplideSlide>
                                <video
                                  width={"100%"}
                                  height={"100%"}
                                  loop
                                  src={item?.data_url}
                                  autoPlay={true}
                                  muted="muted">
                                </video>
                              </SplideSlide> : item?.file_type === "image" ? <SplideSlide> <img src={item?.data_url} alt={item?.name} /> </SplideSlide> : ''
                              }
                            </>
                          );
                        })}
                      </Splide>
                    }
                  </div>
                  <div className='post-content-block'>
                    {messageText && <div className='post-dec mt-0'> {messageText ?? ''} </div>}
                  </div>
                </>
              }
            </div>
            {reelError && <small className="text-danger">{reelError}</small>}
            <small><i>Please note that these previews are an approximation on how your post would look like when published.</i></small>
          </div>
        </div>
      </div>
    </>
  )
}

export default CreatePostModal