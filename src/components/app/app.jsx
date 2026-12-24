import { useState } from 'react';

import { IngredientTabsProvider } from '@/contexts/ingredient-tabs/provider';
import { useFetchIngredientList } from '@/hooks/useFetchIngredientList';
import { orderInfo } from '@/utils/order-details-mock';
import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';

import IngredientDetails from '../ingredient-details/ingredient-details';
import { Modal } from '../modal/modal';
import OrderDetails from '../order-details/order-details';

import styles from './app.module.css';

export const App = () => {
  const { data, isLoading, error } = useFetchIngredientList();

  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [activeModal, setActiveModal] = useState(null);
  const [displayedIngredient, setDisplayedIngredient] = useState(null);

  function handleOpenIngredientDetails(ingredient) {
    setDisplayedIngredient(ingredient);
    setActiveModal('ingredient-details');
  }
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
            onIngredientSelected={handleOpenIngredientDetails}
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
      {activeModal === 'ingredient-details' && (
        <Modal onClose={handleCloseModal} header={'Детали ингредиента'}>
          <IngredientDetails ingredient={displayedIngredient} />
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
