import axios from 'axios';
import { url_ads, domainurl } from '../global';

export const GoogleConnectLogin = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/auth/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Origin': `${domainurl}`,
      'Referer': `${domainurl}`,
    }
  });
  return { data, status };
};

export const LookupRefreshToken = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/lookup-refreshtoken/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GoogleConnect = async (user_id, page_name) => {
  const { data, status } = await axios.get(`${url_ads}/api/p1/google_ads/connect/?user_id=${user_id}&page_name=${page_name}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'mytoken'
    }
  });
  return { data, status };
};

export const GetToken = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-token/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GetAccounts = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-accounts/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};
export const GetAccountsName = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-account/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

// export const GetCampaignsList = async (payload) => {
//   const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/link-accounts/`,payload, {
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': 'mytoken'
//     }
//   });
//   return { data, status };
// };

export const GetCampaignsList = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-campaigns/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GetChangeHistory = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-change-history/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GetCampaignsGraph = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-campaigns-graph/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GetKeywordList = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-all-keywords/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GetLocation = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-locations/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GetDevices = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-devices/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GetOptimizationScore = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-optimization-score/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GetBudgetRecommendation = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/get-budget-recommendation/`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': "Token " + payload?.mytoken
    }
  });
  return { data, status };
};

export const GadsMetrics = async (payload) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/overview-dashboard/`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
  return { data, status };
};

export const GadsOverview = async (payload, controller) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/overview-dashboard/`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  }, { signal: controller.signal });
  return { data, status };
};

export const GadsMainOverview = async (payload, controller) => {
  const { data, status } = await axios.post(`${url_ads}/api/p1/google_ads/overview-dashboard/`, payload, {
    headers: {
      'Content-Type': 'application/json',
    }
  }, { signal: controller.signal });
  return { data, status };
};
