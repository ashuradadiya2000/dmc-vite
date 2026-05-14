import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

export const organicPaidCompetitiveData = async (formData) => {
  const { data, status } = await instance.post('/competitive-overview', formData);
  return { data, status };
};

export const postOrganicPaidOtherCompetitiveData = async (formData) => {
  const { data, status } = await instance.post('/competitive-other-sections', formData);
  return { data, status };
};

export const postBacklinkData = async (formData) => {
  const { data, status } = await instance.post('/competitive-backlink-data', formData);
  return { data, status };
};
export const postMoreKeywordsData = async (formData) => {
  const { data, status } = await instance.post(
    "/fetch-more-keywords",
    formData
  );
  return { data, status };
};

export const postOrganicPieChartsData = async (formData) => {
  const { data, status } = await instance.post('/traffic-keywords-overview', formData);
  return { data, status };
};

export const postOrganicMapData = async (formData) => {
  const { data, status } = await instance.post('/traffic-by-country', formData);
  return { data, status };
};

export const addCompetitors = async (payload) => {
  const { data, status } = await instance.post('/add-competitors-mannually', payload);
  return { data, status };
};

export const getCompetitiveUserHistory = async (query) => {
  const { data, status } = await instance.get('/get-competitive-user-history');
  return { data, status };
};
export const getCompetitiveReport = async (query) => {
  const { data, status } = await instance.get(
    `/competitive-overview/${query}/report`
  );
  return { data, status };
};

export const postCompetitiverReportData = async (payload) => {
  const { data, status } = await instance.post(
    `/competitive-report/pdf`,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
      },
      responseType: "blob",
    }
  );

  return { data, status };
};
