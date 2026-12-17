import { Preloader, Tab } from '@krgaa/react-developer-burger-ui-components';
import { useRef, useState } from 'react';

import IngredientsSection from '../ingredients-section/ingredients-section';

import styles from './burger-ingredients.module.css';

export const BurgerIngredients = ({
  ingredients,
  selectedIngredients,
  onIngredientSelected,
  onTextClick,
  isLoading,
}) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const bunTabRef = useRef(undefined);
  const mainTabRef = useRef(undefined);
  const sauceTabRef = useRef(undefined);

  function handleIngredientClick(ingredient) {
    onIngredientSelected(ingredient);
  }

  function handleTabChange(element, activeTabIndex) {
    element.scrollIntoView({ behavior: 'smooth' });
    setActiveTabIndex(activeTabIndex);
  }

  return (
    <section className={styles.burger_ingredients}>
      <nav>
        <ul className={styles.menu}>
          <Tab
            value="bun"
            active={activeTabIndex === 0}
            onClick={() => handleTabChange(bunTabRef.current, 0)}
          >
            Булки
          </Tab>
          <Tab
            value="main"
            active={activeTabIndex === 1}
            onClick={() => handleTabChange(mainTabRef.current, 1)}
          >
            Начинки
          </Tab>
          <Tab
            value="sauce"
            active={activeTabIndex === 2}
            onClick={() => handleTabChange(sauceTabRef.current, 2)}
          >
            Соусы
          </Tab>
        </ul>
      </nav>
      <section className="scrollable custom-scroll">
        {isLoading && <Preloader />}
        {ingredients && (
          <>
            <IngredientsSection
              ref={bunTabRef}
              sectionName={'Булки'}
              ingredients={ingredients.filter((item) => item.type === 'bun')}
              selectedIngredients={selectedIngredients}
              onIngredientClick={handleIngredientClick}
              onTextClick={onTextClick}
            />
            <IngredientsSection
              ref={mainTabRef}
              sectionName={'Начинки'}
              ingredients={ingredients.filter((item) => item.type === 'main')}
              selectedIngredients={selectedIngredients}
              onIngredientClick={handleIngredientClick}
              onTextClick={onTextClick}
            />
            <IngredientsSection
              ref={sauceTabRef}
              sectionName={'Соусы'}
              ingredients={ingredients.filter((item) => item.type === 'sauce')}
              selectedIngredients={selectedIngredients}
              onIngredientClick={handleIngredientClick}
              onTextClick={onTextClick}
            />
          </>
        )}
      </section>
    </section>
  );
};
