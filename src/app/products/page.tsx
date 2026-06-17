"use client"
import React from 'react'
import {useGetProductsQuery} from "@/lib/services/productApi";
import {DataTable} from "@/app/products/data-table";
import {columns} from "@/app/products/columns";
import {ProductList} from "@/app/products/product-list";


export default function ProductPage() {
    const {data, isLoading} = useGetProductsQuery();

    if (isLoading)
        return <p>Loading products...</p>
    return (
        <div className="mt-12">
            <ProductList/>
        </div>
    )
}
