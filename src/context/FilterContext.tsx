
"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

export type FiltersState = {
    category?: string;
    search?: string;
};

type FiltersContextType = {
    filters: FiltersState;
    setFilters: (next: FiltersState) => void;
};

const FiltersContext = createContext<FiltersContextType | undefined>(undefined);

export function FiltersProvider({ children }: { children: ReactNode }) {
    const [filters, setFilters] = useState<FiltersState>({});

    return (
        <FiltersContext.Provider value={{ filters, setFilters }}>
            {children}
        </FiltersContext.Provider>
    );
}

export function useFilters() {
    const ctx = useContext(FiltersContext);
    if (!ctx) throw new Error("useFilters must be inside FiltersProvider");
    return ctx;
}
