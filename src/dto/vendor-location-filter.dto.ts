export class VendorLocationFilterDto {
  serviceType?: string;
  state?: string;
  district?: string;
  location?: string;
  branchName?: string;
  contactNo?: string;
  active?: boolean;
  vendorCode?: string;

  page?: number = 1;
  limit?: number = 10;
}
