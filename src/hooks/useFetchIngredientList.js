import { useEffect, useState } from 'react';

import { getIngredientsAsync } from '../utils/api';

export function useFetchIngredientList() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);

    getIngredientsAsync(controller.signal)
      .then((response) => {
        if (!response.success) {
          setError('Ошибка при загрузке данных');
          return;
        }
        setData(response.data);
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, []);

  return { data, isLoading, error };
}
