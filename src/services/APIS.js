import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const APIS = createApi({
  reducerPath: "APIS",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BASE_URL}`,
  }),
  tagTypes: ["User", "Product", "Brand", "Category"],
  endpoints: () => ({}),
});
