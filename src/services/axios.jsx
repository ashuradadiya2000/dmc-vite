import axios from 'axios';
import { authStorage } from '../helper/auth';
import { url } from '../global';
export class httpService {
  axiosInstance;

  constructor() {
    this.init();
  }

  init() {
    axios.defaults.baseURL = url;
    this.axiosInstance = axios.create();
    this.registerRequestInterceptor();
    this.registerResponseInterceptor();
  }

  getServiceInstance() {
    return this.axiosInstance;
  }

  registerRequestInterceptor() {
    this.axiosInstance.interceptors.request.use(
      (config) => {
        const tokenStr = 'Bearer ' + authStorage.authToken;
        if (tokenStr) {
          config.headers['Authorization'] = tokenStr;
        }
        return config;
      },
      (error) => {
        Promise.reject(error);
      }
    );
  }

  registerResponseInterceptor() {
    this.axiosInstance.interceptors.response.use(
      (response) => {
        return response;
      },
      async (error) => {
        if (error?.response?.status === 401) {
          try {
            localStorage.clear();
            setTimeout(() => {
              window.location.assign(window.location.origin);
            }, 1000);
          } catch (e) { }
        }
        return Promise.reject(error);
      }
    );
  }
}

export const authHttpService = axios.create({
  baseURL: url,
});
