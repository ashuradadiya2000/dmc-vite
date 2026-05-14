
import { INQUIRY_STATUS_LIST } from "../constants/actionTypes";

const initialState = {
  statusList: [],
}

export default function InquiryStatusList(state = initialState, action) {
  switch (action.type) {
    case INQUIRY_STATUS_LIST:
      return {
        statusList: action.payload,
      }
    default:
      return state
  }
}

