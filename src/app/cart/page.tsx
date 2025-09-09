
"use client";
import React from "react";
import { useCart } from "../../context/CartContext";
import Image from "next/image";

export default function CartPage() {
    const { items, updateQty, removeFromCart, clearCart } = useCart();

    if (items.length === 0)
        return <div className="bg-white p-6 rounded">ShopingNow cart is empty.</div>;

    return (
        <div className="bg-white p-6 rounded">
            <h2 className="text-xl font-semibold mb-4">ShopingNow</h2>
            <div className="space-y-4">
                {items.map((it) => (
                    <div key={it.id} className="flex items-center gap-4">
                        <Image
                            src={it.image}
                            alt={it.title}
                            width={64}              
                            height={64}             
                            className="object-contain"
                        />
                        <div className="flex-1">
                            <div className="font-medium">{it.title}</div>
                            <div className="text-sm text-slate-500">₹{it.price}</div>
                        </div>
                        <input
                            type="number"
                            min={1}
                            value={it.quantity}
                            onChange={(e) => updateQty(it.id, Math.max(1, Number(e.target.value)))}
                            className="w-20 border px-2 py-1 rounded"
                        />
                        <div className="w-24 text-right">₹{Math.round(it.price * it.quantity)}</div>
                        <button onClick={() => removeFromCart(it.id)} className="text-red-600 text-sm">
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
                <div>
                    <button className="px-3 py-1 border rounded" onClick={() => clearCart()}>
                        Clear
                    </button>
                </div>
            </div>
        </div>
    );
}
