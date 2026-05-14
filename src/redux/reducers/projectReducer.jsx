
import { PROJECT_LIST } from "../constants/actionTypes";

const initialState = {
  projectDataList: [],
}

export default function ProjectListItem(state = initialState, action) {
  switch (action.type) {
    case PROJECT_LIST:
      return {
        projectDataList: action.payload,
      }
    default:
      return state
  }
}
