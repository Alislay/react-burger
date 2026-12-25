import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { ingredientDetailsSlice } from '../ingredient-details/slice';
import { ingredientsApi } from '../ingredient-list/api';

const rootReducer = combineSlices(ingredientsApi, ingredientDetailsSlice);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(ingredientsApi.middleware);
  },
});
