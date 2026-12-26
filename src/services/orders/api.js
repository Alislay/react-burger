import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_CONFIG } from '@/utils/consts';
import { errorWrappedBaseQuery } from '@/utils/redux-api-fetch-wrapper';

export const ordersApi = createApi({
  reducerPath: 'ordersApi',
  baseQuery: errorWrappedBaseQuery(
    fetchBaseQuery({
      baseUrl: API_CONFIG.baseUrl,
    })
  ),
  endpoints: (builder) => ({
    createOrder: builder.mutation({
      query: (bun, fillings) => ({
        baseUrl: '/api/orders',
        method: 'POST',
        body: {
          ingredients: [bun._id, ...fillings.map((x) => x._id), bun._id],
        },
      }),
    }),
  }),
});

export const { useCreateOrderMutation } = ordersApi;
