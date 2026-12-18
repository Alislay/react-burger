import clsx from 'clsx';

import styles from './ingredient-details.module.css';

export default function IngredientDetails({ ingredient }) {
  return (
    <>
      <img src={ingredient.image} alt={ingredient.name} />
      <h3 className="text text_type_main-default pb-3">{ingredient.name}</h3>
      <div className="nutrition_block m-4">
        <ul className={clsx(styles.ingredient_list_container)}>
          <li>
            <p className=" text text_type_main-small text_color_inactive">
              Калории, ккал
            </p>
            <p className="text text_type_digits-small text_color_inactive">
              {ingredient.calories}
            </p>
          </li>
          <li>
            <p className=" text text_type_main-small text_color_inactive">Белки, г</p>
            <p className=" text text_type_digits-small text_color_inactive">
              {ingredient.proteins}
            </p>
          </li>
          <li>
            <p className=" text text_type_main-small text_color_inactive">Жиры, г</p>
            <p className="text text_type_digits-small text_color_inactive">
              {ingredient.fat}
            </p>
          </li>
          <li>
            <p className=" text text_type_main-small text_color_inactive">Углеводы</p>
            <p className=" text text_type_digits-small text_color_inactive">
              {ingredient.carbohydrates}
            </p>
          </li>
        </ul>
      </div>
    </>
  );
}
