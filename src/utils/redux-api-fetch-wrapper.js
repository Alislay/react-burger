export const errorWrappedBaseQuery =
  (rawBaseQuery) => async (args, api, extraOptions) => {
    const baseResult = await rawBaseQuery(args, api, extraOptions);
    if (baseResult.data && 'success' in baseResult.data) {
      if (!baseResult.data.success) {
        return {
          error: {
            status: 'CUSTOM_ERROR',
            error: 'Ошибка при выполнении запроса',
            data: baseResult.data,
          },
        };
      }
    }
    return baseResult;
  };
