import { getCookie, setCookie, eraseCookie, setCookieRecheck } from './cookies';
class AuthStorage {

  get authToken() {
    return getCookie(import.meta.env.VITE_APP_ACCESS_TOKEN_KEY);
  }

  getProjectId(id) {
    return getCookie(id);
  }

  setAuthDetails = (accessToken) => {
    setCookie(import.meta.env.VITE_APP_ACCESS_TOKEN_KEY, accessToken, 30);
  };

  setProjectId = (Id, Name) => {
    setCookieRecheck(Id, Name, 1);
  };

  deleteAuthDetails = () => {
    eraseCookie(import.meta.env.VITE_APP_ACCESS_TOKEN_KEY);
  };
}

export const authStorage = new AuthStorage();
