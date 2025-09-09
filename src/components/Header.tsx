
"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useFilters } from "@/context/FilterContext";
import { FaShoppingCart, FaSearch } from "react-icons/fa";

export default function Header() {
    const { items } = useCart();
    const count = items.reduce((s, i) => s + i.quantity, 0);

    const { filters, setFilters } = useFilters();
    const [categories, setCategories] = useState<string[]>([]);

    // Categories from API

    useEffect(() => {
        async function fetchCategories() {
            try {
                const res = await fetch("https://fakestoreapi.com/products/categories");
                const data = await res.json();
                setCategories(data);
            } catch (err) {
                console.error("Failed to load categories", err);
            }
        }
        fetchCategories();
    }, []);

    return (
        <header className="w-full border-b text-white bg-slate-900 backdrop-blur sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
                <Link href="/" className="text-xl font-semibold">
                    ShoppingNow
                </Link>

                {/* Search Box */}
                <div className="flex-1 w-full relative hidden md:block">
                    <input
                        type="text"
                        value={filters.search ?? ""}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        placeholder="Search Products and more..."
                        className="w-full border rounded-full px-4 py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
                </div>

                {/* Category Dropdown */}
                <select
                    value={filters.category ?? ""}
                    onChange={(e) =>
                        setFilters({ ...filters, category: e.target.value || undefined })
                    }
                    className="border rounded px-2 py-1 text-sm text-black"
                >
                    <option value="">All Categories</option>
                    {categories.map((c) => (
                        <option key={c} value={c}>
                            {c}
                        </option>
                    ))}
                </select>

                {/* Cart */}
                <nav className="flex items-center gap-4 relative">
                    <Link href="/cart" className="relative flex items-center">
                        <FaShoppingCart className="h-6 w-6 text-white" />
                        <span className="ml-1 hidden md:inline">Cart</span>
                        {count > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {count}
                            </span>
                        )}
                    </Link>
                </nav>
            </div>
        </header>
    );
}
