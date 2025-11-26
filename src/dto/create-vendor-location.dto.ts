export class CreateVendorLocationDto {
  vendor: string;
  branchName: string;
  contactNo: string;
  alternateNo?: string;
  workHours?: string;

  services: {
    service: string;
    GST: number;
    baseFee: number;
    baseKm: number;
    extraCostPerKm: number;
    active: boolean;
  }[];

  // ⭐ FIXED DTO: type is string, not object
  location: {
    type: string;                 // <-- FIX
    coordinates: number[];        // [lng, lat]
    address?: string;
    description?: string;
    branchState?: string;
    branchDistrict?: string;
    branchLocation?: string;
  };

  // ⭐ FIXED DTO: type is string, not object
  currentLocation: {
    type: string;                 // <-- FIX
    coordinates: number[];        // [lng, lat]
  };
}



