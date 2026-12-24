import { createContext, useContext } from 'react';

export const IngredientTabsContext = createContext();
export const IngredientTabsSetterContext = createContext();

export const useIngredientTabs = () => useContext(IngredientTabsContext);
export const useSetIngredientTabs = () => useContext(IngredientTabsSetterContext);
