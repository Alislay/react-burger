import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useRef, useState } from 'react';

import {
  useIngredientTabs,
  useSetIngredientTabs,
} from '@/contexts/ingredient-tabs/ingredient-tabs';
import { useGetIngredientsQuery } from '@/services/ingredient-list/api';

import { BurgerIngredientTab } from '../burger-ingredient-tab/burger-ingredient-tab';
import { BurgerIngredientTabs } from '../burger-ingredient-tabs/burger-ingredient-tabs';
import IngredientsSection from '../ingredients-section/ingredients-section';

import styles from './burger-ingredients.module.css';

export const BurgerIngredients = ({ selectedIngredients }) => {
  const { isLoading, error, data: ingredients } = useGetIngredientsQuery();

  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const activeTab = useIngredientTabs();
  const setActiveTab = useSetIngredientTabs();
  const bunTabRef = useRef(undefined);
  const mainTabRef = useRef(undefined);
  const sauceTabRef = useRef(undefined);

  function handleTabChange(element) {
    setIsAutoScrolling(true);
    element.current.scrollIntoView({ behavior: 'smooth' }).then(() => {
      setIsAutoScrolling(false);
    });
  }

  const handleScroll = (event) => {
    if (isAutoScrolling) {
      return;
    }
    const containerRect = event.target.getBoundingClientRect();
    let activeTabRefIndex = -1;
    let currentMinDistance = Number.MAX_VALUE;
    let currentMinDistIndex = -1;
    let currentTabRef = null;

    for (const tabRef of [bunTabRef, mainTabRef, sauceTabRef]) {
      activeTabRefIndex++;

      const element = tabRef.current;
      const tabRect = element.getBoundingClientRect();

      const distTop = Math.abs(containerRect.top - tabRect.top);
      if (distTop < currentMinDistance) {
        currentMinDistance = distTop;
        currentTabRef = tabRef;
        currentMinDistIndex = activeTabRefIndex;
      }
    }

    if (currentTabRef) {
      if (activeTab !== currentMinDistIndex) {
        setActiveTab(currentMinDistIndex);
      }
    }
  };
  return (
    <section className={styles.burger_ingredients}>
      <BurgerIngredientTabs>
        <BurgerIngredientTab
          tabIndex={0}
          tabName={'Булки'}
          tabValue={'bun'}
          tabRef={bunTabRef}
          onClick={handleTabChange}
        />
        <BurgerIngredientTab
          tabIndex={1}
          tabName={'Начинки'}
          tabValue={'main'}
          tabRef={mainTabRef}
          onClick={handleTabChange}
        />
        <BurgerIngredientTab
          tabIndex={2}
          tabName={'Соусы'}
          tabValue={'sauce'}
          tabRef={sauceTabRef}
          onClick={handleTabChange}
        />
      </BurgerIngredientTabs>
      <section className="scrollable custom-scroll" onScroll={handleScroll}>
        {error && <p>{error.error}</p>}
        {isLoading && <Preloader />}
        {ingredients && (
          <>
            <IngredientsSection
              ref={bunTabRef}
              sectionName={'Булки'}
              ingredients={ingredients.filter((item) => item.type === 'bun')}
              selectedIngredients={selectedIngredients}
            />
            <IngredientsSection
              ref={mainTabRef}
              sectionName={'Начинки'}
              ingredients={ingredients.filter((item) => item.type === 'main')}
              selectedIngredients={selectedIngredients}
            />
            <IngredientsSection
              ref={sauceTabRef}
              sectionName={'Соусы'}
              ingredients={ingredients.filter((item) => item.type === 'sauce')}
              selectedIngredients={selectedIngredients}
            />
          </>
        )}
      </section>
    </section>
  );
};
