import ConstructorElementWrap from '../constructor-element-wrap/constructor-element-wrap';

import styles from './constructor-list.module.css';

export default function ConstructorList({ ingredientsList, onIngredientDeleted }) {
  function handleDelete(ingredient) {
    onIngredientDeleted(ingredient);
  }

  return (
    <div className="scrollable custom-scroll">
      <ul className={styles.ingridient_list}>
        {ingredientsList.map((elem) => {
          return (
            <ConstructorElementWrap
              key={elem.fillingId}
              ingredient={elem}
              handleDelete={() => handleDelete(elem)}
            />
          );
        })}
      </ul>
    </div>
  );
}
