import { useState } from 'react';

import { IngredientTabsContext, IngredientTabsSetterContext } from './ingredient-tabs';

export function IngredientTabsProvider({ children }) {
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    <IngredientTabsContext value={selectedTab}>
      <IngredientTabsSetterContext value={setSelectedTab}>
        {children}
      </IngredientTabsSetterContext>
    </IngredientTabsContext>
  );
}
