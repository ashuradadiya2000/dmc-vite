import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

export const GetGoogleCredentials = async (id) => {
  const { data, status } = await instance.get(`/google-ads/${id}/credentials`);
  return { data, status };
};

export const StoreGoogleCredentials = async (id, formdata) => {
  const { data, status } = await instance.post(`/google-ads/${id}/credentials`, formdata);
  return { data, status };
};

export const GoogleCredentialsDestroy = async (id) => {
  const { data, status } = await instance.get(`/google-ads/${id}/credentials-destroy`);
  return { data, status };
};

export const MetaDisconnect = async (id) => {
  const { data, status } = await instance.get(`/facebook/${id}/disconnect`);
  return { data, status };
};

export const MetaStoreAccount = async (id, formData) => {
  const { data, status } = await instance.post(`/facebook/${id}/acc-id`, formData);
  return { data, status };
};

export const MetaGetAccount = async (id) => {
  const { data, status } = await instance.get(`/get-facebook/${id}/acc-id`);
  return { data, status };
};

export const MetaFlag = async (id) => {
  const { data, status } = await instance.get(`/facebook/${id}/con-flag`);
  return { data, status };
};

export const MetaStoreScheduleTime = async (id, formData) => {
  const { data, status } = await instance.post(`/facebook/${id}/schedule-time`, formData);
  return { data, status };
};

export const MetaGetScheduleTime = async (id) => {
  const { data, status } = await instance.get(`/facebook/${id}/schedule-time`);
  return { data, status };
};

export const MetaInsightFlag = async (id) => {
  const { data, status } = await instance.get(`/facebook-insight/${id}/con-flag`);
  return { data, status };
};

export const SocialFlag = async (id) => {
  const { data, status } = await instance.get(`/check-social-media-con-status/${id}`);
  return { data, status };
};

export const MetaGetInsightAccount = async (id) => {
  const { data, status } = await instance.get(`/get-facebook/${id}/insight-id`);
  return { data, status };
};

export const MetaInsightDisconnect = async (id) => {
  const { data, status } = await instance.get(`/facebook-insight/${id}/disconnect`);
  return { data, status };
};


export const MetaStoreInsightAccount = async (id, formData) => {
  const { data, status } = await instance.post(`/facebook-insight/${id}/store`, formData);
  return { data, status };
};

export const InstaConnectionFlag = async (id) => {
  const { data, status } = await instance.get(`/check-insta/${id}/connection`);
  return { data, status };
};

export const InstaGetInsightAccount = async (id) => {
  const { data, status } = await instance.get(`/insta/${id}/acc-id`);
  return { data, status };
};

export const InstaStoreInsightAccount = async (id, formData) => {
  const { data, status } = await instance.post(`/insta-acc-id/${id}/store`, formData);
  return { data, status };
};

export const InstaInsightDisconnect = async (id) => {
  const { data, status } = await instance.get(`/insta/${id}/disconnect`);
  return { data, status };
};
export const FbMetaOverview = async () => {
  const { data, status } = await instance.get(`/project-meta-ads-overview`);
  return { data, status };
};

export const FacebookOverview = async (insta_access_token) => {
  const { data, status } = await instance.get(`/social-media-overview?sortBy=${insta_access_token ?? ''}`);
  return { data, status };
};

export const LinkedinGetInsightAccount = async (id) => {
  const { data, status } = await instance.get(`/linkedin/${id}/page-id`);
  return { data, status };
};

export const LinkedinStoreInsightAccount = async (id, formData) => {
  const { data, status } = await instance.post(`/linkedin-page-id/${id}/store`, formData);
  return { data, status };
};

export const LinkedinFlag = async (id) => {
  const { data, status } = await instance.get(`/check-linkedin/${id}/connection`);
  return { data, status };
};

export const LinkedinInsightDisconnect = async (id) => {
  const { data, status } = await instance.get(`/linkedin/${id}/disconnect`);
  return { data, status };
};

export const BacklinkCount = async (id, formData) => {
  const { data, status } = await instance.post(`/backlink-count/${id}`, formData);
  return { data, status };
};

export const BacklinkCrawlingPages = async (id, formData) => {
  const { data, status } = await instance.post(`/backlink-pages/${id}`, formData);
  return { data, status };
};

export const YoutubeFlag = async (id) => {
  const { data, status } = await instance.get(`/check-youtube/${id}/connection`);
  return { data, status };
};

export const YoutubeDisconnect = async (id) => {
  const { data, status } = await instance.get(`/youtube/${id}/disconnect`);
  return { data, status };
};

export const GadsCaptain = async (project_id, payload) => {
  const { data, status } = await instance.post(`/g-ads/${project_id}/chat-ai`, payload);
  return { data, status };
};

export const MetaAdsCaptain = async (project_id, payload) => {
  const { data, status } = await instance.post(`/meta-ads/${project_id}/chat-ai`, payload);
  return { data, status };
};
