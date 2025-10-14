"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AdminRequesttForm } from "@/app/client/anonymous/client";
import { AdminForm } from "@/app/dto/common";

export default function AdminRequestFormPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<AdminForm>({
    defaultValues: { title: "", content: "" }
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // 🟢 Form Submit
  const onSubmit = async (data: AdminForm) => {
    setLoading(true);
    setMessage(null);

    try {
      console.log("Submitting:", data);
      await AdminRequesttForm(data);
      setMessage("✅ Admin report submitted successfully!");
      reset(); // clear form
    } catch (error) {
      console.error("Failed to submit admin report:", error);
      setMessage("❌ Failed to submit admin report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Admin Request Form</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white shadow-xl p-6 rounded-2xl border border-gray-200">
        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            {...register("title", { required: "Title is required" })}
            className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
        </div>

        {/* Content */}
        <div>
          <label className="block mb-1 font-medium">Content</label>
          <textarea
            {...register("content", { required: "Content is required" })}
            rows={6}
            className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-2xl font-semibold text-white transition ${
            loading ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>

        {/* Message */}
        {message && <p className="text-center mt-4 font-medium">{message}</p>}
      </form>
    </div>
  );
}
