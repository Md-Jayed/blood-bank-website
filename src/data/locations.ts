export interface DistrictOption {
  name: string;
  division: string;
  lat: number;
  lng: number;
  upazilas: string[];
}

export const BD_DISTRICTS: DistrictOption[] = [
  {
    name: 'ঢাকা',
    division: 'ঢাকা',
    lat: 23.8103,
    lng: 90.4125,
    upazilas: ['ধানমন্ডি', 'মিরপুর', 'উত্তরা', 'গুলশান', 'মোহাম্মদপুর', 'সাভার', 'কেরানীগঞ্জ', 'যাত্রাবাড়ী', 'শাহবাগ'],
  },
  {
    name: 'চট্টগ্রাম',
    division: 'চট্টগ্রাম',
    lat: 22.3569,
    lng: 91.7832,
    upazilas: ['কোতোয়ালী', 'পাঁচলাইশ', 'আগ্রাবাদ', 'হালিশহর', 'সীতাকুণ্ড', 'মীরসরাই', 'পটিয়া', 'হাটহাজারী'],
  },
  {
    name: 'সিলেট',
    division: 'সিলেট',
    lat: 24.8949,
    lng: 91.8687,
    upazilas: ['সিলেট সদর', 'জিন্দাবাজার', 'বিয়ানীবাজার', 'গোলাপগঞ্জ', 'জৈন্তাপুর', 'ওসমানীনগর'],
  },
  {
    name: 'রাজশাহী',
    division: 'রাজশাহী',
    lat: 24.3745,
    lng: 88.6042,
    upazilas: ['বোয়ালিয়া', 'মতিহার', 'পবা', 'গোদাগাড়ী', 'বাঘা', 'পুঠিয়া'],
  },
  {
    name: 'খুলনা',
    division: 'খুলনা',
    lat: 22.8456,
    lng: 89.5403,
    upazilas: ['খুলনা সদর', 'সোনাডাঙ্গা', 'খালিশপুর', 'ডুমুরিয়া', 'রূপসা', 'পাইকগাছা'],
  },
  {
    name: 'রংপুর',
    division: 'রংপুর',
    lat: 25.7439,
    lng: 89.2752,
    upazilas: ['রংপুর সদর', 'মিঠাপুকুর', 'পীরগঞ্জ', 'বদরগঞ্জ', 'গংগাচড়া'],
  },
  {
    name: 'বরিশাল',
    division: 'বরিশাল',
    lat: 22.701,
    lng: 90.3535,
    upazilas: ['বরিশাল সদর', 'বাকেরগঞ্জ', 'বাবুগঞ্জ', 'উজিরপুর', 'বানারীপাড়া'],
  },
  {
    name: 'ময়মনসিংহ',
    division: 'ময়মনসিংহ',
    lat: 24.7471,
    lng: 90.4203,
    upazilas: ['ময়মনসিংহ সদর', 'ত্রিশাল', 'ভালুকা', 'গৌরীপুর', 'মুক্তাগাছা'],
  },
  {
    name: 'কুমিল্লা',
    division: 'চট্টগ্রাম',
    lat: 23.4607,
    lng: 91.1809,
    upazilas: ['কুমিল্লা সদর', 'দাউদকান্দি', 'চৌদ্দগ্রাম', 'লাকসাম', 'চান্দিনা'],
  },
  {
    name: 'বগুড়া',
    division: 'রাজশাহী',
    lat: 24.8465,
    lng: 89.3773,
    upazilas: ['বগুড়া সদর', 'শেরপুর', 'শিবগঞ্জ', 'গাবতলী', 'সান্তাহার'],
  },
];

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'] as const;

export function getUpazilasByDistrict(districtName: string): string[] {
  const match = BD_DISTRICTS.find((d) => d.name === districtName);
  return match ? match.upazilas : [];
}

export function getDistrictCoords(districtName: string): [number, number] {
  const match = BD_DISTRICTS.find((d) => d.name === districtName);
  return match ? [match.lat, match.lng] : [23.8103, 90.4125];
}
