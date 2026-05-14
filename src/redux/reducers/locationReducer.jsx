
import { SAVE_LOCATION_INFO } from "../constants/actionTypes";

const initialState = {
   selectLocation: null,
}

export default function CountryloationInfo(state = initialState, action) {
   switch (action.type) {
      case SAVE_LOCATION_INFO:
         return {
            selectLocation: action.payload.selectLocation,
         }
      default:
         return state
   }
}

