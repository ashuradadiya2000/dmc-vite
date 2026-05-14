import { Modal, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { RiImageAddFill } from "react-icons/ri";
import { UpdateAgencyLogo, UpdateProfileImage } from "../../../services/profile";
import { errorToast } from "../../../helper";
import AvatarImg from "../../../assets/images/default-avatar.png";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ImageUploadModal = ({ showPopup, handleCloseImageModal, imageKey, file, agencyFile, fileError, fileLoading, fileRemoveLoading, profileDetails, setFile, setAgencyFile, setProfileDetails, setFileError, setFileLoading, setFileRemoveLoading, setShowPopup }) => {
  const handleImageUpdate = async ({ file = null, isRemove = false }) => {
    try {
      if (!isRemove && file?.[0]?.size > MAX_FILE_SIZE) {
        setFileError("Maximum upload size is 5 MB.");
        return;
      }

      setFileError("");
      if (isRemove) setFileRemoveLoading(true);
      else setFileLoading(true);

      const formData = new FormData();

      let apiCall, key, setter, field, currentFile, currentUrl;
      if (imageKey === "profile_img") {
        apiCall = UpdateProfileImage;
        key = "profile_url";
        setter = setFile;
        field = "profile_picture";
        currentFile = file;
        currentUrl = profileDetails?.profile_url;
      } else if (imageKey === "agency_logo") {
        apiCall = UpdateAgencyLogo;
        key = "ag_image_url";
        setter = setAgencyFile;
        field = "ag_image";
        currentFile = agencyFile;
        currentUrl = profileDetails?.ag_image_url;
      }

      formData.append(field, isRemove ? "" : file?.[0]);
      const { data, status } = await apiCall(formData);

      if (status === 200) {
        toast.success(data?.message);
        setShowPopup(false);
        setFileError("");

        if (isRemove) {
          setter("");
          setProfileDetails((prev) => ({ ...prev, [key]: "" }));
        } else {
          setter(file);
        }
      }

      setFileLoading(false);
      setFileRemoveLoading(false);
    } catch (error) {
      setFileLoading(false);
      setFileRemoveLoading(false);
      errorToast(error);
    }
  };

  const UpdateProfileImg = (file) => handleImageUpdate({ file });
  const RemoveProfileImg = () => handleImageUpdate({ isRemove: true });

  const isProfile = imageKey === "profile_img";
  const currentFile = isProfile ? file : agencyFile;
  const currentUrl = isProfile ? profileDetails?.profile_url : profileDetails?.ag_image_url;
  const title = isProfile ? "Profile Picture" : "Agency Logo";
  const inputId = isProfile ? "image" : "agency_image";
  const addLabel = isProfile ? "Add Profile Picture" : "Add Agency Logo";

  return (
    <Modal show={showPopup} className="image-update-modal" onHide={handleCloseImageModal} centered size="md">
      <div className="modal-body">
        <div className="modal-header">
          <h5 className="modal-title">{title}</h5>
          <p>Maximum upload size is 5 MB</p>
          <button type="button" className="btn-close" onClick={handleCloseImageModal}></button>
        </div>

        <div className="profile-image-wrapper">
          <label htmlFor={inputId}>
            <img src={currentFile && currentFile?.length ? URL.createObjectURL(currentFile[0]) : currentUrl ? currentUrl : AvatarImg} alt={title} className="profile-img" />
          </label>
          <input
            type="file"
            id={inputId}
            hidden
            accept="image/jpeg, image/png, image/jpg, image/gif, image/svg+xml, image/webp"
            onChange={(e) => UpdateProfileImg(e.target.files)}
          />
          {fileError && <small className="text-danger mt-3 d-block">{fileError}</small>}
        </div>

        <div className="profile-image-actions-container">
          <label className="btn btn-primary gap-2" htmlFor={inputId}>
            {currentUrl || currentFile ? "Change" : addLabel}
            {fileLoading ? (
              <Spinner animation="border" size="sm" />
            ) : currentUrl || currentFile ? (
              <i className="ri-pencil-fill font-size-16"></i>
            ) : (
              <RiImageAddFill style={{ color: "white" }} className="text-xl" />
            )}
          </label>

          {currentUrl || currentFile ? (
            <button
              type="button"
              className="btn btn-primary ms-2 gap-2"
              disabled={fileRemoveLoading}
              onClick={RemoveProfileImg}
            >
              Remove
              {fileRemoveLoading ? (
                <Spinner animation="border" size="sm" />
              ) : (
                <i className="ri-delete-bin-line font-size-16"></i>
              )}
            </button>
          ) : (
            ""
          )}
        </div>
      </div>
    </Modal>
  );
};

export default ImageUploadModal;
