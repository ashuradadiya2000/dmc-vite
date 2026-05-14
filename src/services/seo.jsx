import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const getSeoList = async (id, per_page, search, page, sortColumn, sortOrder) => {
  const { data, status } = await instance.get(`/project-on-page-seo/${id}?per_page=${per_page ?? ''}&search=${search ?? ''}&page=${page ?? ''}&sortColumn=${sortColumn ?? ''}&sortOrder=${sortOrder ?? ''}`);
  return { data, status };
};
export const SeoSuggestedList = async (id) => {
  const { data, status } = await instance.get(`/project-on-page-seo/${id}/suggestion-list`);
  return { data, status };
};

export const getSeoDetails = async (id) => {
  const { data, status } = await instance.get(`/project-on-page-seo/${id}/detail`);
  return { data, status };
};

export const SeoCallback = async (id, payload) => {
  const { data, status } = await instance.post(`/project-on-page-seo/${id}`, payload);
  return { data, status };
};

export const GetInternalLinkList = async (id) => {
  const { data, status } = await instance.get(`/on-page-seo-internal-link/${id}/detail`);
  return { data, status };
};

export const GetSocialLinkList = async (id) => {
  const { data, status } = await instance.get(`/on-page-seo-social-link/${id}`);
  return { data, status };
};

export const GetExternalLinkList = async (id) => {
  const { data, status } = await instance.get(`/on-page-seo-external-link/${id}`);
  return { data, status };
};

export const GetImageLinkList = async (id) => {
  const { data, status } = await instance.get(`/on-page-seo-alt-link/${id}/detail`);
  return { data, status };
};
export const TitleList = async (id) => {
  const { data, status } = await instance.get(`/on-page-seo-title/${id}`);
  return { data, status };
};


export const DeleteTitle = async (id) => {
  const { data, status } = await instance.delete(`/on-page-seo-title/${id}`);
  return { data, status };
};

export const AddTitle = async (id, formData) => {
  const { data, status } = await instance.post(`/on-page-seo-title/${id}`, formData);
  return { data, status };
};

export const UpdateTitle = async (id, formdata) => {
  const { data, status } = await instance.post(`/on-page-seo-title/${id}/update`, formdata);
  return { data, status };
};

export const AddKeyword = async (id, formdata) => {
  const { data, status } = await instance.post(`/on-page-seo-int-link-keyword/${id}`, formdata);
  return { data, status };
};


export const UpdateKeyword = async (id, formdata) => {
  const { data, status } = await instance.post(`/on-page-seo-int-link-keyword/${id}/update`, formdata);
  return { data, status };
};

export const DeleteKeyword = async (id) => {
  const { data, status } = await instance.delete(`/on-page-seo-int-link-keyword/${id}`);
  return { data, status };
};

export const ExistingKeywords = async (id, keyword_id) => {
  const { data, status } = await instance.get(`/project-on-page-seo/${id}/${keyword_id}/existing-keywords`);
  return { data, status };
};

export const ExistingAddKeywords = async (id, payload) => {
  const { data, status } = await instance.post(`/on-page-seo-targeted-keywords/${id}`, payload);
  return { data, status };
};

export const SuggestedDeleteKeyword = async (id) => {
  const { data, status } = await instance.delete(`/on-page-seo-keyword/${id}`);
  return { data, status };
};

export const TargetedDeleteKeyword = async (id) => {
  const { data, status } = await instance.delete(`/on-page-seo-targeted-keyword/${id}`);
  return { data, status };
};

export const RecheckSeoKeywords = async (id, payload) => {
  const { data, status } = await instance.post(`/project-on-page-seo/${id}/recheck`, payload);
  return { data, status };
};

export const SeoDisconnect = async (id) => {
  const { data, status } = await instance.delete(`/project-on-page-seo/${id}/destroy`);
  return { data, status };
};

export const AddSocialNote = async (id, formdata) => {
  const { data, status } = await instance.post(`/on-page-seo-social-link/${id}`, formdata);
  return { data, status };
};

export const SocialNoteDetail = async (id) => {
  const { data, status } = await instance.get(`/on-page-seo-social-link/${id}/detail`);
  return { data, status };
};
export const UpdateSocialNote = async (id, formdata) => {
  const { data, status } = await instance.post(`/on-page-seo-social-link/${id}/update`, formdata);
  return { data, status };
};

export const DeleteLink = async (id) => {
  const { data, status } = await instance.delete(`/on-page-seo-social-link/${id}`);
  return { data, status };
};

export const AddExternalNote = async (id, formdata) => {
  const { data, status } = await instance.post(`/on-page-seo-external-link/${id}`, formdata);
  return { data, status };
};

export const ExternalNoteDetail = async (id) => {
  const { data, status } = await instance.get(`/on-page-seo-external-link/${id}/detail`);
  return { data, status };
};
export const UpdateExternalNote = async (id, formdata) => {
  const { data, status } = await instance.post(`/on-page-seo-external-link/${id}/update`, formdata);
  return { data, status };
};

export const ExternalDeleteLink = async (id) => {
  const { data, status } = await instance.delete(`/on-page-seo-external-link/${id}`);
  return { data, status };
};

export const AddDesc = async (id, formData) => {
  const { data, status } = await instance.post(`/on-page-seo-desc/${id}`, formData);
  return { data, status };
};

export const DescList = async (id) => {
  const { data, status } = await instance.get(`/on-page-seo-desc/${id}`);
  return { data, status };
};

export const DeleteDesc = async (id) => {
  const { data, status } = await instance.delete(`/on-page-seo-desc/${id}`);
  return { data, status };
};

export const UpdateDesc = async (id, formdata) => {
  const { data, status } = await instance.post(`/on-page-seo-desc/${id}/update`, formdata);
  return { data, status };
};

export const UrlVerify = async (id) => {
  const { data, status } = await instance.get(`/project-on-page-seo/${id}/is-verify`);
  return { data, status };
};