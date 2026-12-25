import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedIngredient: null,
};

export const ingredientDetailsSlice = createSlice({
  name: 'ingredient-details',
  initialState: initialState,
  reducers: {
    showIngredientDetails: (state, action) => {
      state.selectedIngredient = action.payload;
    },
    hideIngredientDetails: (state) => {
      state.selectedIngredient = null;
    },
  },
  selectors: {
    getSelectedIngredientDetails: (state) => state.selectedIngredient,
  },
});

export const { showIngredientDetails, hideIngredientDetails } =
  ingredientDetailsSlice.actions;

export const { getSelectedIngredientDetails } = ingredientDetailsSlice.selectors;
