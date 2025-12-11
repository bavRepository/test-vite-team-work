import { createSlice } from "@reduxjs/toolkit";

export const appSlice = createSlice({
  name: "app",
  initialState: {
    themeMode: "light" as ThemeMode,
    login: true,
    tab1: false
  },
  selectors: {
    selectThemeMode: (state) => state.themeMode,
    selectLogin: (state) => state.login,
    selectTab1: (state) => state.tab1,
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
    changeLogicTab1UserAC: create.reducer<{ tab1: true | false }>(
        (state, action) => {
          state.login = action.payload.tab1;
        },
    ),
  }),
});

export const { selectThemeMode, selectLogin, selectTab1 } = appSlice.selectors;
export const { changeThemeModeAC, changeLogicLoginUserAC, changeLogicTab1UserAC } = appSlice.actions;
export const appReducer = appSlice.reducer;

export type ThemeMode = "dark" | "light";
