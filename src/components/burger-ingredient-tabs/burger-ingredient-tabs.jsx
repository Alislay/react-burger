import styles from './burger-ingredient-tabs.module.css';

export function BurgerIngredientTabs({ children }) {
  return (
    <nav>
      <ul className={styles.menu}>{children}</ul>
    </nav>
  );
}
