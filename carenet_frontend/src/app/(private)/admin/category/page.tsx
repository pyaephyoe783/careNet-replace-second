'use client'

import { useEffect, useState, useCallback, useMemo } from "react";
import { CategoryResult } from "@/app/dto/common"; // Assuming this DTO is correct
import Image from "next/image";
import { createCategory, updateCategory } from "@/app/client/anonymous/client"; // Assuming these client functions are correct
import { FiPlus, FiEdit, FiEye, FiX, FiUploadCloud, FiRefreshCw, FiSave, FiAlertCircle } from 'react-icons/fi'; // Import icons for a professional look
import Link from "next/link";
import { getAllCategories } from "@/app/client/admin/admin";

// --- Constants & Types (Real-world practice for better maintainability) ---
type CategoryFormState = {
  id: number | null;
  name: string;
  description: string;
  imageFile: File | null;
  imageUrl: string | null; // For displaying existing image during edit
};

const INITIAL_FORM_STATE: CategoryFormState = {
  id: null,
  name: "",
  description: "",
  imageFile: null,
  imageUrl: null,
};

// --- Custom Components for better readability ---

/**
 * Renders an individual category card with a premium design.
 */
const CategoryCard = ({ category, onEditClick}: {
  category: CategoryResult;
  onEditClick: (category: CategoryResult) => void;
  // onViewCampaignsClick: (category: CategoryResult) => void;
}) => {
  // Use a fallback for the image URL for robustness
  const imageUrl = useMemo(() => {
    // Note: The host/port logic should ideally be handled via environment variables
    return category.imageUrl
      ? `http://localhost:8080${category.imageUrl}` 
      : "/default-category.png";
  }, [category.imageUrl]);

  return (
    <div className="bg-gray-800 text-white text-2xl rounded-xl shadow-xl overflow-hidden transform hover:scale-[1.02] transition-all duration-300 ease-in-out border border-gray-100 hover:shadow-indigo-300/60 flex flex-col">
      
      {/* Image Showcase */}
      <div className="relative w-full h-48 bg-gray-100 overflow-hidden">
        <Image
          src={imageUrl}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-500 hover:rotate-1 hover:scale-110"
          unoptimized
          priority={false} 
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
      </div>

      {/* Content & Actions */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-extrabold text-gray-400 mb-1">{category.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed min-h-[3rem]">{category.description || "A captivating description is coming soon to define this category."}</p>

        <div className="mt-auto flex gap-3 pt-3 border-t border-gray-100">
          <button
            onClick={() => onEditClick(category)}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-sm font-semibold bg-indigo-50 text-indigo-700 rounded-full hover:bg-indigo-100 transition-all shadow-md hover:shadow-lg focus:ring-2 focus:ring-indigo-500/50"
          >
            <FiEdit className="w-4 h-4" /> Edit
          </button>
          <Link
            href={`/campaign/category/${category.id}`}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-sm font-semibold bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-all shadow-md focus:ring-2 focus:ring-gray-500/50"
          >
            <FiEye className="w-4 h-4" /> View 
          </Link>
        </div>
      </div>
    </div>
  );
};

// --- Main Component ---
export default function CategoryPage() {
  const [categories, setCategories] = useState<CategoryResult[]>([]);
  const [showFormModal, setShowFormModal] = useState(false);
  const [formData, setFormData] = useState<CategoryFormState>(INITIAL_FORM_STATE);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Memoized check for edit mode
  const isEditing = useMemo(() => formData.id !== null, [formData.id]);
  
  // --- Data Fetching Logic ---
  const fetchCategories = useCallback(async () => {
    setFetchError(null);
    try {
      const result = await getAllCategories();
      setCategories(result);
    } catch (err) {
      console.error("Fetch Error:", err);
      setFetchError("Failed to load categories. Please check the network connection.");
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]); // Dependency array includes the stable fetchCategories

  // --- Form Handlers ---
  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setShowFormModal(false);
  };

  const handleEdit = (category: CategoryResult) => {
    setFormData({
      id: category.id,
      name: category.name,
      description: category.description || "",
      imageFile: null, // Always reset file input on edit start
      imageUrl: category.imageUrl ? `http://localhost:8080${category.imageUrl}` : null,
    });
    setShowFormModal(true);
  };

  const handleCreateNew = () => {
    resetForm();
    setShowFormModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return alert("Category name is required.");

    setLoading(true);
    try {
      const payload = { name: formData.name, description: formData.description };
      
      if (isEditing) {
        await updateCategory(formData.id!, payload, formData.imageFile);
        alert("Category updated successfully!");
      } else {
        await createCategory(payload, formData.imageFile);
        alert("New category created successfully!");
      }
      
      resetForm();
      fetchCategories(); // Refresh the list
    } catch (err) {
      console.error("Submission Error:", err);
      alert(`Failed to save category: ${(err as Error).message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  // --- Render ---
  return (
    // Use the same bg-gray-50 background as the Dashboard for cohesion
    <div className="p-8 bg-gray-200 min-h-screen font-sans">
      
      {/* Title Header Section - Consistent style with Dashboard */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-4 border-b-4 border-indigo-600/10">
        <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
          <span className="text-indigo-600">Category</span> Command Center
        </h1>
        <div className="flex gap-4 mt-4 md:mt-0">
          <button
            onClick={handleCreateNew}
            // Button style uses shadow-lg shadow-indigo-500/50 just like the dashboard's "Create New Category"
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/50 hover:bg-indigo-700 transition-all duration-300 transform hover:-translate-y-0.5 focus:ring-4 focus:ring-indigo-500/50"
          >
            <FiPlus className="w-5 h-5" /> 
            Create New Category
          </button>
          <button
            onClick={fetchCategories}
            // Button style uses shadow-md and simple white/gray tones, consistent with dashboard's "Refresh" button
            className="flex items-center gap-2 px-4 py-3 bg-white text-gray-700 border border-gray-300 font-semibold rounded-xl shadow-md hover:bg-gray-100 transition-all duration-300"
            title="Refresh Categories"
          >
            <FiRefreshCw className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Status Messages */}
      {fetchError && (
        <div className="p-4 mb-6 bg-red-100 border-l-4 border-red-500 text-red-700 rounded-lg flex items-center gap-3 animate-pulse">
            <FiAlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="font-medium">{fetchError}</p>
        </div>
      )}

      {/* Categories Grid (The Main Display) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {categories.length > 0 ? (
          categories.map((category) => (
            <CategoryCard 
              key={category.id} 
              category={category} 
              onEditClick={handleEdit} 
            />
          ))
        ) : (
            <div className="col-span-full p-10 text-center bg-white rounded-xl shadow-inner text-gray-500 text-xl">
                {fetchError ? "Cannot display categories." : "No categories found. Click 'Create New Category' to start."}
            </div>
        )}
      </div>

      {/* Floating Form Modal - Consistent design language (sharp shadows, indigo focus) */}
      {showFormModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 transition-opacity duration-300">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-8 transform scale-100 transition-all duration-300 ease-out animate-slideDown">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b pb-4 mb-6">
                <h2 className="text-3xl font-extrabold text-indigo-700">{isEditing ? "Refine Category Details" : "Forge a New Category"}</h2>
                <button 
                    onClick={resetForm} 
                    className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition"
                    disabled={loading}
                >
                    <FiX className="w-6 h-6" />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <label className="block font-semibold mb-2 text-gray-800">Category Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-colors duration-200 text-gray-700"
                  placeholder="e.g., Sustainable Tech, Artisan Goods"
                  required
                />
              </div>

              {/* Description Input */}
              <div>
                <label className="block font-semibold mb-2 text-gray-800">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-colors duration-200 text-gray-700"
                  placeholder="A concise, powerful summary of what this category represents."
                />
              </div>

              {/* Image Upload */}
              <div className="border border-dashed border-gray-300 p-4 rounded-lg bg-gray-50">
                <label className="block font-semibold mb-3 text-gray-800 flex items-center gap-2">
                    <FiUploadCloud className="w-5 h-5 text-indigo-600" />
                    Category Image
                </label>
                
                {/* Current Image Preview (during edit) */}
                {formData.imageUrl && !formData.imageFile && isEditing && (
                    <div className="mb-3">
                        <p className="text-sm text-gray-600 mb-2">Current Image:</p>
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-indigo-500 shadow-md">
                            <Image src={formData.imageUrl} alt="Current Category Image" fill className="object-cover" unoptimized />
                        </div>
                    </div>
                )}

                {/* File Input */}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData(prev => ({ ...prev, imageFile: e.target.files?.[0] ?? null }))}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />
                
                {/* Selected File Name/Preview */}
                {formData.imageFile && <p className="mt-2 text-sm text-green-600 font-medium">Selected: {formData.imageFile.name}</p>}
                {!isEditing && !formData.imageFile && <p className="mt-2 text-xs text-gray-500">Optional: Choose a compelling image for this category.</p>}
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-4 pt-4 border-t">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex items-center gap-2 px-6 py-2 text-gray-600 rounded-full hover:bg-gray-100 transition font-semibold"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || !formData.name.trim()}
                  // Button style uses shadow-lg shadow-indigo-500/50, consistent with Dashboard
                  className="flex items-center gap-2 px-8 py-2 bg-indigo-600 text-white rounded-full font-bold shadow-lg shadow-indigo-500/50 hover:bg-indigo-700 transition-all disabled:bg-indigo-400 disabled:shadow-none"
                >
                  {loading ? (
                    <>
                        <FiRefreshCw className="w-4 h-4 animate-spin" /> 
                        Saving...
                    </>
                  ) : (
                    <>
                        <FiSave className="w-4 h-4" /> 
                        {isEditing ? "Update Category" : "Create Category"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Add custom Tailwind animations (usually in global CSS or a dedicated utility file) ---
/* @keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-50px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.animate-slideDown {
  animation: slideDown 0.3s ease-out forwards;
}
*/