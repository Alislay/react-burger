import { Counter } from '@krgaa/react-developer-burger-ui-components';

import Price from '../price/price';

import styles from './ingredient.module.css';

export default function Ingredient(props) {
  return (
    <div className={styles.ingredient} onClick={props.onClick}>
      <img src={props.image} alt={props.name} />
      {props.count > 0 && <Counter count={props.count} size="default" />}
      <Price value={props.price} />
      <p className={styles.item_name}>{props.name}</p>
    </div>
  );
}
