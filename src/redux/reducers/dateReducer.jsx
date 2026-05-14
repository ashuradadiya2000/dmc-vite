
import { SAVE_DATE_INFO } from "../constants/actionTypes";

const initialState = {
    start: null,
    end: null,
    custom: false,
    customlist: [],
    selected: false
}

export default function DateRange(state = initialState, action) {
    switch (action.type) {
        case SAVE_DATE_INFO:
            return {
                start: action.payload.start,
                end: action.payload.end,
                custom: action.payload?.custom ?? false,
                selected: action.payload?.selected ?? false,
                customlist: action.payload?.customlist ?? [],
            }
        default:
            return state
    }
}

