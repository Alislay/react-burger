import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_CONFIG } from '@/utils/consts';
import { errorWrappedBaseQuery } from '@/utils/redux-api-fetch-wrapper';

export const ingredientsApi = createApi({
  reducerPath: 'ingredientsApi',
  baseQuery: errorWrappedBaseQuery(
    fetchBaseQuery({
      baseUrl: API_CONFIG.baseUrl,
    })
  ),
  endpoints: (builder) => ({
    getIngredients: builder.query({
      query: () => ({
        url: '/api/ingredients',
      }),
      transformResponse: (response) => {
        return response.data;
      },
    }),
  }),
});

export const { useGetIngredientsQuery } = ingredientsApi;
