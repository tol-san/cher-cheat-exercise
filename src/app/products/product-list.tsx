"use client";

import React, { useState } from 'react';
import { useGetProductsQuery } from "@/lib/services/productApi";
import { DataTable } from "@/app/products/data-table";
import { columns } from "@/app/products/columns";
import {Product} from "@/types/product";
import {ProductDialog} from "@/app/products/product-dialog";

export function ProductList() {
    const { data, isLoading } = useGetProductsQuery();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    if (isLoading) {
        return <p className="text-center mt-6">Loading products...</p>;
    }
    const handleClick = (product: Product) => {
        setSelectedProduct(product);
        setIsDialogOpen(true);
    };

    return (
        <>
            <DataTable
                columns={columns}
                data={data ?? []}
                onRowClick={handleClick}
            />
            <ProductDialog
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                product={selectedProduct}
            />
        </>
    )
}