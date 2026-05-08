import { configureStore } from "@reduxjs/toolkit";
import alertReducer from "./alertSlice";
import userReducer from "./userSlice";
import regionReducer from "./regionSlice";
import languageReducer from "./languageSlice";
import themeReducer from "./themeSlice";

export const store = configureStore({
  reducer: {
    alert: alertReducer,
    user: userReducer,
    region: regionReducer,
    language: languageReducer,
    theme: themeReducer,
  },
});
