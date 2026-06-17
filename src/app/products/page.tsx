"use client"
import React from 'react'
import {useGetProductsQuery} from "@/lib/services/productApi";
import {ProductList} from "@/app/products/product-list";


export default function ProductPage() {
    const {data, isLoading} = useGetProductsQuery();

    if (isLoading)
        return <p>Loading products...</p>
    return (
        <div className="mt-12 max-w-7xl mx-auto">
            <ProductList/>
        </div>
    )
}
