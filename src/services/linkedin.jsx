import axios from 'axios';
import { url_python } from '../global';

export const LinkedinConnect = async (user_id, page_name) => {
  const { data, status } = await axios.get(`${url_python}/lin/authenticate?user_id=${user_id}&page_name=${page_name}
`, {
    headers: {
      'Content-Type': 'application/json',
      'Origin': `${url_python}`,
      // 'Authorization': ''
    }
  });
  return { data, status };
};
export const LinkedinCallbackUrl = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/lin/callback`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const LinkedinAccountsList = async (id) => {
  const { data, status } = await axios.get(`${url_python}/lin/company-list?project_id=${id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const LinkedinAccountDetails = async (project_id, org_id) => {
  const { data, status } = await axios.get(`${url_python}/lin/company-detail?project_id=${project_id}&org_id=${org_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const LinkedinDashboardAccountDetails = async (project_id, org_id, controller) => {
  const { data, status } = await axios.get(`${url_python}/lin/company-detail?project_id=${project_id}&org_id=${org_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  }, { signal: controller.signal });
  return { data, status };
};

export const LinkedinInteractions = async (id, start_date, end_date, org_id) => {
  const { data, status } = await axios.get(`${url_python}/lin/daily-followers?project_id=${id}&start_date=${start_date}&end_date=${end_date}&org_id=${org_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const LinkedinFollowers = async (id, start_date, end_date, org_id) => {
  const { data, status } = await axios.get(`${url_python}/lin/daily-followers?project_id=${id}&start_date=${start_date}&end_date=${end_date}&org_id=${org_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InsightsPage = async (id, start_date, end_date, org_id) => {
  const { data, status } = await axios.get(`${url_python}/lin/page-insights?project_id=${id}&start_date=${start_date}&end_date=${end_date}&org_id=${org_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const InsightsPostData = async (id, start_date, end_date, org_id) => {
  const { data, status } = await axios.get(`${url_python}/lin/page-post-insights?project_id=${id}&start_date=${start_date}&end_date=${end_date}&org_id=${org_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const LinkedinMetrics = async (id, start_date, end_date, org_id, controller) => {
  const { data, status } = await axios.get(`${url_python}/lin/page-post-insights?project_id=${id}&start_date=${start_date}&end_date=${end_date}&org_id=${org_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  },);
  return { data, status };
};

export const LinkedinPostData = async (id, start, count, org_id) => {
  const { data, status } = await axios.get(`${url_python}/lin/feeds?project_id=${id}&start=${start ?? 0}&count=${count ?? 0}&org_id=${org_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const LinkedinPostImage = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/lin/images`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const LinkedinPostVideos = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/lin/videos`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const LinkedinPostDocuments = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/lin/documents`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};


export const LinkedinScheduledPost = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/lin/get-scheduled-media`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const LinkedinDeletePost = async (project_id, post_id, user_id) => {
  const { data, status } = await axios.delete(`${url_python}/lin/feed-post?project_id=${project_id}&post_id=${post_id}&user_id=${user_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const LinkedinScheduledDeletePost = async (id, schedule_id, user_id) => {
  const { data, status } = await axios.delete(`${url_python}/lin/delete-scheduled-job?id=${id}&schedule_id=${schedule_id}&user_id=${user_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const LinkedinUpdateScheduledPost = async (formData) => {
  const { data, status } = await axios.post(`${url_python}/lin/update-scheduled-media`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  });
  return { data, status };
};

export const LinkedinPdfReport = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/lin/export-report`, payload, {
    headers: {
      "Content-Type": "application/json",
    },
    responseType: "blob",
  });
  return { data, status };
};