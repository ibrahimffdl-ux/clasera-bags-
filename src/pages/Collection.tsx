/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, Sparkles } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products.ts';
import { ProductCategory } from '../types.ts';
import { ProductCard } from '../components/ProductCard.tsx';
import { PaisleyDivider } from '../components/PaisleyMotif.tsx';

type SortOption = 'popular' | 'new' | 'price-low' | 'price-high';

export const Collection: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const queryParam = searchParams.get('q');

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'All');
  const [searchQuery, setSearchQuery] = useState<string>(queryParam || '');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  // Sync state with URL params
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory('All');
    }
  }, [categoryParam]);

  useEffect(() => {
    if (queryParam !== null) {
      setSearchQuery(queryParam);
    }
  }, [queryParam]);

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'All') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    const newParams = new URLSearchParams(searchParams);
    if (!val.trim()) {
      newParams.delete('q');
    } else {
      newParams.set('q', val.trim());
    }
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('popular');
    setSearchParams({});
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Filter by category (matches primary or secondary category)
    if (selectedCategory !== 'All') {
      result = result.filter(
        (p) =>
          p.category === selectedCategory ||
          (p.secondaryCategories && p.secondaryCategories.includes(selectedCategory as ProductCategory))
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.colors.some((c) => c.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === 'popular') {
      result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    } else if (sortBy === 'new') {
      result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    } else if (sortBy === 'price-low') {
      result.sort((a, b) => a.salePrice - b.salePrice);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.salePrice - a.salePrice);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="bg-[#F8F5F0] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#6D1F2A]/10 text-[#6D1F2A] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#6D1F2A]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" /> The Royal Boutique
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif-luxury text-[#6D1F2A]">
            The Handbag Collections
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-stone-700 font-light max-w-xl mx-auto">
            16 exclusive styles across 10 heritage categories, each handcrafted by generational artisans in Hatipole, Udaipur.
          </p>
          <PaisleyDivider className="my-5" />
        </div>

        {/* Search & Sort Controls Toolbar */}
        <div className="bg-[#FAF8F5] p-4 sm:p-5 rounded-3xl border border-[#C8A96A]/40 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C8A96A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by name, SKU, or shade..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-[#C8A96A]/40 rounded-full focus:outline-none focus:border-[#6D1F2A] text-[#1C1C1C]"
            />
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <span className="text-xs text-stone-600 font-semibold flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8A96A]" /> Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-2 text-xs bg-white border border-[#C8A96A]/40 rounded-full text-stone-800 focus:outline-none focus:border-[#6D1F2A] font-medium"
            >
              <option value="popular">Most Popular</option>
              <option value="new">New Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            <span className="text-xs text-stone-500 font-semibold tabular-nums">
              ({filteredProducts.length} pieces)
            </span>
          </div>
        </div>

        {/* Category Navigation Filter Chips */}
        <div className="mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none">
            <button
              type="button"
              onClick={() => handleCategorySelect('All')}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 uppercase tracking-wider ${
                selectedCategory === 'All'
                  ? 'bg-[#6D1F2A] text-[#F8F5F0] shadow-md border border-[#C8A96A]'
                  : 'bg-white text-stone-700 border border-[#C8A96A]/30 hover:border-[#6D1F2A]'
              }`}
            >
              All Handbags ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategorySelect(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 tracking-wider ${
                    isSelected
                      ? 'bg-[#6D1F2A] text-[#F8F5F0] shadow-md border border-[#C8A96A]'
                      : 'bg-white text-stone-700 border border-[#C8A96A]/30 hover:border-[#6D1F2A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-[#C8A96A]/40 p-8 max-w-lg mx-auto space-y-4 shadow-sm">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#C8A96A]">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-serif-luxury text-[#6D1F2A]">
              No Matching Handbags Found
            </h3>
            <p className="text-xs text-stone-600">
              We couldn&apos;t find any items matching &ldquo;{searchQuery || selectedCategory}&rdquo;. Try clearing your filters to explore our full collection.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-[#6D1F2A] text-[#F8F5F0] rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#52161F] transition-colors shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
