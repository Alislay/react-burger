import Ingredient from '../ingredient/ingredient';

import style from './ingredients-section.module.css';

export default function IngredientsSection({
  ref,
  sectionName,
  ingredients,
  selectedIngredients,
}) {
  return (
    <section ref={ref}>
      <h2>{sectionName}</h2>
      <div className={style.ingredient_box}>
        {ingredients.map((elem) => {
          const selectedCount = selectedIngredients.filter(
            (x) => x._id === elem._id
          ).length;
          return <Ingredient key={elem._id} ingredient={elem} count={selectedCount} />;
        })}
      </div>
    </section>
  );
}
