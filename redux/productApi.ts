import { IProductApiRes, IProductApiResCreate } from "@/type/type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8080/api/v1/product",
    credentials: "include",
  }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    createProduct: builder.mutation<IProductApiResCreate, FormData>({
      query: (formData) => ({
        url: "/create",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Product"],
    }),
    getAllProduct: builder.query<IProductApiRes, void>({
      query: () => "/all",
      providesTags: ["Product"],
    }),
    getAllProductByCategory: builder.query<IProductApiRes, { slug: string }>({
      query: ({ slug }) => `/category/${slug}`,
      providesTags: ["Product"],
    }),
    getSingleProduct: builder.query<IProductApiRes, { slug: string }>({
      query: ({ slug }) => `/${slug}`,
      providesTags: ["Product"],
    }),
    getSearchProduct: builder.query<IProductApiRes, { q: string }>({
      query: ({ q }) => `/search?q=${q}`,
      providesTags: ["Product"],
    }),
    updatedProduct: builder.mutation<IProductApiRes, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/update/${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["Product"],
    }),
    deleteProduct: builder.mutation<IProductApiRes, { id: string }>({
      query: ({ id }) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});

export const {
  useCreateProductMutation,
  useGetAllProductQuery,
  useGetSingleProductQuery,
  useUpdatedProductMutation,
  useDeleteProductMutation,
  useGetAllProductByCategoryQuery,
  useGetSearchProductQuery,
} = productApi;
