import { createSlice } from "@reduxjs/toolkit";

const alertSlice = createSlice({
  name: "alert",
  initialState: null,
  reducers: {
    setAlertProps: (_, action) => action.payload,
  },
});

export const { setAlertProps } = alertSlice.actions;
export default alertSlice.reducer;
