
import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const GetProjectInquiryId = async (id) => {
  const { data, status } = await instance.get(`project-inquiry/${id}/id`);
  return { data, status };
};

export const InquiryList = async (id, startDate, endDate) => {
  try {
    const { data, status } = await instance.get(`project-inquiry/${id}`, {
      params: { startDate, endDate },
    });
    return { data, status };
  } catch (error) {
    throw error;
  }
};

export const ProjectInquiryDetails = async (id) => {
  const { data, status } = await instance.get(`project-inquiry/${id}/detail`);
  return { data, status };
};

export const ProjectInquiryUpdate = async (id, formData) => {
  const { data, status } = await instance.post(`project-inquiry/${id}/update`, formData);
  return { data, status };
};

export const InquiryDelete = async (id) => {
  const { data, status } = await instance.delete(`/project-inquiry/${id}`);
  return { data, status };
};

export const GetInquiryStatusList = async () => {
  const { data, status } = await instance.get(`project-inquiry-status-list`);
  return { data, status };
};

export const UpdateInquiryStatus = async (id, formData) => {
  const { data, status } = await instance.post(`/project-inquiry/${id}/update-status`, formData);
  return { data, status };
};

export const AddInquiry = async (formData, inquiryKey) => {
  const { data, status } = await instance.post(`project-inquiry-store`, formData, {
    headers: {
      'inquiry-key': inquiryKey,
    },
  });
  return { data, status };
};