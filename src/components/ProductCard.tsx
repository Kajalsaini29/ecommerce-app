
"use client";
import Link from "next/link";
import React from "react";
import type { Product } from "../lib/api";
import { useCart } from "../context/CartContext";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <article className="bg-white shadow-sm rounded-lg overflow-hidden flex flex-col hover:scale-105 hover:shadow-lg">
      <Link href={`/product/${product.id}`} className="flex-1 p-4 flex items-center justify-center ">
        <Image
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          className="max-h-44 object-contain mx-auto"
        />
      </Link>
      <div className="p-4 border-t flex flex-col gap-2">
        <div className="text-sm text-slate-500">{product.category}</div>
        <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
        <div className="flex items-center justify-between mt-2">
          <div className="font-semibold">₹{product.price}</div>
          <button
            onClick={() => addToCart(product, 1)}
            className="px-3 py-1 rounded bg-slate-900 text-white text-sm"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
