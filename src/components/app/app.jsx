import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { IngredientTabsProvider } from '@/contexts/ingredient-tabs/provider';
import {
  getSelectedIngredientDetails,
  hideIngredientDetails,
} from '@/services/ingredient-details/slice';
import { useGetIngredientsQuery } from '@/services/ingredient-list/api';
import { orderInfo } from '@/utils/order-details-mock';
import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';

import IngredientDetails from '../ingredient-details/ingredient-details';
import { Modal } from '../modal/modal';
import OrderDetails from '../order-details/order-details';

import styles from './app.module.css';

export const App = () => {
  const dispatch = useDispatch();
  const { isLoading, error, data } = useGetIngredientsQuery();

  const selectedIngredient = useSelector(getSelectedIngredientDetails);

  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [activeModal, setActiveModal] = useState(null);

  function handleCloseModal() {
    setActiveModal(null);
  }

  function copyIngredient(ingredient) {
    return { ...ingredient, fillingId: crypto.randomUUID() };
  }

  // Заготовка - функция для добавления ингредиента в конструктор
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  function onIngredientSelected(ingredient) {
    if (ingredient.type === 'bun') {
      const currentSelectedBun = selectedIngredients.find((i) => i.type === 'bun');
      if (!currentSelectedBun) {
        setSelectedIngredients([...selectedIngredients, copyIngredient(ingredient)]);
        return;
      }

      if (currentSelectedBun._id === ingredient._id) return;

      setSelectedIngredients([
        ...selectedIngredients.filter((x) => x.type !== 'bun'),
        copyIngredient(ingredient),
      ]);
      return;
    }

    const selectedIngredient = data.find((x) => x._id === ingredient._id);
    if (!selectedIngredient) return;

    const selectedBun = selectedIngredients.find((i) => i.type === 'bun');

    if (!selectedBun) {
      setSelectedIngredients([
        ...selectedIngredients,
        copyIngredient(ingredient),
        copyIngredient(data.find((x) => x.type === 'bun')),
      ]);
      return;
    }
    setSelectedIngredients([...selectedIngredients, copyIngredient(ingredient)]);
  }

  function onIngredientDeleted(ingredient) {
    setSelectedIngredients([
      ...selectedIngredients.filter((x) => x.fillingId !== ingredient.fillingId),
    ]);
  }

  function onPlaceOrderClicked() {
    setActiveModal('order-details');
  }

  return (
    <div className={styles.app}>
      <AppHeader />
      <h1 className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}>
        Соберите бургер
      </h1>
      <main className={`${styles.main} pl-5 pr-5`}>
        <IngredientTabsProvider>
          <BurgerIngredients
            ingredients={data}
            selectedIngredients={selectedIngredients}
            isLoading={isLoading}
            error={error}
          />
        </IngredientTabsProvider>
        <BurgerConstructor
          ingredients={selectedIngredients}
          onIngredientDeleted={onIngredientDeleted}
          onPlaceOrderClicked={onPlaceOrderClicked}
        />
      </main>
      {selectedIngredient && (
        <Modal
          onClose={() => dispatch(hideIngredientDetails())}
          header={'Детали ингредиента'}
        >
          <IngredientDetails ingredient={selectedIngredient} />
        </Modal>
      )}
      {activeModal === 'order-details' && (
        <Modal onClose={handleCloseModal}>
          <OrderDetails order={orderInfo} />
        </Modal>
      )}
    </div>
  );
};
