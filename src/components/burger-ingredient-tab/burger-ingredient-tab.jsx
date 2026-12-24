import { Tab } from '@krgaa/react-developer-burger-ui-components';

import {
  useIngredientTabs,
  useSetIngredientTabs,
} from '@/contexts/ingredient-tabs/ingredient-tabs';

export function BurgerIngredientTab({ tabIndex, tabName, tabValue, tabRef, onClick }) {
  const currentTabIndex = useIngredientTabs();
  const setCurrentTabIndex = useSetIngredientTabs();

  const handleTabClick = () => {
    setCurrentTabIndex(tabIndex);
    onClick(tabRef, tabIndex);
  };

  return (
    <Tab value={tabValue} active={tabIndex === currentTabIndex} onClick={handleTabClick}>
      {tabName}
    </Tab>
  );
}
