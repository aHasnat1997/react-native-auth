const lightTheme = {
  dark: false,
  fontColor: "#1a1a1a",
  BG_COLOR: "#ffffff",
  prymaryBackgroundColor: "#ffffff",
  pageBreaker: "#f0f0f0",
  mobileBorder: "#e0e0e0",
};

const darkTheme = {
  dark: true,
  fontColor: "#f0f0f0",
  BG_COLOR: "#1a1a1a",
  prymaryBackgroundColor: "#2a2a2a",
  pageBreaker: "#333333",
  mobileBorder: "#444444",
};

export const getThemeProps = (themeMode) =>
  themeMode === "dark" ? darkTheme : lightTheme;
