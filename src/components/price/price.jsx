import { CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';

import styles from './price.module.css';

export default function Price(props) {
  return (
    <div className={styles.price_tag}>
      <span className={`text text_type_digits-default p-3 ${props.extraClass}`}>
        {props.value}
      </span>
      <CurrencyIcon />
    </div>
  );
}
