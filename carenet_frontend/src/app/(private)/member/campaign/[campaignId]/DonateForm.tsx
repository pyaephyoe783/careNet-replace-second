

"use client";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Heart, Send, DollarSign, CreditCard, MessageSquare } from "lucide-react";
import { donateCampaign } from "@/app/client/anonymous/client";
import { DonationForm } from "@/app/dto/common";

interface Props {
    campaignId: number;
    goalAmount: number;
    currentAmount: number;
}


type DonateFormInputs = Omit<DonationForm, 'campaignId'>; 

export default function DonateForm({ campaignId, goalAmount, currentAmount }: Props) {
    const { 
        register, 
        handleSubmit, 
        formState: { errors, isSubmitting }, 
        reset, 
        setValue, 
        watch, 
        control
    } = useForm<DonateFormInputs>();

    const watchedAmount = watch("amount");

    const onSubmit: SubmitHandler<DonateFormInputs> = async (data) => {
        try {
            const formData: DonationForm = {
                ...data,
                campaignId: campaignId 
            };

            await donateCampaign(formData);
            
            alert(`Thank you! Your donation of ${data.amount.toLocaleString()} MMK via ${data.provider} was successful!`);
            
            reset();
            
      
            window.location.reload(); 

        } catch (error: any) {
            console.error("Donation failed:", error);
            alert(`Donation failed. Error: ${error.message || "Server Error"}. Please check your connection or payment details.`); 
        }
    };

    const providers = ["KBZPay", "WavePay", "Bank Transfer", "Credit/Debit Card"];
    
    return (
        <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-2xl border border-blue-200">
            <h3 className="text-2xl font-extrabold text-blue-700 mb-5 flex items-center gap-2">
                <Heart size={24} /> Support This Cause
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                
               
                <div>
                    <label htmlFor="provider" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <CreditCard size={18} /> Payment Method
                    </label>
                    <select
                        id="provider"
                        className="w-full p-3 border border-blue-300 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 text-base font-semibold text-gray-800"
                        {...register("provider", { required: "Payment method is required." })}
                        defaultValue={providers[0]}
                    >
                        {providers.map(p => (
                            <option key={p} value={p}>{p}</option>
                        ))}
                    </select>
                    {errors.provider && (
                        <p className="text-red-600 text-sm mt-1 font-medium">{errors.provider.message}</p>
                    )}
                </div>
                
              
                <div>
                    <label htmlFor="amount" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <DollarSign size={18} /> Donation Amount (MMK)
                    </label>
                    <input
                        id="amount"
                        type="number"
                        placeholder="Min. 1,000 MMK"
                        step={1000}
                        className="w-full p-3 border border-blue-300 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 text-xl font-bold text-blue-700"
                        {...register("amount", { 
                            required: "Amount is required.",
                            valueAsNumber: true,
                            min: { value: 1000, message: "Minimum donation is 1,000 MMK." }
                        })}
                        value={watchedAmount || ""}
                        onChange={(e) => setValue("amount", Number(e.target.value))}
                    />
                    {errors.amount && (
                        <p className="text-red-600 text-sm mt-1 font-medium">{errors.amount.message}</p>
                    )}
                </div>
                
              
                <div className="flex gap-2">
                    {[5000, 10000, 20000].map(val => (
                        <button
                            key={val}
                            type="button"
                            onClick={() => setValue("amount", val)}
                            className="flex-1 p-2 border border-blue-400 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-semibold"
                        >
                            {val.toLocaleString()}
                        </button>
                    ))}
                </div>

             
                <div>
                    <label htmlFor="message" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <MessageSquare size={18} /> Message (Optional)
                    </label>
                    <textarea
                        id="message"
                        rows={2}
                        placeholder="Leave a message for the campaign runner..."
                        className="w-full p-3 border border-blue-300 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                        {...register("message")}
                    />
                </div>
                
             
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full p-3 mt-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition duration-200 flex items-center justify-center gap-3 transform hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50"
                >
                    {isSubmitting ? (
                        "Processing Payment..." 
                    ) : (
                        <>
                            <Send size={20} />
                            Donate Now
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}