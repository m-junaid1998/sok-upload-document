import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { dataToQueryParameter } from "./APIHelper";

export const apiSlice = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: "",
  }),

  endpoints: (builder) => ({
    get: builder.query({
      query: (endpoint) => endpoint,
    }),
    post: builder.mutation({
      query: (arg) => ({
        url: arg.params
          ? `${arg.endpoint}${dataToQueryParameter(arg?.params)}`
          : arg?.endpoint,
        method: "POST",
        body: arg?.data,
        headers: arg?.headers
          ? arg?.headers
          : {
              "Content-Type": "application/json",
            },
      }),
      transformResponse: (response) => response?.data,
    }),
    put: builder.mutation({
      query: (arg) => ({
        // url: arg.endpoint,
        url: arg.params
          ? `${arg.endpoint}${dataToQueryParameter(arg?.params)}`
          : arg?.endpoint,
        method: "PUT",
        body: arg.data,
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),
    delete: builder.mutation({
      query: (arg) => ({
        url: arg.params
          ? `${arg.endpoint}${dataToQueryParameter(arg?.params)}`
          : arg.endpoint,
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: arg?.data,
      }),
    }),

    patch: builder.mutation({
      query: (arg) => ({
        url: arg.params
          ? `${arg.endpoint}${dataToQueryParameter(arg?.params)}`
          : arg.endpoint,
        method: "PATCH",
        body: arg?.data,
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),
    // upload: builder.mutation({
    //   query: (arg) => {
    //     var bodyFormData = new FormData();
    //     bodyFormData.append("file", arg.data);
    //     return {
    //       url: arg.params
    //         ? `${arg.endpoint}${dataToQueryParameter(arg?.params)}`
    //         : arg?.endpoint,
    //       method: "POST",
    //       body: bodyFormData,
    //     };
    //   },
    // }),
    upload: builder.mutation({
      query: (arg) => {
        const bodyFormData = new FormData();
        bodyFormData.append("file", arg.data);
        bodyFormData.append("category", arg.category || "general");
        return {
          url: arg.endpoint,
          method: "POST",
          body: bodyFormData,
        };
      },
    }),
  }),
});

export const {
  useGetQuery,
  usePostMutation,
  usePutMutation,
  useDeleteMutation,
  usePatchMutation,
  useUploadMutation,
} = apiSlice;
