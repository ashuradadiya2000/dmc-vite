
import { WP_CHAT } from "../constants/actionTypes";

const initialState = {
  wpChatDataList: [],
}

export default function WpChatItemList(state = initialState, action) {
  switch (action.type) {
    case WP_CHAT:
      return {
        wpChatDataList: action.payload,
      }
    default:
      return state
  }
}