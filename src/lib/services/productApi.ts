import {baseApi} from "@/lib/services/baseApi";
import {Product} from "@/types/product";


export const productApi = baseApi.injectEndpoints({
    endpoints: build => ({
        getProducts: build.query<Product[], void>({
            query: () => "/products",
            providesTags: ["Product"]
        }),

        // Other like getProductById ...
    })
})


export const {useGetProductsQuery} = productApi;