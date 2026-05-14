import axios from 'axios';
import { url_python } from '../global';

export const FbMetaConnect = async (user_id, page_name) => {
  const { data, status } = await axios.get(`${url_python}/fb/authenticate?user_id=${user_id}&page_name=${page_name}
`, {
    headers: {
      'Content-Type': 'application/json',
      'Origin': `${url_python}`,
      // 'Authorization': ''
    }
  });
  return { data, status };
};
export const FbMetaCallbackUrl = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/callback`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaAccounts = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-accounts`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const FbMetaAccountsDetail = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-account-detail`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaStoreAccounts = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/store-account`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaCampaigns = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-campaigns`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaCampaignsName = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-campaigns-name`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const FbMetaCampaignsChart = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-monthly-campaigns`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaAgeGender = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-pages-insights-age-gender`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaLocation = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-pages-insights-location`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaCampaignsOverview = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-campaigns-overview`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaCampaignsMatrix = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-campaigns-overview`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaPages = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-pages`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaInsightPages = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-page-detail`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaInteractions = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-pages-insights-interactions`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const SchedulingPost = async (formData) => {
  // const { data, status } = await axios.post(`http://192.168.29.59:3333/api/p1/schedule/create-post`,formData, {
  const { data, status } = await axios.post(`${url_python}/schedule/create-post`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  });
  return { data, status };
};

export const FacebookUpdatePost = async (formData) => {
  // const { data, status } = await axios.post(`http://192.168.29.59:3333/api/p1/schedule/update-fb`,formData, {
  const { data, status } = await axios.post(`${url_python}/schedule/update-fb`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  });
  return { data, status };
};

export const InstaUpdatePost = async (formData) => {
  // const { data, status } = await axios.post(`http://192.168.29.59:3333/api/p1/schedule/update-insta`,formData, {
  const { data, status } = await axios.post(`${url_python}/schedule/update-insta`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  });
  return { data, status };
};

export const LinUpdatePost = async (formData) => {
  // const { data, status } = await axios.post(`http://192.168.29.59:3333/api/p1/schedule/update-lin`,formData, {
  const { data, status } = await axios.post(`${url_python}/schedule/update-lin`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  });
  return { data, status };
};


export const FbPostData = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-page-post`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbStoryData = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-story`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbUpdatePost = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/update-page-post`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const FbDeletePost = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/delete-page-post`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const FbSchedulePostData = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-schedule-page-post`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbUpdateScheduledPost = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/update-scheduled-media`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbScheduledDeletePost = async (id, schedule_id, user_id) => {
  const { data, status } = await axios.delete(`${url_python}/fb/delete-scheduled-job?id=${id}&schedule_id=${schedule_id}&user_id=${user_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaMetrics = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/pm-overview-dashboard`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaOverviewDashboard = async (payload, controller) => {
  const { data, status } = await axios.post(`${url_python}/fb/pm-overview-dashboard`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  }, { signal: controller.signal });
  return { data, status };
};

export const FacebookOverviewDashboard = async (payload, controller) => {
  const { data, status } = await axios.post(`${url_python}/fb/sm-overview-dashboard`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  }, { signal: controller.signal });
  return { data, status };
};

export const FacebookMetrics = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/sm-overview-dashboard`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const FbMetaGraphInsights = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/fb/get-campaigns-overview-graph-insights`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};