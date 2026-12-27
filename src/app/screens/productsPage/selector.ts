import { createSelector } from "@reduxjs/toolkit";
import { AppRootState, ProductsPageState } from "../../../lib/types/screen";

const selectProductsPage = (state: AppRootState) => state.productsPage;

export const retrieveShop = createSelector(
  selectProductsPage,
  (productsPage: ProductsPageState) => productsPage.shop
);

export const retrieveChosenProduct = createSelector(
  selectProductsPage,
  (productsPage: ProductsPageState) => productsPage.chosenProduct
);

export const retrieveProducts = createSelector(
  selectProductsPage,
  (productsPage: ProductsPageState) => productsPage.products
);
