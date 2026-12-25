import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const apiConfig = {
  baseUrl: 'https://new-stellarburgers.education-services.ru',
};

export const ingredientsApi = createApi({
  reducerPath: 'ingredientsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: apiConfig.baseUrl,
  }),
  endpoints: (builder) => ({
    getIngredients: builder.query({
      query: () => ({
        url: '/api/ingredients',
      }),
      transformResponse: (response) => response.data,
    }),
  }),
});

export const { useGetIngredientsQuery } = ingredientsApi;
