
import { ApiResponse } from "../../dto";
import { anonymousClient, securedClient } from "../instance";
import { AddressResult, AuthResult, CampaignResult, DonationForm, SignInForm, SignUpForm } from "../../dto/common";
import { handleError } from "../../dto/errorhandler";



export async function signInRequest(form : SignInForm):ApiResponse<AuthResult> {
    const response = await anonymousClient().post('/token/generate', form).catch(handleError)
    return response?.data
}


export async function signUpRequest(form: SignUpForm, profileImage?: File | null) {
    const formData = new FormData();
    formData.append("form", new Blob([JSON.stringify(form)], { type: "application/json" }));
  if (profileImage) formData.append("profileImage", profileImage);
    const response = await anonymousClient().post('/signup', formData).catch(handleError)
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
        .post(`/member/donation`, form)  // ✅ just send the form directly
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

// export async function getMyCreatedCampaigns() {
//     const client = securedClient();
//     const response = await client.get("/member/campaign");
//     return response.data; 
// }



// export async function getAllCategories():Promise<CategoryResult[]> {
//     const client = anonymousClient();
//     const response = await client.get("/category");
//  c   return response.data; // returns { data: Campaign[] }
// }

