
import { USER_TYPE } from "../constants/actionTypes";

const initialState = {
  userTypeInfo: null,
}

export default function userTypeInfo(state = initialState, action) {
  switch (action.type) {
    case USER_TYPE:
      return {
        userTypeInfo: action.payload,
      }
    default:
      return state
  }
}
