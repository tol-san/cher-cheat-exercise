"use client"

import {Product} from "@/types/product";
import { ColumnDef } from "@tanstack/react-table"
import Image from "next/image";
import {buttonVariants} from "@/components/ui/button";
import {cn} from "@/lib/utils";
import {ArrowDownUp, ArrowUp, ArrowDown} from "lucide-react";


export const columns: ColumnDef<Product>[] = [
    {
        accessorKey: "title",
        header: ({ column }) => {
            const sorted = column.getIsSorted()
            const iconColor = sorted ? "text-primary" : "text-muted-foreground"
            return (
            <button
                className={cn("flex items-center gap-2", buttonVariants({variant: "ghost"}))}
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                aria-pressed={Boolean(sorted)}
            >
                <span className="select-none">Title</span>
                {sorted === "asc" ? (
                    <ArrowUp className={cn("w-4 h-4", iconColor)} />
                ) : sorted === "desc" ? (
                    <ArrowDown className={cn("w-4 h-4", iconColor)} />
                ) : (
                    <ArrowDownUp className={cn("w-4 h-4", iconColor)} />
                )}
            </button>
        )},
        cell: ({ row }) => {
            const title = row.getValue("title") as string;
            return (
                <p className="w-[320px] mr-20 truncate">{title}</p>
            );
        },
    },
    {
        accessorKey: "price",
        header: ({ column }) => {
            const sorted = column.getIsSorted()
            const iconColor = sorted ? "text-primary" : "text-muted-foreground"
            return (
            <button
                className={cn("flex items-center gap-2", buttonVariants({variant: "ghost"}))}
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                aria-pressed={Boolean(sorted)}
            >
                <span className="select-none">Price</span>
                {sorted === "asc" ? (
                    <ArrowUp className={cn("w-4 h-4", iconColor)} />
                ) : sorted === "desc" ? (
                    <ArrowDown className={cn("w-4 h-4", iconColor)} />
                ) : (
                    <ArrowDownUp className={cn("w-4 h-4", iconColor)} />
                )}
            </button>
        )},
        cell: ({row}) => {
            const price = row.getValue("price") as string;
            return (
                <p className="mr-9">{price}$</p>
            )
        }
    },
    {
        accessorKey: "category",
        header: ({ column }) => {
            const sorted = column.getIsSorted()
            const iconColor = sorted ? "text-primary" : "text-muted-foreground"
            return (
            <button
                className={cn("flex items-center gap-2", buttonVariants({variant: "ghost"}))}
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                aria-pressed={Boolean(sorted)}
            >
                <span className="select-none">Category</span>
                {sorted === "asc" ? (
                    <ArrowUp className={cn("w-4 h-4", iconColor)} />
                ) : sorted === "desc" ? (
                    <ArrowDown className={cn("w-4 h-4", iconColor)} />
                ) : (
                    <ArrowDownUp className={cn("w-4 h-4", iconColor)} />
                )}
            </button>
        )},
    },
    {
        accessorKey: "image",
        header: "Image",
        cell: ({ row }) => {
            const imageUrl = row.getValue("image") as string;
            const title = row.getValue("title") as string;
            return (
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-md border bg-white p-1">
                    <Image
                        src={imageUrl}
                        alt={title || "Product Image"}
                        width={48}
                        height={48}
                        className="object-contain h-full w-full"
                        unoptimized
                    />
                </div>
            )
        }
    },
]
