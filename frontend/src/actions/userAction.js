import {
    LOGIN_REQUEST,
    LOGIN_FAIL,
    LOGIN_SUCCESS,
    REGISTER_USER_REQUEST,
    REGISTER_USER_SUCCESS,
    REGISTER_USER_FAIL,
    LOAD_USER_REQUEST,
    LOAD_USER_SUCCESS,
    LOAD_USER_FAIL,
    CLEAR_ERRORS,
    ALL_USERS_REQUEST,
    ALL_USERS_SUCCESS,
    ALL_USERS_FAIL,
} from "../constants/userConstants";
import userReducer from "../reducers/userReducer";
import axios from "axios";

export const login = (email, password) => async (dispatch) => {
    try {
      dispatch({type:LOGIN_REQUEST });
      console.log(30)
  
      const config = { headers: { "Content-Type": "application/json" } };
  
      const { data } = await axios.post(
        `/api/v1/login`,
        
        { email, password },
        config
      );
      console.log(200)
      dispatch(userReducer.actions.LOGIN_SUCCESS(data));
    } catch (error) {
      dispatch({ type:LOGIN_FAIL, payload: error.response.data.message });
    }
  };

  export const register = (myForm) => async (dispatch) => {
    try {
      dispatch(userReducer.actions.REGISTER_USER_REQUEST() );
      console.log(5)
  
      const config = { headers: { "Content-Type": "multipart/form-data" } };
      
      
      const { data } = await axios.post(`/api/v1/register`, myForm);
      const user=data.user
      console.log(6)
      dispatch(userReducer.actions.REGISTER_USER_SUCCESS(user) );
    } catch (error) {
      dispatch({
        type: REGISTER_USER_FAIL,
        payload: error.response.data.message,
      });
    }
  };

  export const loadUser = () => async (dispatch) => {
    try {
      dispatch({ type: LOAD_USER_REQUEST });
  
      const { data } = await axios.get(`/api/v1/me`);
  
      dispatch({ type: LOAD_USER_SUCCESS, payload: data.user });
    } catch (error) {
      dispatch({ type: LOAD_USER_FAIL, payload: error.response.data.message });
    }
  };
  // get All Users
export const getAllUsers = () => async (dispatch) => {
  try {
    dispatch({ type: ALL_USERS_REQUEST });
    const { data } = await axios.get(`/api/v1/admin/users`);

    dispatch({ type: ALL_USERS_SUCCESS, payload: data.users });
  } catch (error) {
    dispatch({ type: ALL_USERS_FAIL, payload: error.response.data.message });
  }
};

  export const clearErrors = () => async (dispatch) => {
    dispatch({ type: CLEAR_ERRORS });
  };