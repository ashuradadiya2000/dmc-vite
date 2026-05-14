
import { IP_LOCATION } from "../constants/actionTypes";

const initialState = {
  ipLocationInfo: null,
}

export default function ipLocationInfo(state = initialState, action) {
  switch (action.type) {
    case IP_LOCATION:
      return {
        ipLocationInfo: action.payload,
      }
    default:
      return state
  }
}
