import { createSlice } from "@reduxjs/toolkit";

export const appSlice = createSlice({
  name: "app",
  initialState: {
    themeMode: "light" as ThemeMode,
    login: true,
  },
  selectors: {
    selectThemeMode: (state) => state.themeMode,
    selectLogin: (state) => state.login,
  },
  reducers: (create) => ({
    changeThemeModeAC: create.reducer<{ themeMode: ThemeMode }>(
      (state, action) => {
        state.themeMode = action.payload.themeMode;
      },
    ),
    changeLogicLoginUserAC: create.reducer<{ login: true | false }>(
      (state, action) => {
        state.login = action.payload.login;
      },
    ),
  }),
});

export const { selectThemeMode, selectLogin } = appSlice.selectors;
export const { changeThemeModeAC, changeLogicLoginUserAC } = appSlice.actions;
export const appReducer = appSlice.reducer;

export type ThemeMode = "dark" | "light";
