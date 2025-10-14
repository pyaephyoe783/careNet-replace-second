export interface SignInForm {
    email : string
    password : string
}

export type SignUpForm = {
    email : string,
    password : string,
    name : string,
    phone : string,
    address : string,
    township : number
}

export interface AuthResult {
    email : string
    name : string
    role : 'Admin' | 'Member' | 'BranchAdmin'
    accessToken : string
    refreshToken : string
}

// export interface AuthResultTWo {
//     email : string
//     name : string
//     role : 'Admin' | 'Member' | 'BranchAdmin'
//     accessToken : string
//     refreshToken : string
// }

export interface AddressResult {
    id : number
    name : string
}

export interface CategoryResult {
    id : number
    name : string
    description : string
    imageUrl?: string 
}



export interface CampaignResult {
  id: number;
  title: string;
  shortDescription: string;
  content: string;
  goalAmount: number;
  currentAmount: number;
  durationInDays: number;
  isOrganization: boolean;
  organizationName: string;
  address: string;
  phone: string;
  email: string;
  township: number;
  categoryIdList: number[];
  eventType: string;
  status: string;
  imageUrls: string[];
  startDate: string;
  endDate: string;
  createdBy: string;
 region?: number | null; 
}

export interface MemberCampaignCardProps {
  campaign: CampaignResult;
}

export interface DonationForm {
  campaignId: number;
  provider: string;
  amount: number; // BigDecimal → number
  message?: string; // optional
}

export interface DonationDetails {
  id: number;              // Long → number
  campaignId: number;      // Long → number
  campaignName: string;    // String → string
  categoryName: string;    // String → string
  amount: number;          // BigDecimal → number
  donationDate: string;    // LocalDateTime → string (ISO date string)
}

export interface DistrinctDto{
  id: number,
  name: string
}

export interface RegionDto{
  id: number,
  name: string,
  branchAdminEmail : string,
  branchAdminName : string
}

enum Role {
  ADMIN = "ADMIN",
  USER = "USER",
  MANAGER = "MANAGER",
}

export interface ProfileResult {
  email: string;
  name: string;
  phone: string;
  password: string;
  role: Role;
  enabled: boolean;
  disabledDuration: number;
  profileImage: string;
  townshipId: number;
  districtId: number;
  regionId: number;
  address: string;
  regionName: string;
  districtName: string;
  township: string;
}

export interface LedgerDto{
  id: number,
  campaign: number,
  balance: number,

}




export interface ExpenseEntryItemForm {
  item: string;
  unitPrice: number;
  quantity: number;
  remark?: string;
}

export interface ExpenseEntryForm {
  ledgerId: number;
  particular: string;
  itemsList: ExpenseEntryItemForm[];
}

export interface AdminForm {
  title: string,
  content: string
}

export interface ExpenseEntryItemDto {
  id: number;
  item: string;
  unitPrice: number;
  quantity: number;
  remarks: string;
}

export interface ExpenseEntryDto {
  id: number;
  ledgerId: number;
  
  particular: string;
  amount: number;
  itemsList: ExpenseEntryItemDto[];
}








       
       

