import { combineReducers } from 'redux';
import { DESTROY_SESSION } from '../constants/actionTypes';
import user from './userReducer';
import userInfo from './userInfoReducer';
import DateRange from './dateReducer';
import CountryloationInfo from './locationReducer';
import InquiryStatusList from './inquiryStatusReducer';
import ProjectListItem from './projectReducer';
import WpChatItemList from './wpChatReducer';
import userTypeInfo from './userTypeReducer';
import ipLocationInfo from './ipReducer';
import reportDataList from './reportReducer';

const appReducer = combineReducers({
  user,
  userInfo,
  dateRange: DateRange,
  location: CountryloationInfo,
  inquiryStatusList: InquiryStatusList,
  projectListItem: ProjectListItem,
  wpChatItemList: WpChatItemList,
  userTypeInfo,
  ipLocationInfo,
  reportDataList,
});

export const rootReducer = (state, action) => {
  if (action.type === DESTROY_SESSION) state = undefined;
  return appReducer(state, action);
};
