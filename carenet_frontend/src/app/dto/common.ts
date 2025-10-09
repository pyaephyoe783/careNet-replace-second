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

export interface AuthResultTWo {
    email : string
    name : string
    role : 'Admin' | 'Member' | 'BranchAdmin'
    accessToken : string
    refreshToken : string
}

export interface AddressResult {
    id : number
    name : string
}

export interface CategoryResult {
    id : number
    name : string
    description : string
    imageUrl: string
}

// export interface CampaignResult {
//   id: number;
//   title: string;
//   shortDescription: string;
//   content: string;
//   goalAmount: number;
//   currentAmount: number;
//   durationInDays: number;
//   isOrganization: boolean;
//   organizationName: string;
//   address: string;
//   phone: string;
//   email: string;
//   township: number;
//   categoryIdList: number[];
//   eventType: string;
//   status: string;
//   imageUrls: string[];
//   startDate: string; // or Date if you’ll parse it as a Date object
//   endDate: string;   // same as above
//   createdBy: string;
// }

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










       
       

