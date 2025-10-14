import { securedClient } from "../instance";

export async function createCampaign(formData: FormData) {
    const client = securedClient();
    const response = await client.post("/member/campaign", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return 
    
    response.data; 
}

export async function updateCampaignDetails(campaignId: string, formData: FormData) {
    const client = securedClient();
    const response = await client.put(`/member/campaign/${campaignId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data; 
}

