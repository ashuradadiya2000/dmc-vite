import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

export const getCompetitiveFailedApis = async () => {
  const { data, status } = await instance.get('/competitive-failed-apis');
  return { data, status };
};