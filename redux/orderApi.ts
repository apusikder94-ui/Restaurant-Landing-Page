import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderApi = createApi({
  reducerPath: "orderApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8080/api/v1",
    credentials: "include",
  }),

  tagTypes: ["Order"],

  endpoints: (builder) => ({
    // ======================
    // USER ORDERS
    // ======================
    getUserOrders: builder.query<any, void>({
      query: () => "/order/userOrder",
      providesTags: ["Order"],
    }),

    // ======================
    // ADMIN ALL ORDERS
    // ======================
    getAllOrders: builder.query<any, void>({
      query: () => "/order/adminOrder",
      providesTags: ["Order"],
    }),

    // ======================
    // DASHBOARD STATS + CHART
    // ======================
    getDashboard: builder.query<any, void>({
      query: () => "/order/dashboard",
      providesTags: ["Order"],
    }),

    // ======================
    // UPDATE ORDER STATUS
    // ======================
    updateOrderStatus: builder.mutation({
      query: ({ id, paymentStatus }) => ({
        url: `/order/admin/orders/${id}`,
        method: "PATCH",
        body: { paymentStatus },
      }),
      invalidatesTags: ["Order"],
    }),

    // ======================
    // DELETE ORDER
    // ======================
    deleteOrder: builder.mutation<any, { id: string }>({
      query: ({ id }) => ({
        url: `/order/deleteOrder/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useGetUserOrdersQuery,
  useGetAllOrdersQuery,
  useGetDashboardQuery,
  useDeleteOrderMutation,
} = orderApi;
