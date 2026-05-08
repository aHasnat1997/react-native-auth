import { createSlice } from "@reduxjs/toolkit";

const regionSlice = createSlice({
  name: "region",
  initialState: { selectedCountry: "sa", selectedCurrency: "SAR" },
  reducers: {
    setSelectedCountry: (state, action) => {
      state.selectedCountry = action.payload;
    },
    setSelectedCurrency: (state, action) => {
      state.selectedCurrency = action.payload;
    },
  },
});

export const { setSelectedCountry, setSelectedCurrency } = regionSlice.actions;
export default regionSlice.reducer;
