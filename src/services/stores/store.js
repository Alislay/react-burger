import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { ingredientDetailsSlice } from '../ingredient-details/slice';
import { ingredientsApi } from '../ingredient-list/api';
import { ordersApi } from '../orders/api';

const rootReducer = combineSlices(ingredientsApi, ordersApi, ingredientDetailsSlice);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware()
      .concat(ingredientsApi.middleware)
      .concat(ordersApi.middleware);
  },
});
