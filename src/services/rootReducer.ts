import { combineSlices } from '@reduxjs/toolkit';

import constructorSlice from './slices/constructor-slice.ts';
import ingredientsSlice from './slices/ingredient-slice.ts';
import orderSlice from './slices/order-slice.ts';
import userReducer from './slices/user-slice.ts';
import feedSlice from './slices/feed-slice.ts';

export const RootReducer = combineSlices({
  ingredients: ingredientsSlice,
  user: userReducer,
  order: orderSlice,
  constructorBurger: constructorSlice,
  feed: feedSlice,
});