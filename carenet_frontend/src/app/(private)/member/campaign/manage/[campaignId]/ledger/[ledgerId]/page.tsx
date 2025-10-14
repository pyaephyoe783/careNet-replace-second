'use client'

import { createLedgerEntry } from "@/app/client/anonymous/client";
import { ExpenseEntryForm } from "@/app/dto/common";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Plus, Trash2, DollarSign, Package, Hash, FileText } from "lucide-react";

export default function ExpenseEntryPage() {
  const params = useParams();
  const ledgerId = params?.id;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { control, handleSubmit, register, formState: { errors } } = useForm<ExpenseEntryForm>({
    defaultValues: {
      ledgerId: Number(ledgerId),
      particular: "",
      itemsList: [{ item: "", unitPrice: 0, quantity: 1, remark: "" }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "itemsList"
  });

  const onSubmit = async (data: ExpenseEntryForm) => {
    setIsSubmitting(true);
    try {
      console.log("Form Data:", data);
      await createLedgerEntry(data);
      // Success handling here
    } catch (error) {
      console.error("Error creating expense:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Create Expense Entry</h1>
          <p className="text-gray-600 text-lg">Add new expenses to your ledger with detailed items</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Basic Information Card */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Basic Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Ledger ID */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ledger ID
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Hash className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="number"
                      value={ledgerId}
                      {...register("ledgerId", { required: "Please select ledger" })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                   
                    />
                  </div>
                  {errors.ledgerId && (
                    <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                      ⚠️ {errors.ledgerId.message}
                    </p>
                  )}
                </div>

                {/* Particular */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Particular
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FileText className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      {...register("particular", { required: "Please enter particular" })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      placeholder="Enter expense description"
                    />
                  </div>
                  {errors.particular && (
                    <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                      ⚠️ {errors.particular.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Expense Items Card */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <Package className="w-5 h-5 text-green-600" />
                  Expense Items
                </h2>
                <button
                  type="button"
                  onClick={() => append({ item: "", unitPrice: 0, quantity: 1, remark: "" })}
                  className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <Plus className="w-4 h-4" />
                  Add Item
                </button>
              </div>

              <div className="space-y-4">
                {fields.map((field, index) => (
                  <div key={field.id} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                      {/* Item Name */}
                      <div className="lg:col-span-3">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Item Name
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Package className="h-4 w-4 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            placeholder="Enter item name"
                            {...register(`itemsList.${index}.item` as const, { 
                              required: "Item name cannot be blank" 
                            })}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                          />
                        </div>
                        {errors.itemsList?.[index]?.item && (
                          <p className="text-red-500 text-sm mt-2">⚠️ {errors.itemsList[index]?.item?.message}</p>
                        )}
                      </div>

                      {/* Unit Price */}
                      <div className="lg:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Unit Price
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <DollarSign className="h-4 w-4 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            {...register(`itemsList.${index}.unitPrice` as const, { 
                              required: "Unit price is required",
                              min: { value: 0, message: "Price must be positive" }
                            })}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                          />
                        </div>
                        {errors.itemsList?.[index]?.unitPrice && (
                          <p className="text-red-500 text-sm mt-2">⚠️ {errors.itemsList[index]?.unitPrice?.message}</p>
                        )}
                      </div>

                      {/* Quantity */}
                      <div className="lg:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Quantity
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Hash className="h-4 w-4 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            placeholder="1"
                            {...register(`itemsList.${index}.quantity` as const, { 
                              required: "Quantity is required",
                              min: { value: 1, message: "Quantity must be at least 1" }
                            })}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                          />
                        </div>
                        {errors.itemsList?.[index]?.quantity && (
                          <p className="text-red-500 text-sm mt-2">⚠️ {errors.itemsList[index]?.quantity?.message}</p>
                        )}
                      </div>

                      {/* Remark */}
                      <div className="lg:col-span-3">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Remark (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="Additional notes"
                          {...register(`itemsList.${index}.remark` as const)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                        />
                      </div>

                      {/* Remove Button */}
                      <div className="lg:col-span-2 flex items-end h-full">
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="w-full flex items-center justify-center gap-2 bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : (
                  "Submit Expense Entry"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}