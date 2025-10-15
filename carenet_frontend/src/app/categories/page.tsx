"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CategoryResult } from "../dto/common";
import { getAllCategories } from "../client/admin/admin";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation/page";

const Categories = () => {
  const [categories, setCategories] = useState<CategoryResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    try {
      const result = await getAllCategories();
      setCategories(result || []);
      console.log(result);
    } catch (e) {
      console.error(e);
      setError("Failed to load categories.");
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  if (error) {
    return <div className="text-red-600 text-center mt-10">{error}</div>;
  }

  if (categories.length === 0) {
    return <div className="text-center text-gray-500 mt-10">No categories found.</div>;
  }

  return (
    
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-12">
        Explore Campaign Categories
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {categories.map((category) => {
          const linkHref = `/campaign/category/${category.id}`;
          const hasImage = !!category.imageUrl;
          const imageSrc = hasImage
            ? `http://localhost:8080${category.imageUrl}`
            // ? `http://10.10.2.137:8080${category.imageUrl}`
            : "/default-category.png";

          return (
            <Link
              key={category.id}
              href={linkHref}
              className="group block bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 hover:border-blue-400 transition-all duration-300 overflow-hidden"
            >
              <div className="relative w-full h-48 overflow-hidden">
  {category.imageUrl && typeof category.imageUrl === "string" && category.imageUrl.trim() !== "" ? (
    <Image
      src={
        category.imageUrl.startsWith("http") 
          ? category.imageUrl
          : `/${category.imageUrl.replace(/^\/+/, "")}`
      }
      fill
      alt={category.name || "Category Image"}
      className="object-cover group-hover:scale-105 transition-transform duration-300"
      unoptimized
    />
  ) : (
    <div className="flex items-center justify-center h-full bg-gray-100">
      <span className="text-4xl font-bold text-gray-400">
        {category.name?.charAt(0).toUpperCase()}
      </span>
    </div>
  )}
</div>

              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="text-gray-500 text-sm mt-2 line-clamp-3">
                  {category.description || "No description available."}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;