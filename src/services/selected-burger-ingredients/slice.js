import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  bun: null,
  ingredients: [],
};

export const selectedBurgerIngredientsSlice = createSlice({
  name: 'selected-burger-ingredients',
  initialState: initialState,
});
