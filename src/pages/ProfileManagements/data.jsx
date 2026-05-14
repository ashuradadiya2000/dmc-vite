import { UpdateAgencyLogo, UpdateProfileImage } from "../../services/profile";
import AvatarImg from "../../assets/images/default-avatar.png";

export const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const IMAGE_CONFIG = {
  profile_img: {
    title: "Profile Picture",
    field: "profile_picture",
    api: UpdateProfileImage,
    stateKey: "profile_url",
    fallback: AvatarImg,
  },
  agency_logo: {
    title: "Agency Logo",
    field: "ag_image",
    api: UpdateAgencyLogo,
    stateKey: "ag_image_url",
    fallback: AvatarImg,
  },
};
