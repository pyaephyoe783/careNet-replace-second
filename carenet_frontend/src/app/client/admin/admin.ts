


import { handleError } from "@/app/dto/errorhandler";
import { anonymousClient, securedClient } from "../instance";
import { AdminReportDto, CampaignDetails, CategoryResult, NotificationResult, RegionDto } from "@/app/dto/common";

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

export async function getUnreadNotification(id : string | undefined):Promise<NotificationResult[]> {
  const response = await securedClient().get(`/member/notifications/${id}`);
  return response?.data;
}

export async function MarkAsRead(id : number) {
  await securedClient().put(`/member/notifications/read/${id}`)
}

export async function getReportByRequestedEmail(email: string):Promise<AdminReportDto[]> {
  const response = await securedClient().get(`/admin/dashboard/sender/${email}`);
  return response?.data
}

export async function createBranchAdmin(regionId : number | null | undefined, requesterId : string) {
  const response = await securedClient().post(`/admin/branchAdmin`, null, {
    params: { regionId, requesterId},
  });
  return response.data
}

export async function getRegionByUserEmail(email : string):Promise<number> {
  const response = await securedClient().get(`/admin/dashboard/regionId/${email}`)
  return response?.data
}

export async function sendMessage(receiverEmail: string, message: string) {
  const formData = new FormData();
  formData.append("form", new Blob([JSON.stringify({ message, receiverEmail })], { type: "application/json" }));
  return securedClient().post("/member/message", formData);
}

export async function getAllRegionsWithAdmin():Promise<RegionDto[]> {
  const response = await securedClient().get(`/admin/dashboard/allRegions`);
  return response.data
}

export async function getCampaignDetails(id : number):Promise<CampaignDetails> {
  const response = await securedClient().get(`/branchAdmin/campaign/details/${id}`);
  return response.data
}


export async function ApproveCampaign(id : number) {
  await securedClient().put(`/branchAdmin/campaign/publish/${id}`);
}