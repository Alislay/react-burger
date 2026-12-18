import { Button } from '@krgaa/react-developer-burger-ui-components';
import { clsx } from 'clsx';

import ConstructorElementWrap from '../constructor-element-wrap/constructor-element-wrap';
import ConstructorList from '../constructor-list/constructor-list';
import Price from '../price/price';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = ({
  ingredients,
  onIngredientDeleted,
  onPlaceOrderClicked,
}) => {
  const bun = ingredients.find((x) => x.type === 'bun');
  const fillings = ingredients.filter((x) => x.type !== 'bun');

  const summaryPrice = ingredients.reduce((sum, item) => {
    return sum + item.price;
  }, 0);

  return (
    <section className={styles.burger_constructor}>
      {ingredients && ingredients.length > 0 && (
        <>
          <ConstructorElementWrap
            ingredient={{ ...bun, name: `${bun.name} (верх)`, isLocked: true }}
            type="top"
          />
          <ConstructorList
            ingredientsList={fillings}
            onIngredientDeleted={onIngredientDeleted}
          />
          <ConstructorElementWrap
            ingredient={{ ...bun, name: `${bun.name} (низ)`, isLocked: true }}
            type="bottom"
          />
        </>
      )}
      <div className={clsx(styles.flex_horizontal, 'pt-2')}>
        <Price value={summaryPrice} extraClass="text_type_digits-medium pr-5" />
        <Button
          size="medium"
          type="primary"
          extraClass="ml-5 mr-2"
          onClick={onPlaceOrderClicked}
        >
          Оформить заказ
        </Button>
      </div>
    </section>
  );
};
