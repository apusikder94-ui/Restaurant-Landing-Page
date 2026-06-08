
import { IAllCategoryApiRes, ICategoryApiRes } from "@/type/type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const categoryApi = createApi({
  reducerPath: "categoryApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8080/api/v1/category",
    credentials: "include",
  }),

  tagTypes: ["Category"],

  endpoints: (builder) => ({
    createCategory: builder.mutation<ICategoryApiRes, FormData>({
      query: (formData) => ({
        url: "/create",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Category"],
    }),

    getAllCategory: builder.query<IAllCategoryApiRes, void>({
      query: () => "/all",
      providesTags: ["Category"],
    }),

    updateCategory: builder.mutation<
      ICategoryApiRes,
      { id: string; formData: FormData }
    >({
      query: ({ id, formData }) => ({
        url: `/update/${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["Category"],
    }),

    deleteCategory: builder.mutation<ICategoryApiRes, string>({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Category"],
    }),
  }),
});

export const {
  useCreateCategoryMutation,
  useGetAllCategoryQuery,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;