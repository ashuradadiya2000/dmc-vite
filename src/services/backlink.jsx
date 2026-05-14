import axios from 'axios';
import { domainurl, url_python } from '../global';
import { authStorage } from '../helper/auth';
import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

export const BacklinkConnect = async (project_id) => {
  const { data, status } = await axios.get(`${url_python}/seo-backlink/backlink?project_id=${project_id}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};

export const GetSummaryList = async (project_id) => {
  const { data, status } = await axios.get(`${url_python}/seo-backlink/get_summary?project_id=${project_id ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};

export const GetBacklinkDashboardList = async (project_id) => {
  const { data, status } = await axios.get(`${url_python}/seo-backlink/dashboard?project_id=${project_id ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};
export const GetDetailsList = async (payload) => {
  const { data, status } = await axios.post(`${url_python}/seo-backlink/get_details`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};

export const GetAddToxicList = async (add_id, project_id) => {
  const { data, status } = await axios.get(`${url_python}/seo-backlink/toxic?id=${add_id}&project_id=${project_id ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};

export const GetRemoveToxicList = async (remove_id, project_id) => {
  const { data, status } = await axios.delete(`${url_python}/seo-backlink/toxic?id=${remove_id}&project_id=${project_id ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};

export const GetAddDisavowList = async (add_id, project_id) => {
  const { data, status } = await axios.get(`${url_python}/seo-backlink/disavow?id=${add_id}&project_id=${project_id ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};
export const GetDomainAddDisavowList = async (domain, project_id, dr, fs, bc) => {
  const { data, status } = await axios.get(`${url_python}/seo-backlink/disavow?domain=${domain}&project_id=${project_id ?? ''}&dr=${dr ?? ''}&fs=${fs ?? ''}&bc=${bc ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};

export const GetRemoveDisavowList = async (remove_id, project_id) => {
  const { data, status } = await axios.delete(`${url_python}/seo-backlink/disavow?id=${remove_id}&project_id=${project_id ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};
export const GetDomainRemoveDisavowList = async (domain, project_id) => {
  const { data, status } = await axios.delete(`${url_python}/seo-backlink/disavow?domain=${domain}&project_id=${project_id ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }

  });
  return { data, status };
};


export const GetDashboardList = async (payload) => {
  return await axios.post(`${url_python}/seo-backlink/dashboard`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Origin': `${url_python}`,
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
};


export const GetAddLogList = async (payload) => {
  const { data, status } = await axios.post(`https://online.dmcockpit.com/api/p1/seo-backlink/add_logg`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Origin': `${url_python}`,
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};

export const BacklinkList = async (page, per_page) => {
  const { data, status } = await axios.get(`/backlink-project-list?page=${page ?? ''}&per_page=${per_page ?? ''}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + authStorage.authToken,
      'Referer': `${domainurl}`
    }
  });
  return { data, status };
};

export const BacklinkCaptain = async (project_id) => {
  const { data, status } = await instance.get(`/backlink/${project_id}/ai-overview`);
  return { data, status };
};