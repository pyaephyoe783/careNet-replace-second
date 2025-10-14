// 📂 app/member/campaigns/manage/[campaignId]/edit/EditDetailsForm.tsx

"use client";
import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { CampaignResult } from "@/app/dto/common"; 

import { DollarSign, PenTool, Info, MapPin, Mail, Phone, Hash } from "lucide-react";
import { updateCampaignDetails } from "@/app/client/member/client";

type CampaignUpdateFormInputs = Pick<
  CampaignResult,
  | "title"
  | "shortDescription"
  | "content"
  | "goalAmount"
  | "address"
  | "phone"
  | "email"
  | "isOrganization"
  | "organizationName"
>;

interface Props {
  campaign: CampaignResult; 
}

export default function EditDetailsForm({ campaign }: Props) {
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting },
    reset 
  } = useForm<CampaignUpdateFormInputs>({

    defaultValues: {
      title: campaign.title,
      shortDescription: campaign.shortDescription,
      content: campaign.content,
      goalAmount: campaign.goalAmount,
      address: campaign.address,
      phone: campaign.phone,
      email: campaign.email,
      isOrganization: campaign.isOrganization,
      organizationName: campaign.organizationName || '',
    }
  });

  const onSubmit: SubmitHandler<CampaignUpdateFormInputs> = async (data) => {
    try {
        const updatePayload: CampaignResult = {
            ...campaign, 
            ...data,    
            goalAmount: Number(data.goalAmount),
        };
        
        const formData = new FormData();
        Object.entries(updatePayload).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            formData.append(key, value as any);
          }
        });
        await updateCampaignDetails(String(campaign.id), formData);

        alert(`Campaign "${data.title}" details updated successfully!`);
   
        window.location.reload();
        
    } catch (error: any) {
        console.error("Campaign update failed:", error);
        alert(`Failed to update campaign. Error: ${error.message || "Server error."}`);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white rounded-3xl shadow-2xl border border-indigo-100">
      <p className="text-sm font-medium text-indigo-600 mb-6 flex items-center gap-2">
          <Hash size={16}/> Campaign ID: {campaign.id} | Current Status: {campaign.status}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
     
        <section className="space-y-4 border-b pb-6">
            <h3 className="text-xl font-semibold text-gray-700 flex items-center gap-2"><Info size={20}/> Basic Details</h3>
            
         
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input id="title" type="text" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    {...register("title", { required: "Title is required." })}
                />
                {errors.title && (<p className="text-red-600 text-sm mt-1">{errors.title.message}</p>)}
            </div>

         
            <div>
                <label htmlFor="goalAmount" className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><DollarSign size={16}/> Goal Amount (MMK)</label>
                <input id="goalAmount" type="number" step="1000" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-lg font-bold"
                    {...register("goalAmount", { 
                        required: "Goal is required.", 
                        valueAsNumber: true,
                        min: { value: campaign.currentAmount, message: `Goal cannot be less than current amount (${campaign.currentAmount.toLocaleString()}).` }
                    })}
                />
                {errors.goalAmount && (<p className="text-red-600 text-sm mt-1">{errors.goalAmount.message}</p>)}
            </div>

    
            <div>
                <label htmlFor="shortDescription" className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
                <textarea id="shortDescription" rows={2}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    {...register("shortDescription", { required: "Short Description is required." })}
                ></textarea>
                {errors.shortDescription && (<p className="text-red-600 text-sm mt-1">{errors.shortDescription.message}</p>)}
            </div>

  
            <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">Full Story / Content</label>
                <textarea id="content" rows={6}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    {...register("content", { required: "Full story is required." })}
                ></textarea>
                {errors.content && (<p className="text-red-600 text-sm mt-1">{errors.content.message}</p>)}
            </div>
        </section>


        <section className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-700 flex items-center gap-2"><MapPin size={20}/> Contact Info</h3>
            

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><Phone size={16}/> Phone</label>
                    <input id="phone" type="text"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                        {...register("phone", { required: "Phone is required." })}
                    />
                    {errors.phone && (<p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>)}
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><Mail size={16}/> Email</label>
                    <input id="email" type="email"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                        {...register("email", { required: "Email is required." })}
                    />
                    {errors.email && (<p className="text-red-600 text-sm mt-1">{errors.email.message}</p>)}
                </div>
            </div>


            <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Physical Address</label>
                <input id="address" type="text"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    {...register("address", { required: "Address is required." })}
                />
                {errors.address && (<p className="text-red-600 text-sm mt-1">{errors.address.message}</p>)}
            </div>
        </section>


        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full p-4 mt-6 bg-green-600 text-white font-bold rounded-xl shadow-lg hover:bg-green-700 transition duration-200 flex items-center justify-center gap-3 transform hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-green-300 disabled:opacity-50"
        >
          {isSubmitting ? (
            "Saving Changes..." 
          ) : (
            <>
              <PenTool size={20} />
              Save Updates
            </>
          )}
        </button>
      </form>
    </div>
  );
}