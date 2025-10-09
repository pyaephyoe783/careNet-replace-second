


import { handleError } from "@/app/dto/errorhandler";
import { anonymousClient } from "../instance";
import { CategoryResult } from "@/app/dto/common";

export async function getAllCategories(): Promise<CategoryResult[]> {
  try {
    const response = await anonymousClient().get('/category');
    console.log("Response from getAllCategories:", response.data);
    return response.data ?? []; 
  } catch (error) {
    handleError(error as any);
    return []; 
  }
}