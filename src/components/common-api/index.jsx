import { GetAddLogList } from '../../services/backlink';
import axios from 'axios';
import { errorToast } from '../../helper';

const DisconnectApi = async (id, pageName) => {
  try {
    const { data, status } = await axios.get('https://ipapi.co/json/');
    if (status === 200) {
      await handleLogDestroy(id, pageName, data);
    }
  } catch (error) {

  }
};
const handleLogDestroy = async (id, pageName, locationData) => {
  try {
    const payload = {
      project_id: atob(id),
      page_name: pageName,
      location_data: locationData
    }
    const { data, status } = await GetAddLogList(payload);
    if (status === 200) {
    }
  } catch (error) {
    errorToast(error);
  }
};

export default DisconnectApi;