import axios from 'axios';
import { url_python } from '../global';

export const YoutubeConnect = async (user_id, page_name) => {
  const { data, status } = await axios.get(`${url_python}/yt/authenticate?user_id=${user_id}&page_name=${page_name}
`, {
    headers: {
      'Content-Type': 'application/json',
      'Origin': `${url_python}`,
    }
  });
  return { data, status };
};

export const YoutubeCallbackUrl = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/yt/callback`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};


export const YoutubeAccountsList = async (id) => {
  const { data, status } = await axios.get(`${url_python}/yt/details?project_id=${id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const YoutubeDashboardAccountsList = async (id, controller) => {
  const { data, status } = await axios.get(`${url_python}/yt/details?project_id=${id}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  }, { signal: controller.signal });
  return { data, status };
};


export const YoutubeMetricsData = async (id, start_date, end_date, tab_name) => {
  const { data, status } = await axios.get(`${url_python}/yt/metrics?project_id=${id}&start_date=${start_date ?? ''}&end_date=${end_date ?? ''}&tab=${tab_name ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const YoutubeDashboardMetricsData = async (id, start_date, end_date, tab_name, controller) => {
  const { data, status } = await axios.get(`${url_python}/yt/metrics?project_id=${id}&start_date=${start_date ?? ''}&end_date=${end_date ?? ''}&tab=${tab_name ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  }, { signal: controller.signal });
  return { data, status };
};

export const YoutubeTopContent = async (id, start_date, end_date, tab_name, max_results) => {
  const { data, status } = await axios.get(`${url_python}/yt/top-content?project_id=${id}&start_date=${start_date ?? ''}&end_date=${end_date ?? ''}&tab=${tab_name ?? ''}&max_results=${max_results ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const YoutubeViewSource = async (id, start_date, end_date, tab_name, seleted_name) => {
  const { data, status } = await axios.get(`${url_python}/yt/view-source?project_id=${id}&start_date=${start_date ?? ''}&end_date=${end_date ?? ''}&tab=${tab_name ?? ''}&menu=${seleted_name ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const YoutubePlaylist = async (id, start_date, end_date) => {
  const { data, status } = await axios.get(`${url_python}/yt/playlist?project_id=${id}&start_date=${start_date ?? ''}&end_date=${end_date ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const YoutubeLocation = async (id, start_date, end_date) => {
  const { data, status } = await axios.get(`${url_python}/yt/city-country?project_id=${id}&start_date=${start_date ?? ''}&end_date=${end_date ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const YoutubeAgeGender = async (id, start_date, end_date) => {
  const { data, status } = await axios.get(`${url_python}/yt/age-gender?project_id=${id}&start_date=${start_date ?? ''}&end_date=${end_date ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const YoutubeWatchTime = async (id, start_date, end_date) => {
  const { data, status } = await axios.get(`${url_python}/yt/watch-time?project_id=${id}&start_date=${start_date ?? ''}&end_date=${end_date ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};