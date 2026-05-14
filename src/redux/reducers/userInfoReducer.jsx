
import { SAVE_USER_INFO } from "../constants/actionTypes";

const initialState = {
    userInfo: null,
}

export default function userInfo(state = initialState, action) {
    switch (action.type) {
        case SAVE_USER_INFO:
            return {
                ...state,
                userInfo: action.payload,
            }
        default:
            return state
    }
}

