import { useEffect, useRef, useState } from 'react'
import SearchSelect from '../../../../../components/select';
import { toast } from 'react-toastify';
import { FacebookUpdatePost, InstaUpdatePost, LinUpdatePost, SchedulingPost, } from '../../../../../services/facebook-meta';
import { useParams } from 'react-router-dom';
import { Dropdown, Modal, Spinner } from 'react-bootstrap';
import DatePicker from 'react-multi-date-picker';
import timezones from 'timezones-list';
import AvatarImg from '../../../../../assets/images/default-avatar.png';
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import { components } from "react-select";
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { errorToast, isArrayValid, isValidHttpUrl } from '../../../../../helper';
import { LimitCard, SuccessChecked } from '../../../../../components/icons/icons';
import ConnectAdminModal from '../../../../SubscriptionPlanList/ConnectAdmin-modal';
import { useSelector } from 'react-redux';
import Picker from "emoji-picker-react";
import moment from 'moment';
import { getVideoFPS } from '../data';

const CreatePostModal = ({ setShowPost, FbStoreScheduleTime, setSelectedTimeZone, selectedTimeZone, selectAccountList, setGetPost, selectInstaAccountList, setIsUpdated, selectLinkedinAccountList, GetFbConnect, GetInstaConnect, GetLinkedinConnect, loadingToken, linkedinLoadingToken, instaLoadingToken, fbExitLimit, instaExitLimit, linkedinExitLimit, setFbExitLimit, setInstaExitLimit, setLinkedinExitLimit, handleShowModal, setIsUpdatedLinkedin, updatePost, setLinkedinReConnect, setFbReConnect, setInstaReConnect, updateStatus, setUpdateStatus }) => {
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const { id } = useParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPageAccount, setSelectedPageAccount] = useState([]);
  const [filesSet, setFilesSet] = useState([]);
  const [check, setCheck] = useState(false);
  const [date, setDate] = useState(null);
  const [selectedMedia, setSelectedMedia] = useState({ value: 'Automatic posting of an image, a carousel or a video', label: "Post", icons: require('../../../../../assets/images/post.png') });
  const [reelError, setReelError] = useState('');
  const [videoError, setVideoError] = useState('');
  const [timeError, setTimeError] = useState('');
  const [messageText, setMessageText] = useState('');
  const [articleTitle, setArticleTitle] = useState('');
  const [articleLink, setArticleLink] = useState('');
  const [pollQuestion, setPollQuestion] = useState('');
  const [documentFile, setDocumentFile] = useState([]);
  const [platForms, setPlatForms] = useState([]);
  const [videoFile, setVideoFile] = useState([]);
  const [updateFile, setUpdateFile] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const handleFbConnectClose = () => setFbExitLimit(false);
  const handleInstaConnectClose = () => setInstaExitLimit(false);
  const handleLinkedConnectClose = () => setLinkedinExitLimit(false);
  const [showVideo, setShowVideo] = useState(false);
  const [frames, setFrames] = useState([]);
  const [selectedFrame, setSelectedFrame] = useState(null);
  const [selectFrame, setSelectFrame] = useState(null);
  const handleVideoClose = () => {
    setShowVideo(false);
  }
  const [frameLoading, setFrameLoading] = useState(false)
  const { userPermissions } = useSelector((state) => state?.user);
  const [pollOption, setPollOption] = useState([
    { option: '' },
    { option: '' }
  ]);
  const [updatePollOption, setUpdatePollOption] = useState([]);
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
  const postAccountData = [
    { ...selectAccountList },
    { ...selectInstaAccountList },
    { ...selectLinkedinAccountList }
  ];

  const postStatusData = [
    { value: 'Automatic posting of an image, a carousel or a video', label: "Post", icons: require('../../../../../assets/images/post.png'), disabled: false },
    { value: 'Automatic posting of a video', label: "Reel", icons: require('../../../../../assets/images/reels.png'), disabled: true },
    { value: 'Automatic posting of one or multiple stories', label: "Story", icons: require('../../../../../assets/images/story.png'), disabled: true },
  ]

  const postLinkedinData = [
    { value: 'Automatic posting of an video', label: "Video", icons: require('../../../../../assets/images/reels.png'), disabled: false },
    { value: 'Automatic posting of an image', label: "Image", icons: require('../../../../../assets/images/post-mages.png'), disabled: true },
    { value: 'Automatic posting of an article', label: "Article", icons: require('../../../../../assets/images/article.png'), disabled: true },
    { value: 'Automatic posting of an poll', label: "Poll", icons: require('../../../../../assets/images/poll.png'), disabled: true },
    { value: 'Automatic posting of an document', label: "Document", icons: require('../../../../../assets/images/document.png'), disabled: true },
    { value: 'Automatic posting of an text', label: "Text", icons: require('../../../../../assets/images/text.png'), disabled: false },
  ]

  const mediaTypeData = {
    'fb-post': 'Post',
    'insta-feed': 'Post',
    'fb-reel': 'Reel',
    'insta-reel': 'Reel',
    'fb-story': 'Story',
    'insta-story': 'Story',
  };
  const filteredStatusData = selectedPageAccount[0]?.label === 'linkedin' ? postLinkedinData : postStatusData;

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
  useEffect(() => {
    if (updatePost) {
      const isValidDate = moment(updatePost.start).isValid();
      if (isValidDate) {
        const formattedDate = moment(updatePost.start).format("YYYY-MM-DD HH:mm:ss");
        setDate(formattedDate);
      }
      setCheck(true);
      if (updateStatus) {
        // Select account based on social label
        const selectAccount = postAccountData?.find((account) => account?.label === updatePost?.social_label);
        setSelectedPageAccount(selectAccount ? [selectAccount] : []);

        // Set selected media based on media type or LinkedIn data
        if (updatePost?.media_type === "REELS") {
          const instaReel = postStatusData?.find((account) => account?.label === 'Reel');
          setSelectedMedia(instaReel);
        } else if (mediaTypeData[updatePost?.pname]) {
          const statusObj = postStatusData?.find((account) => account?.label === mediaTypeData[updatePost.pname]);
          setSelectedMedia(statusObj);
        } else {
          const statusObj = postLinkedinData?.find((el) => el?.label?.toLowerCase() === updatePost?.c_type);
          setSelectedMedia(statusObj);
        }
        if (updatePost?.attachments?.length > 0) {
          setUpdateFile(true);
          setFilesSet(updatePost?.attachments);
          setVideoFile(updatePost?.attachments);
        }

        // Set message text from message or text fields
        if (updatePost?.message || updatePost?.text) {
          setMessageText(updatePost?.message ?? updatePost?.text);
        }

        // LinkedIn-specific logic
        if (updatePost?.social_label === "linkedin") {
          const updataData = updatePost?.content?.data ?? {};

          // Set poll question
          setPollQuestion(updataData?.question || '');

          // Set poll duration
          const pollDurationObj = pollDurationList?.find((el) => el?.value === updataData?.duration);
          if (pollDurationObj) setPollDuration(pollDurationObj);

          // Set poll options
          const pollOptionData = isArrayValid(updataData?.options)?.map((item) => ({
            option: item?.text || '',
          }));
          if (pollOptionData?.length) setPollOption(pollOptionData);
          setUpdatePollOption(updataData?.options);

          // Set article title and link
          setArticleTitle(updatePost?.title || '');
          setArticleLink(updataData?.source || '');
          if (updatePost?.c_type === "article" && updatePost?.c_type !== "poll") {
            if (updataData?.thumbnail) {
              setUpdateFile(true);
              setFilesSet([{ file_url: updataData?.thumbnail }]);
              setVideoFile([{ file_url: updataData?.thumbnail }]);
            }
          } else if (updatePost?.c_type !== "poll" && updataData?.length > 0) {
            setFilesSet(updataData);
            setVideoFile(updataData);
            setUpdateFile(true);
          }
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updatePost]);

  useEffect(() => {
    const labelMap = {
      facebook: 'meta-fb',
      instagram: 'meta-insta',
      linkedin: 'linkedin'
    };
    const categorizedData = selectedPageAccount && selectedPageAccount?.length > 0
      ? selectedPageAccount?.map(item => labelMap[item?.label] || null)?.filter(Boolean)
      : [];
    setPlatForms(categorizedData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPageAccount]);

  const handleSubmit = async () => {
    try {
      setIsProcessing(true);
      let error = {};
      if (platForms?.length > 0) {
        if (selectedMedia?.label === '' || selectedMedia?.label === null || selectedMedia?.label === undefined) {
          error.label = 'Please fill this required field!';
        }

        if (platForms.includes('meta-fb')) {
          if (selectAccountList?.access_token === '' || selectAccountList?.access_token === null || selectAccountList?.access_token === undefined) {
            error.access_token = 'Please fill this required field!';
          }
          if (selectedMedia?.label === "Reel" || selectedMedia?.label === 'Story') {
            if (videoFile?.length === 0) {
              error.files = 'Please fill this required field!';
            }
          }
          if (selectedMedia?.label === 'post' && !messageText || videoFile?.length === 0) {
            error.message = 'Please add either caption or media file';
          }
          if (check) {
            if (selectedTimeZone?.tzCode === '' || selectedTimeZone?.tzCode === null || selectedTimeZone?.tzCode === undefined) {
              error.timezone = 'Please fill this required field!';
            }
            if (date === '' || date === null || date === undefined) {
              error.date_time = 'Please fill this required field!';
            }
          }
          setAddPost({ ...addPost, errors: error });
        }

        if (platForms.includes('meta-insta')) {
          if (selectInstaAccountList?.id === '' || selectInstaAccountList?.id === null || selectInstaAccountList?.id === undefined) {
            error.id = 'Please fill this required field!';
          }
          if (videoFile?.length === 0) {
            error.files = 'Please fill this required field!';
          }
          if (check) {
            if (selectedTimeZone?.tzCode === '' || selectedTimeZone?.tzCode === null || selectedTimeZone?.tzCode === undefined) {
              error.timezone = 'Please fill this required field!';
            }
            if (date === '' || date === null || date === undefined) {
              error.date_time = 'Please fill this required field!';
            }
          }
          setAddPost({ ...addPost, errors: error });
        }

        if (platForms.includes('linkedin')) {
          if (selectedMedia?.label === 'Video' || selectedMedia?.label === 'Image') {
            if (videoFile && videoFile?.length === 0) {
              error.files = 'Please fill this required field!';
            }
          }
          if (selectedMedia?.label === 'Poll') {
            if (pollQuestion === '' || pollQuestion === null || pollQuestion === undefined) {
              error.question = 'Please fill this required field!';
            }
            if (pollDuration?.value === '' || pollDuration?.value === null || pollDuration?.value === undefined) {
              error.poll_duration = 'Please fill this required field!';
            }
            if (Array.isArray(pollOption)) {
              pollOption && pollOption?.slice(0, 2)?.forEach((ele, index) => {
                if (!error.feature_list) {
                  error.feature_list = [];
                }
                if (ele?.option === '' || ele?.option === null || ele?.option === undefined) {
                  error.feature_list[index] = { option: 'Please fill this required field!' };
                }
              });
            }
          }
          if (selectedMedia?.label === 'Document') {
            if (videoFile && videoFile?.length === 0) {
              error.document = 'Please fill this required field!';
            }
          }
          if (selectedMedia?.label === 'Document' || selectedMedia?.label === 'Article') {
            if (articleTitle === '' || articleTitle === null || articleTitle === undefined) {
              error.title = 'Please fill this required field!';
            }
          }
          if (selectedMedia?.label === 'Article') {
            if (!isValidHttpUrl(articleLink)) {
              if (articleLink === '' || articleLink === null || articleLink === undefined) {
                error.links = 'Please fill this required field!';
              } else {
                error.links = 'Invalid URL format!';
              }
            }
          }
          setAddPost({ ...addPost, errors: error });
        }

        if (selectedMedia?.label === 'Poll' ? Object.keys(error.feature_list).length === 0 : Object.keys(error).length === 0) {
          const formData = new FormData();
          formData.append('user_id', userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id);
          formData.append('project_id', atob(id));
          formData.append('platforms', JSON.stringify(platForms));
          if (check && timezones && timezones?.length > 0 && selectedTimeZone && date) {
            formData.append('timezone', selectedTimeZone?.tzCode);
            formData.append('date_time', date?.toString());
          }

          if (platForms.includes('meta-fb')) {
            const payload = {
              access_token: selectAccountList?.access_token,
              page_id: selectAccountList?.id,
              type: selectedMedia?.label?.toLowerCase(),
            }
            if (messageText) {
              payload.message = messageText;
            }
            formData.append('meta_fb_content', JSON.stringify(payload));
          }

          if (platForms.includes('meta-insta')) {
            const instPayload = {
              project_id: atob(id),
              account_id: selectInstaAccountList ? selectInstaAccountList?.id : '',
              type: (selectedMedia?.label === "Post" || selectedMedia?.label === "Reel") ? "feed" : selectedMedia?.label?.toLowerCase(),
            }
            if (selectedMedia?.label !== 'Story') {
              instPayload.share_to_feed = filesSet && filesSet?.length === 1 ? true : false;
              instPayload.collaborators = [];
              instPayload.user_tags = [];
              if (messageText) {
                instPayload.caption = messageText;
              }
            }
            if (selectedMedia?.label === "Reel" && selectedFrame) {
              instPayload.thumb_offset = parseInt(selectedFrame?.timeMs);
            }
            formData.append('meta_insta_content', JSON.stringify(instPayload));
          }

          if (platForms.includes('linkedin')) {
            const linkedinPayload = {
              org_id: selectLinkedinAccountList?.id,
              type: selectedMedia?.label?.toLowerCase(),
              data: {
                text: messageText || ''
              }
            }
            if (selectedMedia?.label === 'Poll') {
              const optionValues = pollOption?.map(ele => ele?.option);
              linkedinPayload.data.question = pollQuestion;
              linkedinPayload.data.duration = pollDuration?.value;
              linkedinPayload.data.options = optionValues;
            }
            if (selectedMedia?.label === 'Article') {
              linkedinPayload.data.title = articleTitle;
              linkedinPayload.data.source = articleLink;
            }
            formData.append('lin_content', JSON.stringify(linkedinPayload));
          }

          if (videoFile?.length > 0 && selectedMedia?.label !== 'Text' && updateFile === false) {
            videoFile?.forEach((item, index) => {
              formData.append(`file${index}`, item);
            });
          }
          if (updateStatus) {
            formData.append('previous_data', JSON.stringify(updatePost));
          }

          if (messageText || (videoFile && videoFile?.length > 0)) {
            if (updateStatus) {
              if (platForms.includes('meta-fb')) {
                var { status } = await FacebookUpdatePost(formData);
                if (status === 200 || status === 201) {
                  setGetPost(true);
                }
              } else if (platForms.includes('meta-insta')) {
                var { status } = await InstaUpdatePost(formData);
                if (status === 200 || status === 201) {
                  setIsUpdated(true);
                  setFrames([]);
                  setSelectedFrame(null);
                  setSelectFrame(null);
                }
              } else if (platForms.includes('linkedin')) {
                var { status } = await LinUpdatePost(formData);
                if (status === 200 || status === 201) {
                  setIsUpdatedLinkedin(true);
                }
              }
              if (check && timezones && timezones?.length > 0 && selectedTimeZone && date) {
                await FbStoreScheduleTime(selectedTimeZone);
              }
              toast.success('Media Posted Successfully.');
              setUpdateStatus(false);
              setShowPost(false);
            } else {
              var { status } = await SchedulingPost(formData);
              if (status === 200 || status === 201) {
                toast.success('Media Posted Successfully.');
                if (platForms.includes('meta-fb')) {
                  setGetPost(true);
                }
                if (platForms.includes('meta-insta')) {
                  setIsUpdated(true);
                  setFrames([]);
                  setSelectedFrame(null);
                  setSelectFrame(null);
                }
                if (platForms.includes('linkedin')) {
                  setIsUpdatedLinkedin(true);
                }
                if (check && timezones && timezones?.length > 0 && selectedTimeZone && date) {
                  await FbStoreScheduleTime(selectedTimeZone);
                }
                setUpdateStatus(false);
                setShowPost(false);
              } else {
                toast.error("Please insert media or Message");
              }
            }
          }
        }
      }
      setIsProcessing(false);
    } catch (error) {
      if (error?.response?.status == 409) {
        setTimeError('Ensure your scheduled time is at least 12 minutes from now.');
      } else {
        toast.error(error?.response?.data?.message);
      }
      setIsProcessing(false);
    }
  };

  const handleDateTimeChange = (value) => {
    setDate(value);
  };

  const OptionWithIcon = ({ isSelected, data, ...props }) => (
    data?.status === false ?
      <components.Option {...props}>
        <div className='post-account-option'>
          <span className={`icon ${data?.icons}`}></span>
          {data?.label === "facebook" && data?.status === false &&
            <button className="btn btn-secondary btn-sm" disabled={loadingToken || !userPermissions?.includes('facebook')} type="button" onClick={GetFbConnect}>
              Connect {loadingToken && <Spinner className="ms-2" size="sm" />}
            </button>}
          {data?.label === "instagram" && data?.status === false &&
            <button className="btn btn-secondary btn-sm" disabled={instaLoadingToken || !userPermissions?.includes('instagram')} type="button" onClick={GetInstaConnect}>
              Connect {instaLoadingToken && <Spinner className="ms-2" size="sm" />}
            </button>}
          {data?.label === "linkedin" && data?.status === false &&
            <button className="btn btn-secondary btn-sm" disabled={linkedinLoadingToken || !userPermissions?.includes('linkedin')} type="button" onClick={GetLinkedinConnect}>
              Connect {linkedinLoadingToken && <Spinner className="ms-2" size="sm" />}
            </button>}
        </div>
      </components.Option> : data?.reconnect === true ?
        <components.Option {...props}>
          <div className='post-account-option'>
            <span className={`icon ${data?.icons}`}></span>
            {data?.label === "facebook" && data?.reconnect === true &&
              <button className="btn btn-secondary btn-sm" disabled={!userPermissions?.includes('facebook')} onClick={() => setFbReConnect(true)}>
                Reconnect
              </button>}
            {data?.label === "instagram" && data?.reconnect === true &&
              <button className="btn btn-secondary btn-sm" disabled={!userPermissions?.includes('instagram')} onClick={() => setInstaReConnect(true)}>
                Reconnect
              </button>}
            {data?.label === "linkedin" && data?.reconnect === true &&
              <button className="btn btn-secondary btn-sm" disabled={!userPermissions?.includes('linkedin')} onClick={() => setLinkedinReConnect(true)}>
                Reconnect
              </button>}
          </div>
        </components.Option> : data?.status === true ?
          <components.Option {...props}>
            <div className='post-account-option'>
              <span className={`icon ${data?.icons}`}></span>
              {data?.label === "instagram" && data?.status === true &&
                <button className="btn btn-secondary btn-sm" type="button" onClick={() => handleShowModal(data)}>
                  Select Account
                </button>}
              {data?.label === "linkedin" && data?.status === true &&
                <button className="btn btn-secondary btn-sm" onClick={() => handleShowModal(data)} type="button">
                  Select Account
                </button>}
            </div>
          </components.Option> :
          data?.name && <components.Option {...props}>
            <div className='post-account-option'>
              <input type="checkbox" checked={isSelected} />
              <span className={`icon ${data?.icons}`}></span>
              <span>{data?.name ?? data?.username}</span>
            </div>
            {props?.isDisabled === true && <small className="text-danger d-block">Post type mismatch across platforms</small>}
          </components.Option>
  );

  const onChangeHandler = (e) => {
    for (const account of selectedPageAccount) {
      if (account.label === 'facebook') {
        const files = Array.from(e.target.files);
        const fileData = [];
        const MAX_FILES = 10;
        const MAX_FILES_VIDEO = 1;
        const imageFiles = [];
        const videoFiles = [];
        files.forEach(file => {
          if (file.type.startsWith('image/')) {
            imageFiles.push(file);
          } else if (file.type.startsWith('video/')) {
            videoFiles.push(file);
          }
        });
        if (imageFiles.length > 0 && videoFiles.length > 0) {
          setReelError('You can upload only multiple images.');
          setFilesSet([]);
          return;
        } else {
          setReelError('');
        }
        if (videoFiles.length > 1) {
          setReelError("Please select only 1 video files");
          setFilesSet([]);
          return;
        } else {
          setReelError('');
        }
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
                const videoElement = document.createElement('video');
                videoElement.src = dataURL;

                videoElement.onloadedmetadata = () => {
                  if (selectedMedia?.label === "Reel") {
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
                      return;
                    }
                  }
                  fileData.push(fileInfo);
                  if (fileData?.length === Math.min(MAX_FILES, files?.length)) {
                    const videoFiles = fileData?.filter(item => item?.file_type === 'video');
                    if (videoFiles?.length === Math.min(MAX_FILES_VIDEO, files?.length)) {
                      setFilesSet(videoFiles);
                      setVideoFile(files);
                      setVideoError('');
                      setReelError('');
                    } else {
                      setFilesSet([]);
                      setVideoFile('')
                      // fileInputRef.current.value = '';
                      setReelError("Please select only 1 video files");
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
                setFilesSet(fileData);
                setVideoFile(files);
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
                if (videoRef.current) {
                  handleVideoUpload(e);
                }
                const videoFiles = fileData?.filter(item => item?.file_type === 'video');
                if (videoFiles?.length === Math.min(MAX_FILES, files?.length)) {
                  setVideoFile(files);
                  setFilesSet(videoFiles);
                  setReelError('');
                } else {
                  setVideoFile('');
                  setFilesSet([]);
                  fileInputRef.current.value = '';
                  setReelError("Please select only video files");
                }
              } else if (fileData?.length === Math.min(MAX_FILES, files?.length)) {
                const videoFiles = fileData?.filter(item => item?.file_type !== 'application');
                if (videoFiles?.length === Math.min(MAX_FILES, files?.length)) {
                  setFilesSet(videoFiles);
                  setVideoFile(files);
                } else {
                  setFilesSet([]);
                  setVideoFile('');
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
        setDocumentFile(files);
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
                setVideoFile(files);
                setReelError("");
              } else {
                setFilesSet([]);
                setVideoFile('');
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
        // setCheck(false);
      }
    }
    if (item[0]?.label === "linkedin") {
      setSelectedMedia({ value: 'Automatic posting of an video', label: "Video", icons: require('../../../../../assets/images/reels.png'), disabled: false });
    } else {
      setSelectedMedia('');
    }
  }

  const handleChangepoll = (index, key, val) => {
    const updatedOptions = [...pollOption];
    updatedOptions[index][key] = val;
    setPollOption(updatedOptions);
    if (updatePost?.content?.data?.options) {
      setUpdatePollOption((prevOptions) => {
        if (!prevOptions || index < 0 || index >= prevOptions.length) {
          return prevOptions;
        }
        const updatedOptions = [...prevOptions];
        updatedOptions[index] = {
          ...updatedOptions[index],
          text: val,
        };

        return updatedOptions;
      });
    }
  };

  const appendPollOption = () => {
    if (pollOption.length < 4) {
      setPollOption([...pollOption, { option: '' }]);
      setUpdatePollOption((prevOptions) => [
        ...prevOptions,
        { isVotedByViewer: false, text: '', voteCount: 0 },
      ]);
    }
  };

  const handleDeleteButton = (index) => {
    if (pollOption?.length > 2 && index >= 2) {
      const values = [...pollOption];
      values.splice(index, 1);
      setPollOption(values);
    }
    if (updatePollOption?.length > 2 && index >= 2) {
      const updatedData = [...updatePollOption];
      updatedData.splice(index, 1);
      setUpdatePollOption(updatedData);
    }
  };

  const [showPicker, setShowPicker] = useState(false);

  const RemoveFiles = () => {
    setUpdateFile(false);
    setVideoError('');
    setReelError('');
    setFilesSet([]);
    setVideoFile([]);
    setDocumentFile([]);
    setFrames([]);
    setSelectedFrame(null);
    setSelectFrame(null);
    fileInputRef.current.value = '';
  };

  const onEmojiClick = (event, emojiObject) => {
    setMessageText((prevInput) => prevInput + event.emoji);
    setShowPicker(false);
  };

  const highestVoteItem = updatePost?.content && updatePost?.content?.data?.options?.reduce((max, item) => item?.voteCount > max.voteCount ? item : max, updatePost?.content?.data?.options[0]);
  const today = new Date();

  const CustomOption = (props) => {
    const { isSelected, isFocused, data } = props;
    const isBoth = isSelected && isFocused;

    return (
      <components.Option {...props} className={`custom-option ${isSelected ? 'selected' : ''} ${isFocused ? 'focused' : ''} ${isBoth ? 'selected-focused' : ''}`}>
        <div className="post-stats-item">
          <img src={data?.icons} alt="" width={16} />
          <div className='inner-content'>
            <span>{data?.label}</span>
            <p>{data?.value}</p>
          </div>
        </div>
      </components.Option>
    );
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    videoRef.current.src = url;

    videoRef.current.onloadedmetadata = () => {
      if (!canvasRef.current) return;
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
    };
  };

  const AddFrames = async () => {
    if (frames?.length > 0) {
      setShowVideo(true);
    } else {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      setFrameLoading(true);

      // Get dynamic FPS
      const fps = await getVideoFPS(video);
      const interval = 1 / fps; // seconds per frame

      let extractedFrames = [];
      const frameTimes = [];
      for (let i = 0; i < video.duration; i += interval) {
        frameTimes.push(Number(i.toFixed(6)));
      }
      for (const time of frameTimes) {
        video.currentTime = time;

        await new Promise((resolve) => {
          video.onseeked = () => {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imgData = canvas.toDataURL("image/png");
            if (!extractedFrames.some(f => f.timeMs === time * 1000)) {
              extractedFrames.push({
                time,
                timeMs: time * 1000,
                image: imgData,
              });
            }

            resolve();
          };
        });
      }

      setFrames(extractedFrames);
      setFrameLoading(false);
      setShowVideo(true);
    }
  };

  const handleAddFrame = () => {
    if (!selectFrame) return;
    setSelectedFrame(selectFrame);
    setShowVideo(false);
  };
  return (
    <>
      <div className='row g-4'>
        <div className='col-md-7'>
          <div className='row g-3 mb-3'>
            <div className='col-md-6'>
              <div className='form-group scheduling-select-menu'>
                <label className="form-label">Select account</label>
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
                  isOptionDisabled={(postAccountData) => {
                    const isInstagramOrFacebookSelected = selectedPageAccount?.some(
                      (account) => account.label === 'instagram' || account.label === 'facebook'
                    );
                    const isLinkedInSelected = selectedPageAccount?.some(
                      (account) => account.label === 'linkedin'
                    );
                    if (isInstagramOrFacebookSelected) {
                      return postAccountData.label === 'linkedin';
                    }
                    if (isLinkedInSelected) {
                      return postAccountData.label === 'instagram' || postAccountData.label === 'facebook';
                    }
                    return postAccountData.status === false || postAccountData.status === true || postAccountData?.reconnect === true;
                  }}
                  styles={{
                    option: (provided, state) => ({
                      ...provided,
                      color: state.isDisabled ? '#999999' : '#333333', // Gray color for disabled
                      backgroundColor: state.isDisabled ? '#f3f3f3' : '#ffffff', // Light gray background for disabled
                      cursor: state.isDisabled ? 'no-drop' : 'pointer',
                    }),
                    multiValueLabel: (provided, state) => ({
                      ...provided,
                      color: state.isDisabled ? '#999999' : provided.color, // Customize label color if desired
                    }),
                  }}
                  isDisabled={updateStatus}
                />
                {addPost?.errors && <small className="text-danger">{addPost?.errors?.access_token}</small>}
                {userInfo?.parent_id ?
                  <ConnectAdminModal
                    show={fbExitLimit}
                    onHide={handleFbConnectClose}
                  /> :
                  fbExitLimit ? <LimitCard onClose={setFbExitLimit} /> : ''
                }
                {userInfo?.parent_id ?
                  <ConnectAdminModal
                    show={instaExitLimit}
                    onHide={handleInstaConnectClose}
                  /> :
                  instaExitLimit ? <LimitCard onClose={setInstaExitLimit} /> : ''
                }
                {userInfo?.parent_id ?
                  <ConnectAdminModal
                    show={linkedinExitLimit}
                    onHide={handleLinkedConnectClose}
                  /> :
                  linkedinExitLimit ? <LimitCard onClose={setLinkedinExitLimit} /> : ''
                }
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
                  components={{ Option: CustomOption }}
                  formatOptionLabel={options => (
                    <div className="post-stats-item">
                      <img src={options?.icons} alt="" width={16} />
                      <div className='inner-content'>
                        <span>{options?.label}</span>
                        <p>{options?.value}</p>
                      </div>
                    </div>
                  )}
                  classNamePrefix="react-select"
                  getOptionClassName={(option) => (option.isSelected ? 'active' : '')}
                  maxMenuHeight={200}
                  isDisabled={updateStatus}
                />
                {addPost?.errors && <small className="text-danger">{addPost?.errors?.label}</small>}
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
                    disabled={selectedPageAccount?.length === 0 || updateFile}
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
              <div className='col-md-6'>
                <button className='btn btn-sm btn-primary' onClick={RemoveFiles}>Remove Files</button>
              </div>
            </>
              :
              selectedMedia?.label !== 'Poll' && selectedMedia?.label !== 'Text' &&
              <>
                <div className='col-md-6'>
                  <div className='form-group'>
                    <label className="form-label">{`Add ${selectedMedia?.label === 'Article' ? 'Thumbnail' : 'Media'}`}</label>
                    {platForms.includes('meta-fb') ?
                      <input
                        type="file"
                        id="image"
                        accept={selectedMedia?.label === "Reel" ? "video/*" : "image/*, video/*"}
                        ref={fileInputRef}
                        className="form-control"
                        onChange={onChangeHandler}
                        disabled={selectedPageAccount?.length === 0 || updateFile}
                        // multiple
                        multiple={selectedMedia?.label !== "Story"}
                      /> :
                      <>
                        {selectedMedia?.label === 'Video' || selectedMedia?.label === 'Article' ? <input
                          type="file"
                          id="image"
                          accept={selectedMedia?.label === 'Video' ? "video/*" : "image/*"}
                          ref={fileInputRef}
                          className="form-control"
                          onChange={onChangeHandler}
                          disabled={selectedPageAccount?.length === 0 || updateFile}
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
                            disabled={selectedPageAccount?.length === 0 || updateFile}
                          />}

                      </>
                    }
                    {videoError && <small className="text-danger video-error">{videoError}</small>}
                    {addPost?.errors && <small className="text-danger video-error">{addPost?.errors?.files}</small>}
                  </div>
                </div>
                <div className='col-md-6'>
                  <div className='mt-md-4 pt-md-1'>
                    <button className='btn btn-sm btn-primary' onClick={RemoveFiles}>Remove Files</button>
                  </div>
                </div>
              </>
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
                  placeholder="https://demo.com"
                  required
                  onChange={(e) => setArticleLink(e.target.value)}
                />
                {addPost?.errors && <small className="text-danger">{addPost?.errors?.links}</small>}
              </div>
            </>
            }
            <div className='col-md-12'>
              <div className='form-group'>
                <label className="form-label">Caption</label>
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
                {addPost?.errors && <small className="text-danger video-error">{addPost?.errors?.message}</small>}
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
                    // minDate={new Date()}
                    minDate={new Date(today.getFullYear(), today.getMonth(), today.getDate())}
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
            {/* || reelError || videoError || timeError */}
            <button className='btn btn-primary btn-sm min-w-100' type="submit" disabled={isProcessing || reelError || videoError} onClick={handleSubmit}>
              {updateStatus ? 'Update' : 'Create'} {isProcessing && <Spinner className="ms-2" size='sm' />}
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
                        <img src={selectedPageAccount[0]?.profile_img instanceof File ? URL.createObjectURL(selectedPageAccount[0]?.profile_img) : selectedPageAccount[0]?.profile_img || AvatarImg} alt="post" />
                      ) : (
                        selectedPageAccount[0]?.label === 'linkedin' ?
                          <img src={selectedPageAccount[0]?.logo instanceof File ? URL.createObjectURL(selectedPageAccount[0]?.logo) : selectedPageAccount[0]?.logo || AvatarImg} alt="post" /> : <img src={selectedPageAccount[0]?.profile_picture_url instanceof File ? URL.createObjectURL(selectedPageAccount[0]?.profile_picture_url) : selectedPageAccount[0]?.profile_picture_url || AvatarImg} alt="post" />
                      )}
                    </div>
                    <div className='post-img-content'>
                      <h5> {selectedPageAccount[0]?.label === 'facebook' ? selectedPageAccount[0]?.name : selectedPageAccount[0]?.label === 'instagram' ? selectedPageAccount[0]?.name ?? selectedPageAccount[0]?.username : selectedPageAccount[0]?.label === 'linkedin' ? selectedPageAccount[0]?.name : ''} </h5>
                    </div>
                  </div>
                }
                {selectedPageAccount[0]?.label === 'facebook' && messageText && <div className='post-dec'> {messageText ?? ''} </div>}
              </div>

              <div className="post-img-slider">
                {filesSet?.length > 0 && platForms.includes('meta-insta') && selectedMedia?.label === "Reel" && <button className='btn btn-green thumbnail-btn' onClick={AddFrames} disabled={frameLoading}>Add Thumbnail {frameLoading && <Spinner className="ms-2" size='sm' />}</button>}
                {selectedPageAccount[0]?.label === 'facebook' ? (
                  <>
                    {selectedMedia?.label === "Reel" || selectedMedia?.label === "Story" ? (
                      <>
                        <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
                          {isArrayValid(filesSet)?.map((item, i) => {
                            const url = item?.data_url || item?.file_url || item?.src;
                            const isVideo = item?.file_type === "video" || item?.media_type === "VIDEO";
                            const isImage = item?.file_type === "image" || item?.media_type === "IMAGE" || updatePost?.c_type === "article" || updatePost?.c_type === "image";
                            const isDocument = updatePost?.c_type === "document";
                            return (
                              <SplideSlide key={i}>
                                {isVideo ? (
                                  <video width="100%" height="100%" loop src={url} autoPlay controls />
                                ) : isDocument ? <iframe
                                  src={url}
                                  style={{ height: "240px", width: "100%" }}
                                  title="PDF Viewer"
                                  allowFullScreen
                                /> : isImage ? (
                                  <img src={url} alt={item?.name || "media"} />
                                ) : ''}
                              </SplideSlide>
                            );
                          })}
                        </Splide>
                      </>
                    ) : (
                      <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
                        {isArrayValid(filesSet)?.map((item, i) => {
                          const url = item?.data_url || item?.file_url || item?.src;
                          const isVideo = item?.file_type === "video" || item?.media_type === "VIDEO";
                          const isImage = item?.file_type === "image" || item?.media_type === "IMAGE" || updatePost?.c_type === "article" || updatePost?.c_type === "image";
                          const isDocument = updatePost?.c_type === "document";
                          return (
                            <SplideSlide key={i}>
                              {isVideo ? (
                                <video width="100%" height="100%" loop src={url} autoPlay controls />
                              ) : isDocument ? <iframe
                                src={url}
                                style={{ height: "240px", width: "100%" }}
                                title="PDF Viewer"
                                allowFullScreen
                              /> : isImage ? (
                                <img src={url} alt={item?.name || "media"} />
                              ) : ''}
                            </SplideSlide>
                          );
                        })}
                      </Splide>
                    )}

                  </>
                ) : (
                  updatePost?.c_type !== 'article' && <>
                    <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
                      {isArrayValid(filesSet)?.map((item, i) => {
                        const url = item?.file_url || item?.data_url || item?.src;
                        const isVideo = updatePost?.c_type === "video" || item?.file_type === "video" || item?.media_type === "VIDEO";
                        const isImage = item?.file_type === "image" || item?.media_type === "IMAGE" || updatePost?.c_type === "article" || updatePost?.c_type === "image";
                        const isDocument = updatePost?.c_type === "document";
                        return (
                          <SplideSlide key={i}>
                            {isVideo ? (
                              <>
                                <video width="100%" height="100%" loop src={url} autoPlay controls />
                                <video width="100%" height="100%" loop src={url} hidden autoPlay controls ref={videoRef} />
                              </>
                            ) : isDocument ? <iframe
                              src={url}
                              style={{ height: "240px", width: "100%" }}
                              title="PDF Viewer"
                              allowFullScreen
                            /> : isImage ? (
                              <img src={url} alt={item?.name || "media"} />
                            ) : ''}
                          </SplideSlide>
                        );
                      })}
                    </Splide>
                  </>
                )}
                {/* Hidden canvas to capture frames */}
                {/* {(updatePost?.media_type === "REELS" || updatePost?.media_type === "REEL") &&
                  <button className='btn btn-sm btn-primary video-frame-modal' onClick={handleVideoShow}><i className="ri-pencil-fill"></i></button>} */}
              </div>
              <canvas ref={canvasRef} width={400} height={300} style={{ display: "none" }} />

              {messageText && (
                <div className="post-content-block">
                  <div className="post-dec mt-0">{messageText}</div>
                </div>
              )}
              {updatePost?.c_type === 'article' &&
                <div className='article-block'>
                  <div className='article-card'>
                    {isArrayValid(filesSet)?.map((el, i) => {
                      const url = el?.file_url || el?.data_url || el?.src;
                      return (
                        <div className='img-block' key={i}>
                          <img src={url} alt="" />
                        </div>
                      );
                    })}
                    <a href={articleLink && articleLink} target='_blank' rel="noreferrer">
                      <div className='d-block'>{articleTitle && articleTitle}</div>
                      {/* <span>{domainData && domainData}</span> */}
                    </a>
                  </div>
                </div>
              }
              {updatePost?.c_type === 'poll' &&
                <div className='linkedin-content-data' style={{ border: 'transparent' }}>
                  <h6>{pollQuestion && pollQuestion}</h6>
                  <div className='linkedin-progress-block'>
                    {isArrayValid(updatePollOption)?.map((el, i) => {
                      return (
                        <div className='content-item' key={i}>
                          <div className='progress-block' style={{ '--total': Math.round((el?.voteCount / updatePost?.content?.data?.uniqueVotersCount) * 100) + '%', '--bg-color': highestVoteItem?.voteCount === el?.voteCount ? '#d7e9fa' : '#e8e8e8' }}>
                            <span>{el?.text} {el?.isVotedByViewer === true ? <SuccessChecked /> : ''}</span>
                          </div>
                          <div className='progress-total'>{el?.voteCount == 0 ? 0 : Math.round((el?.voteCount / updatePost?.content?.data?.uniqueVotersCount) * 100)}%</div>
                        </div>
                      );
                    })}
                  </div>
                  <p className='total-votes'>{updatePost?.content && updatePost?.content?.data?.uniqueVotersCount} votes</p>
                </div>
              }
            </div>
            {reelError && <small className="text-danger">{reelError}</small>}
            <small><i>Please note that these previews are an approximation on how your post would look like when published.</i></small>
          </div>
        </div>
      </div>
      <Modal show={showVideo} backdropClassName="backdrop-overly video-fream-modal" onHide={handleVideoClose} size={'lg'} keyboard={false} backdrop="static" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">choose frame</h5>
            <button type="button" className="btn-close" onClick={handleVideoClose}></button>
          </div>
          <div className='modal-body'>
            {frames?.length > 0 ? <div className="video-fram-slider">
              <Splide options={{ gap: '8px', perPage: 5, arrows: true }}>
                {isArrayValid(frames)?.map((item, i) => {
                  const isActive = selectFrame?.time === item?.time;

                  return (
                    <SplideSlide key={i}>
                      <img
                        className={isActive ? 'is_active' : ''}
                        src={item?.image}
                        alt={`frame-${i}`}
                        onClick={() => setSelectFrame(isActive ? null : item)}
                      />
                    </SplideSlide>
                  );
                })}
              </Splide>
            </div> : ''}
            <div className='text-end mt-3'>
              <button className='btn btn-primary btn-sm min-100' onClick={handleAddFrame} disabled={!selectFrame}>Save</button>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default CreatePostModal