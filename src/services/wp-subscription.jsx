import axios from 'axios';
import { httpService } from './axios';
import { wp_url } from '../global';
const instance = new httpService().getServiceInstance();
const XApiKey = "TCduHvmVDS1lh93p8rTT3bRxR9EfyXF3T1jyQlWb"

export const WpSubscriptionList = async () => {
  const { data, status } = await instance.get(`/whatsapp-ai-plan`);
  return { data, status };
};

export const WpAddPlanList = async (formData) => {
  const { data, status } = await instance.post(`/whatsapp-ai-plan`, formData);
  return { data, status };
};

export const WpUpdatePlanList = async (id, formData) => {
  const { data, status } = await instance.post(`/whatsapp-ai-plan/${id}`, formData);
  return { data, status };
};

export const WpAddPlanShow = async (id, formData) => {
  const { data, status } = await instance.get(`/whatsapp-ai-plan/${id}`, formData);
  return { data, status };
};

export const WpSubscriptionDelete = async (id) => {
  const { data, status } = await instance.delete(`/whatsapp-ai-plan/${id}`);
  return { data, status };
};

export const WpMessagePrice = async () => {
  const { data, status } = await instance.get(`/whatsapp-ai-per-message-price`);
  return { data, status };
};

export const WpUpdateMessagePrice = async (formData) => {
  const { data, status } = await instance.post(`/whatsapp-ai-update-per-message-price`, formData);
  return { data, status };
};

export const WpGetKey = async () => {
  const { data, status } = await instance.get(`/whatsapp-ai-key`);
  return { data, status };
};

export const WpGenerateKey = async () => {
  const { data, status } = await instance.get(`/whatsapp-ai-key-generate`);
  return { data, status };
};

export const WpTopUpMessage = async (formData) => {
  const { data, status } = await instance.post(`/top-up-messages`, formData);
  return { data, status };
};

export const WpUserLimit = async () => {
  const { data, status } = await instance.get(`/wp-ai-user-limit`);
  return { data, status };
};

export const WpMsgLimit = async () => {
  const { data, status } = await instance.get(`/wp-ai-msg-limit`);
  return { data, status };
};

export const GetEnterpriseBalance = async () => {
  const { data, status } = await instance.get(`/get-avl-balance`);
  return { data, status };
};

export const ProjectConnection = async (project_id) => {
  const { data, status } = await instance.get(`/project-con-to-ai/${project_id}`);
  return { data, status };
};

export const ProjectDisConnection = async (project_id) => {
  const { data, status } = await instance.get(`/project-dis-to-ai/${project_id}`);
  return { data, status };
};

export const AddUserNumber = async (project_id, payload) => {
  const { data, status } = await instance.post(`/ai-user/${project_id}/add`, payload);
  return { data, status };
};

export const updateUserNumber = async (id, payload) => {
  const { data, status } = await instance.post(`/ai-user/${id}/update`, payload);
  return { data, status };
};

export const GetAiProjectList = async () => {
  const { data, status } = await instance.get('/ai-project-list');
  return { data, status };
};

export const AiUserProjectList = async (project_id) => {
  const { data, status } = await instance.get(`/ai-user/${project_id}/list`);
  return { data, status };
};

export const AiUserDeleteNumber = async (id) => {
  const { data, status } = await instance.delete(`/ai-user/${id}/delete`);
  return { data, status };
};

export const ChatbotMessage = async (payload) => {
  const { data, status } = await instance.post(`/chat`, payload);
  return { data, status };
};

export const UserNotification = async (id) => {
  const { data, status } = await instance.get(`/ai-user-notification/${id}/status`);
  return { data, status };
};

// export const ChatbotMessage = async (payload) => {
//   const { data, status } = await axios.post(`${wp_url}/invoke`, payload, {
//     headers: {
//       'Content-Type': 'application/json',
//       'X-API-Key': XApiKey,
//       'agency_id': '67de7b53434cf5855912205a'
//     },
//   });
//   return { data, status };
// };

export const ChatQuestion = async (payload) => {
  const { data, status } = await axios.post(`${wp_url}/chat_session`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': XApiKey,
    },
  });
  return { data, status };
};

export const ChatHistoryList = async (client_project_id, user_id) => {
  const { data, status } = await axios.get(`${wp_url}/chat_history?client_project_id=${client_project_id ?? ''}&user_id=${user_id ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': XApiKey,
    },
  });
  return { data, status };
};

export const ChatHistory = async (chat_id) => {
  const { data, status } = await axios.get(`${wp_url}/chat_history/${chat_id}`, {
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': XApiKey,
    },
  });
  return { data, status };
};

export const ChatHistoryDelete = async (chat_id) => {
  const { data, status } = await axios.delete(`${wp_url}/chat_history/${chat_id}`, {
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': XApiKey,
    },
  });
  return { data, status };
};

export const ChatFeedback = async (payload) => {
  const { data, status } = await axios.post(`${wp_url}/chat_feedback`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': XApiKey,
    },
  });
  return { data, status };
};