import { createSlice } from "@reduxjs/toolkit";

const languageSlice = createSlice({
  name: "language",
  initialState: { langMode: "en" },
  reducers: {
    setLangMode: (state, action) => {
      state.langMode = action.payload;
    },
  },
});

export const { setLangMode } = languageSlice.actions;
export default languageSlice.reducer;
