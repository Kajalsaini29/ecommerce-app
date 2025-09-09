
"use client";
import React, { useEffect, useState } from "react";
import { fetchProductById, Product } from "../../../lib/api";
import { useRouter, useParams } from "next/navigation";
import { useCart } from "../../../context/CartContext";
import Image from "next/image";

export default function ProductPageClient() {
    const params = useParams();
    const router = useRouter();
    const { addToCart } = useCart();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        if (!params?.id) {
            setError("Invalid product id");
            setLoading(false);
            return;
        }
        setLoading(true);
        fetchProductById(params.id as string)
            .then((p) => setProduct(p))
            .catch((e) => {
                console.error(e);
                setError("Product not found");
            })
            .finally(() => setLoading(false));
    }, [params?.id]);

    if (loading) return <div className="p-6 bg-white rounded">Loading…</div>;
    if (error) return <div className="p-6 bg-red-50 rounded">{error}</div>;
    if (!product) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded flex items-center justify-center">
                <Image
                    src={product.image}
                    alt={product.title}
                    width={400}         
                    height={400}         
                    className="max-h-96 object-contain mx-auto"
                />
            </div>

            <div className="bg-white p-6 rounded flex flex-col gap-4">
                <div className="text-sm text-slate-500">{product.category}</div>
                <h1 className="text-2xl font-semibold">{product.title}</h1>
                <div className="text-lg font-bold">₹{product.price}</div>
                <p className="text-sm text-slate-700">{product.description}</p>

                <div className="flex items-center gap-2 mt-4">
                    <label className="text-sm">Qty</label>
                    <input
                        type="number"
                        min={1}
                        value={qty}
                        onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                        className="w-20 border px-2 py-1 rounded"
                    />
                </div>

                <div className="flex gap-3 mt-4">
                    <button
                        onClick={() => {
                            addToCart(product, qty);
                            router.push("/");
                        }}
                        className="px-4 py-2 bg-slate-900 text-white rounded"
                    >
                        Add Cart & Continue
                    </button>

                    <button
                        onClick={() => {
                            addToCart(product, qty);
                            router.push("/cart");
                        }}
                        className="px-4 py-2 border rounded"
                    >
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
}
