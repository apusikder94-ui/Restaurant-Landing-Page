import { IGetAllUserResponse, IUserResponse } from "@/type/type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",

  tagTypes: ["User"],

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8080/api/auth",
    credentials: "include",
  }),

  endpoints: (builder) => ({
    // SIGN UP
    signUp: builder.mutation({
      query: (formData) => ({
        url: "/signUp",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),

    // SIGN IN
    signIn: builder.mutation({
      query: (formData) => ({
        url: "/signIn",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),

    // LOGOUT
    logout: builder.mutation<
      { success: boolean; message: string },
      void
    >({
      query: () => ({
        url: "/logout",
        method: "POST",
      }),
      invalidatesTags: ["User"],
    }),

    // PROFILE
    profile: builder.query<IUserResponse, void>({
      query: () => "/profile",
      providesTags: ["User"],
    }),

    // ALL USERS
    getAllUser: builder.query<IGetAllUserResponse, void>({
      query: () => "/getAllUser",
      providesTags: ["User"],
    }),

    // DELETE USER
    deleteUser: builder.mutation<IUserResponse, { id: string }>({
      query: ({ id }) => ({
        url: `/deleteUser/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),

    // UPDATE USER ADMIN
    updateUserAdmin: builder.mutation<
      IUserResponse,
      { id: string; formData: FormData }
    >({
      query: ({ id, formData }) => ({
        url: `/adminUpdate/${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),

    // UPDATE USER
    updateUser: builder.mutation<
      IUserResponse,
      { formData: FormData }
    >({
      query: ({ formData }) => ({
        url: "/userUpdate",
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useSignUpMutation,
  useSignInMutation,
  useLogoutMutation,
  useProfileQuery,
  useGetAllUserQuery,
  useDeleteUserMutation,
  useUpdateUserAdminMutation,
  useUpdateUserMutation,
} = authApi;