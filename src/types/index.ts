export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-';

export type DemoRole = 'super_admin' | 'editor' | 'contributor' | 'guest';

export interface DonationRecord {
  id: string;
  date: string;
  hospital: string;
  district: string;
  patientType: string;
  bags: number;
  note?: string;
}

export interface Donor {
  id: string;
  donorCode: string;
  name: string;
  nameEn: string;
  bloodGroup: BloodGroup;
  gender: 'পুরুষ' | 'মহিলা' | 'অন্যান্য';
  age: number;
  district: string;
  upazila: string;
  areaLabel: string;
  lat: number;
  lng: number;
  totalDonations: number;
  lastDonationDate: string;
  nextEligibleDate: string;
  available: boolean;
  verified: boolean;
  memberSince: string;
  badges: string[];
  bio: string;
  donationHistory: DonationRecord[];
  gratitudeNotes: { id: string; from: string; message: string; date: string }[];
  avatarColor: string;
  avatarUrl?: string;
}

export type RequestStatus = 'জরুরি' | 'অপেক্ষমাণ' | 'অনুমোদিত' | 'সম্পন্ন' | 'বাতিল';

export interface BloodRequest {
  id: string;
  patientName: string;
  bloodGroup: BloodGroup;
  bags: number;
  hospitalName: string;
  district: string;
  upazila: string;
  requiredDate: string;
  requiredTime: string;
  contactPerson: string;
  maskedPhone: string;
  urgency: 'অতি জরুরি' | 'জরুরি' | 'সাধারণ';
  status: RequestStatus;
  diagnosis: string;
  note?: string;
  isEmergencyBoard: boolean;
  createdAt: string;
}

export type ActivityCategory =
  | 'রক্তের গ্রুপিং ক্যাম্পেইন'
  | 'শীতবস্ত্র বিতরণ'
  | 'ইফতার সামগ্রী বিতরণ'
  | 'বন্যার্তদের সহায়তা'
  | 'এতিমদের সহায়তা'
  | 'অন্যান্য মানবিক কার্যক্রম';

export type ContentStatus = 'প্রকাশিত' | 'অনুমোদনের অপেক্ষায়' | 'খসড়া';

export interface SocialActivity {
  id: string;
  slug: string;
  title: string;
  category: ActivityCategory;
  excerpt: string;
  content: string[];
  date: string;
  location: string;
  district: string;
  image: string;
  gallery: string[];
  beneficiariesCount: number;
  volunteersCount: number;
  status: ContentStatus;
  author: string;
  featured?: boolean;
}

export type CampaignStatus = 'আসন্ন' | 'চলমান' | 'সম্পন্ন';

export interface Campaign {
  id: string;
  title: string;
  category: 'রক্তদান ক্যাম্প' | 'গ্রুপিং ক্যাম্পেইন' | 'সচেতনতা সেমিনার' | 'ত্রাণ বিতরণ';
  institution: string;
  location: string;
  district: string;
  date: string;
  timeRange: string;
  status: CampaignStatus;
  expectedParticipants: number;
  registeredParticipants: number;
  collectedBags?: number;
  image: string;
  description: string;
}

export interface CampaignApplication {
  id: string;
  institutionName: string;
  contactPerson: string;
  maskedPhone: string;
  district: string;
  upazila: string;
  expectedParticipants: number;
  preferredDate: string;
  description: string;
  status: 'অপেক্ষমাণ' | 'পর্যালোচনায়' | 'অনুমোদিত' | 'বাতিল';
  submittedAt: string;
}

export interface AwarenessArticle {
  id: string;
  slug: string;
  title: string;
  category: 'রক্তদান' | 'থ্যালাসেমিয়া' | 'হিমোফিলিয়া' | 'রক্তস্বল্পতা' | 'সুস্থ জীবনযাপন';
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export interface BloodGroupReport {
  id: string;
  tokenNumber: string;
  participantName: string;
  maskedMobile: string;
  searchMobileSuffix: string;
  bloodGroup: BloodGroup;
  rhFactor: 'পজিটিভ' | 'নেগেটিভ';
  campaignName: string;
  campaignDate: string;
  venue: string;
  verifiedBy: string;
  hemoglobinNote?: string;
}

export interface DirectoryEntry {
  id: string;
  type: 'hospital' | 'ambulance';
  name: string;
  category: string;
  district: string;
  address: string;
  samplePhone: string;
  available247: boolean;
  lat: number;
  lng: number;
  services: string[];
}

export interface Volunteer {
  id: string;
  name: string;
  role: string;
  district: string;
  upazila: string;
  joinedDate: string;
  points: number;
  campaignsAttended: number;
  bloodDrivesLed: number;
  status: 'সক্রিয়' | 'বিরতিতে';
  avatarColor: string;
}

export interface Beneficiary {
  id: string;
  maskedName: string;
  maskedNid: string;
  maskedPhone: string;
  project: 'শীতবস্ত্র বিতরণ' | 'ইফতার সামগ্রী বিতরণ' | 'বন্যার্তদের সহায়তা' | 'এতিমদের সহায়তা' | 'চিকিৎসা সহায়তা';
  district: string;
  upazila: string;
  lastAidDate: string;
  totalAidCount: number;
  duplicateWarning?: boolean;
  note: string;
}

export interface FinanceTransaction {
  id: string;
  type: 'আয়' | 'ব্যয়';
  title: string;
  project: string;
  category: string;
  amount: number;
  date: string;
  reference: string;
  recordedBy: string;
}

export interface GratitudeMessage {
  id: string;
  senderName: string;
  relation: string;
  district: string;
  bloodGroup: BloodGroup;
  message: string;
  date: string;
  status: 'অনুমোদিত' | 'অপেক্ষমাণ' | 'বাতিল';
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Editor' | 'Contributor' | 'Guest';
  district: string;
  lastActive: string;
  active: boolean;
}

export interface ReminderItem {
  id: string;
  donorName: string;
  donorCode: string;
  bloodGroup: BloodGroup;
  lastDonationDate: string;
  intervalDays: 90 | 120;
  scheduledDate: string;
  channel: 'SMS' | 'ইমেইল' | 'অ্যাপ নোটিফিকেশন';
  status: 'আসন্ন' | 'প্রেরিত' | 'ব্যর্থ';
}

export interface ActivityLog {
  id: string;
  user: string;
  role: string;
  action: string;
  module: string;
  record: string;
  date: string;
  time: string;
}

export interface OrganizationSettings {
  orgName: string;
  orgNameEn: string;
  tagline: string;
  emergencyHeadline: string;
  email: string;
  sampleHotline: string;
  address: string;
  facebookUrl: string;
  youtubeUrl: string;
  hideDonorPhone: boolean;
  hideExactAddress: boolean;
  reminderIntervalDays: 90 | 120;
  smsProviderLabel: string;
  emailProviderLabel: string;
  maintenanceMode: boolean;
}
