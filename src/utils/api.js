import { INGREDIENT_API_URL } from './consts';

export async function getIngredientsAsync(abortSignal) {
  try {
    const response = await fetch(INGREDIENT_API_URL, { signal: abortSignal });
    if (!response.ok) {
      return { success: false };
    }
    const responseData = await response.json();
    if (!responseData) {
      return { success: false };
    }

    if (!responseData.success) {
      return { success: false };
    }

    return { success: true, data: responseData.data };
  } catch (error) {
    console.log(error);
    return { success: false };
  }
}
