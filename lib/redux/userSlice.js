import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: null,
  reducers: {
    loginUser: (_, action) => action.payload,
    logoutUser: () => null,
  },
});

export const { loginUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
