
import { SAVE_LOGIN, LOGIN_ERROR, CLEAR_LOGIN, DEMO_LOGIN } from "../constants/actionTypes";

const initialState = {
  token: null,
  islogged: false,
  errorLogin: undefined,
  userPermissions: [],
  redirectPId: null,
  role: null
}

export default function user(state = initialState, action) {
  switch (action.type) {
    case SAVE_LOGIN:
      return {
        ...state,
        token: action.token,
        islogged: true,
        userPermissions: action.userPermissions,
        role: action.role,
        errorLogin: undefined,
        redirectPId: action.redirectPId,
        demo: false
      }
    case LOGIN_ERROR:
      return {
        ...state,
        token: null,
        islogged: false,
        redirectPId: null,
        demo: false,
        errorLogin: action.data,
      }
    case DEMO_LOGIN:
      return {
        ...state,
        token: null,
        redirectPId: null,
        islogged: false,
        errorLogin: action.data,
        demo: action.payload.demo
      }

    case CLEAR_LOGIN:
      return {
        ...state,
        token: null,
        redirectPId: null,
        islogged: false,
        errorLogin: undefined,
        demo: false
      }
    default:
      return state
  }
}

