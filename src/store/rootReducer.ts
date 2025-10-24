import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  // Add more reducers as you create them:
  // cart: cartReducer,
  // order: orderReducer,
  // ui: uiReducer,
});

export default rootReducer;

