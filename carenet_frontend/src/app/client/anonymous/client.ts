

import { ApiResponse } from "../../dto";
import { anonymousClient, securedClient } from "../instance";
import { AddressResult, AuthResult, CampaignResult, DistrinctDto, DonationDetails, DonationForm, RegionDto, SignInForm, SignUpForm, ProfileResult, LedgerDto, ExpenseEntryForm, AdminForm, ExpenseEntryDto, MemberDetails, CategoryForm } from "../../dto/common";
import { handleError } from "../../dto/errorhandler";



export async function signInRequest(form : SignInForm):ApiResponse<AuthResult> {
    const response = await anonymousClient().post('/token/generate', form).catch(handleError)
    return response?.data
}


// export async function signUpRequest(form: SignUpForm, profileImage?: File | null) {
//     const formData = new FormData();
//     formData.append("form", new Blob([JSON.stringify(form)], { type: "application/json" }));
//   if (profileImage) formData.append("profileImage", profileImage);
//     const response = await anonymousClient().post('/signup', formData).catch(handleError)
//   return response;
// }

export async function signUpRequest(form: SignUpForm, profileImage?: File | null) {
    const formData = new FormData();
    formData.append("form", new Blob([JSON.stringify(form)], { type: "application/json" }));
  if (profileImage) formData.append("profileImage", profileImage);
    const response = await anonymousClient().post('/signup', formData).catch(handleError)
  return response;
}


export async function updateMyProfile(form: SignUpForm, profileImage?: File | null) {
    const formData = new FormData();
    formData.append("form", new Blob([JSON.stringify(form)], { type: "application/json" }));
  if (profileImage) formData.append("profileImage", profileImage);
    const response = await securedClient().put('/member/details/edit', formData).catch(handleError)
  return response;
}

export async function refreshToken(token: string):ApiResponse<AuthResult> {
    const response = await anonymousClient().post('/token/refresh', {token : token}).catch(handleError)
    return response?.data
}


export async function getAllRegions():Promise<AddressResult[]> {
    const response = await anonymousClient().get('/address/regions').catch(handleError)
    return response?.data
}

export async function getADistrictsByRegion(regionId: number):Promise<AddressResult[]> {
    const response = await anonymousClient().get(`/address/districts/${regionId}`).catch(handleError)
    return response?.data
}

export async function getTownshipsByDistrict(districtId: number):Promise<AddressResult[]> {
    const response = await anonymousClient().get(`/address/townships/${districtId}`).catch(handleError)
    return response?.data
}

export async function getAllCampaignByCategory(categoryId: number):Promise<CampaignResult[]> {
    const response = await anonymousClient().get(`/campaign/category/${categoryId}`).catch(handleError)
    return response?.data
}

export async function donateCampaign(form: DonationForm): Promise<any> {
    const response = await securedClient()
        .post(`/member/donation`, form)  
        .catch(handleError);

    return response?.data;
}

export async function getMyCampains(): Promise<CampaignResult[]> {
    const response = await securedClient()
        .get(`/member/campaign`)
        .catch(handleError);

    return response?.data;
}          

export async function getMemberAmount():Promise<number> {
    const response = await anonymousClient()
        .get(`/dashboard/userCount`)
        .catch(handleError);

    return response?.data;
}

export async function getTotalAmount():Promise<number> {
    const response = await anonymousClient()
        .get(`/dashboard/totalAmount`)
        .catch(handleError);

    return response?.data;
    
}

export async function getCompleteTask():Promise<number> {
    const response = await anonymousClient()
        .get(`/dashboard/completed`)
        .catch(handleError);

    return response?.data;
    
}

export async function getTotalDonatedAmount() {
    const client = securedClient();
    const response = await client.get("/member/donation");
    return response.data; 
}

export async function getTotalCampaignSupported () {
    const client = securedClient();
    const response = await client.get("/member/donation/campaignCount");
    return response.data;
    
}

export async function getMyCampaigns() {
    const client = securedClient();
    const response = await client.get("/member/campaign/count");
    return response.data; 
}

export async function getDonationsRecived() {
    const client = securedClient();
    const response = await client.get("/member/campaign/amount");
    return response.data; 
}

export async function getMyAllDonation(): Promise<DonationDetails[]> {
  const client = securedClient();
  const response = await client.get("/member/donation/allDonations");
  return response.data;
}

export async function getMyCampignDetails(campaignId: number): Promise<CampaignResult> {
    const client = securedClient();
    const response = await client.get(`/member/campaign/details/${campaignId}`);
    return response.data;
}

export async function getDestrictByTownship(townshipId: number): Promise<DistrinctDto[]> {
  const maxRetries = 3;
  let lastError;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Attempt ${attempt} to fetch districts for township ${townshipId}`);
      const response = await anonymousClient().get(`/address/district/${townshipId}`);
      return response?.data || [];
    } catch (error: any) {
      lastError = error;
      console.warn(`Attempt ${attempt} failed:`, error.message);
      
    
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt)); // 1s, 2s, 3s
      }
    }
  }
  
  console.error("❌ getDestrictByTownship failed after all retries:", lastError);
  return [];
}

export async function getRegionByDestrict(districtId: number): Promise<RegionDto | null> {
  try {
    const response = await anonymousClient().get(`/address/region/${districtId}`);
    return response?.data || null;
  } catch (error) {
    console.error("❌ getRegionByDestrict error:", error);
    return null;
  }
}


export async function getMyProfile(): Promise<ProfileResult> {
  const client = securedClient();
  const response = await client.get("/member/details");
  return response.data;
}


export async function getLedgerByCampaignId(campaignId: number): Promise<LedgerDto> {
  const client = securedClient();
  const response = await client.get(`/member/entry/${campaignId}`);
  return response.data;
}

// export async function createLedger(campaignId: number): Promise<LedgerDto> {
//   const client = securedClient();
//   const response = await client.post(`/member/entry`);
//   return response.data;
// }

export async function createLedgerEntry(entryForm : ExpenseEntryForm) {
    const client = securedClient();
    await client.post(`/member/entry`, entryForm)
} 

export async function getExpenseEntryDto(campaignId: number): Promise<ExpenseEntryDto[]> {
  const client = securedClient();
  const response = await client.get(`/member/entry/entryList/${campaignId}`);
  return response.data;
}


export async function AdminRequesttForm (adminForm : AdminForm) {
    const client = securedClient();
    const response = await client.post(`/member/adminReport`, adminForm);
    return response.data;
}   

export async function createCategory(form: CategoryForm, image?: File | null) {
    const formData = new FormData();
    formData.append("form", new Blob([JSON.stringify(form)], { type: "application/json"}));
    if (image) formData.append("image", image);
    const response = await securedClient().post(`/admin/category`, formData).catch(handleError)
    return response;
}


export async function updateCategory(id : number, form: CategoryForm, image?: File | null) {
    const formData = new FormData();
    formData.append("form", new Blob([JSON.stringify(form)], { type: "application/json"}));
    if (image) formData.append("image", image);
    const response = await securedClient().put(`/admin/category/${id}`, formData).catch(handleError)
    return response;
}

export async function getAllBranchAdmin():Promise<number> {
    const response = await securedClient()
    .get(`/admin/dashboard/totalAdmin`)
    .catch(handleError);

    return response?.data;
}

export async function getActiveUser():Promise<number> {
    const response = await securedClient()
    .get(`/admin/dashboard/totalActiveUser`)
    .catch(handleError);

    return response?.data;
}

export async function getMemberDetails(id : string):Promise<MemberDetails> {
    const client = securedClient();
    const response = await client.get(`/member/details/${id}`)
    return response.data
}
