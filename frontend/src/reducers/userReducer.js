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
import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  user: {},
  loading: false,
  isAuthenticated: false,
  users:[],
};

  export const userReducer = createSlice({
  name: 'user',
  initialState,
  reducers: {
    LOGIN_REQUEST(state) {
      state.loading = true;
      state.isAuthenticated = false;
    },
    LOGIN_SUCCESS(state, action){
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
    },
    LOGIN_FAIL(state, action) {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.error=action.payload;
    },
    REGISTER_USER_REQUEST(state) {
      state.loading = true;
      state.isAuthenticated = false;
    },
    REGISTER_USER_SUCCESS(state, action) {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    REGISTER_USER_FAIL(state, action) {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.error=action.payload;
    },
    LOAD_USER_REQUEST(state) {
      state.loading = true;
      state.isAuthenticated = false;
    },
    LOAD_USER_SUCCESS(state, action) {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    LOAD_USER_FAIL(state, action) {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.error=action.payload;
    },
    ALL_USERS_REQUEST(state){
      state.loading=true
    },
    ALL_USERS_SUCCESS(state,action){
      state.loading=false;
      state.users=action.payload;
    },
    ALL_USERS_FAIL(state,action){
      state.loading=false;
      state.error=action.payload;
    },
    CLEAR_ERRORS(state,action) {
      state.error = null;
    }
  },
    
});

export {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAIL,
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
};
export default userReducer