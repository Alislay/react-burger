import Ingredient from '../ingredient/ingredient';

import style from './ingredients-section.module.css';

export default function IngredientsSection({
  ref,
  sectionName,
  ingredients,
  selectedIngredients,
  onIngredientClick,
  onTextClick,
}) {
  return (
    <>
      <h2 ref={ref}>{sectionName}</h2>
      <div className={style.ingredient_box}>
        {ingredients.map((elem) => {
          const selectedCount = selectedIngredients.filter(
            (x) => x._id === elem._id
          ).length;
          return (
            <Ingredient
              key={elem._id}
              name={elem.name}
              price={elem.price}
              image={elem.image}
              count={selectedCount}
              onClick={() => onIngredientClick(elem)}
              onTextClick={() => onTextClick(elem)}
            />
          );
        })}
      </div>
    </>
  );
}
