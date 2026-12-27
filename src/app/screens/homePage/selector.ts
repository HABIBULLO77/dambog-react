import { createSelector } from "@reduxjs/toolkit";
import { AppRootState, HomePageState } from "../../../lib/types/screen";

const selectHomePage = (state: AppRootState) => state.homePage;
export const retrievePopularProducts = createSelector(
  selectHomePage,
  (homePage: HomePageState) => homePage.popularProducts
);

export const retrieveNewProducts = createSelector(
  selectHomePage,
  (homePage: HomePageState) => homePage.newProducts
);

export const retrieveTopUsers = createSelector(
  selectHomePage,
  (homePage: HomePageState) => homePage.topUsers
);
