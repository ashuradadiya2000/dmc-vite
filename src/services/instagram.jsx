import axios from 'axios';
import { url_python } from '../global';

export const InstaConnect = async (user_id, page_name) => {
  const { data, status } = await axios.get(`${url_python}/insta/authenticate?user_id=${user_id}&page_name=${page_name}
`, {
    headers: {
      'Content-Type': 'application/json',
      'Origin': `${url_python}`,
      // 'Authorization': ''
    }
  });
  return { data, status };
};
export const InstaCallbackUrl = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/callback`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaAccountsList = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/get-accounts`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaInsightPages = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/get-acc-detail`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaInteractions = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/get-acc-insights-interactions`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaLocation = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/get-acc-insights-agcc`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};
export const InstaPostData = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/get-acc-post`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaStoryData = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/get-acc-story`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};


export const InstaTaggedPost = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/get-acc-tagged-post`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaSchedulePostData = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/get-scheduled-media`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaUpdateScheduledPost = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/update-scheduled-media`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaScheduledDeletePost = async (id, schedule_id, user_id) => {
  const { data, status } = await axios.delete(`${url_python}/insta/delete-scheduled-job?id=${id}&schedule_id=${schedule_id}&user_id=${user_id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};


export const InstaCreateComment = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/create-comment`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaDeleteComment = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/delete-comment`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaRepliesComment = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/create-comment-replies`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaOverviewDashboard = async (payload, controller) => {
  const { data, status } = await axios.post(`${url_python}/insta/sm-overview-dashboard`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  }, { signal: controller.signal });
  return { data, status };
};

export const InstaMetrics = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/sm-overview-dashboard`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const InstaPdfReport = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/insta/export-report`, payload, {
    headers: {
      "Content-Type": "application/json",
    },
    responseType: "blob",
  });
  return { data, status };
};