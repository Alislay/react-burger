import { Counter } from '@krgaa/react-developer-burger-ui-components';
import { useDispatch } from 'react-redux';

import { showIngredientDetails } from '@/services/ingredient-details/slice';

import Price from '../price/price';

import styles from './ingredient.module.css';

export default function Ingredient({ count, ingredient }) {
  const dispatch = useDispatch();

  const handleIngredientClick = () => {
    dispatch(showIngredientDetails(ingredient));
  };

  return (
    <div className={styles.ingredient} onClick={handleIngredientClick}>
      <img src={ingredient.image} alt={ingredient.name} />
      {count > 0 && <Counter count={count} size="default" />}
      <Price value={ingredient.price} />
      <p className={styles.item_name}>{ingredient.name}</p>
    </div>
  );
}
