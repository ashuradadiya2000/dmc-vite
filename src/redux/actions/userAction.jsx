import { DESTROY_SESSION } from '../constants/actionTypes';

export const clearLoginData = () => {
  return (dispatch) => {
    dispatch({ type: DESTROY_SESSION });
  };
};
