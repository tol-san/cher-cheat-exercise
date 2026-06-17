"use client";

import React from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/types/product";

interface ProductDialogProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    product: Product | null;
}

export function ProductDialog({ isOpen, onOpenChange, product }: ProductDialogProps) {

    if (!product) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>

            <DialogContent className="sm:max-w-[400px] overflow-hidden p-5 gap-0">


                <div className="relative flex h-64 w-full items-center justify-center bg-white p-6 border-b">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="h-full max-h-52 object-contain transition-transform duration-300 hover:scale-105"
                    />
                </div>

                <div className="p-6 space-y-4">
                    <div className="space-y-2">
                        <Badge variant="secondary" className="capitalize text-xs">
                            {product.category}
                        </Badge>


                        <DialogTitle className="text-xl font-bold leading-snug text-foreground">
                            {product.title}
                        </DialogTitle>
                    </div>

                    <div className="h-[1px] w-full bg-border" />

                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">Price</span>
                        <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                            ${product.price.toFixed(2)}
                        </span>
                    </div>

                    {"description" in product && (
                        <div className="space-y-1">
                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Description
                            </span>
                            <DialogDescription className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                                {(product as any).description}
                            </DialogDescription>
                        </div>
                    )}
                </div>

            </DialogContent>
        </Dialog>
    );
}