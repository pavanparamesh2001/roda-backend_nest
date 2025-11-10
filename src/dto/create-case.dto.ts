import {
  IsString,
  IsOptional,
  IsBoolean,
  IsEnum,
  IsNumber,
  IsObject,
  IsArray,
  ValidateNested,
  IsMongoId,
} from 'class-validator';
import { Type } from 'class-transformer';

export class VehicleDetailsDto {
  @IsOptional()
  @IsString()
  oem?: string;

  @IsOptional()
  @IsString()
  registrationNo?: string;

  @IsOptional()
  @IsString()
  model?: string;

  @IsOptional()
  @IsNumber()
  odometerReading?: number;

  @IsOptional()
  @IsEnum(['2W', '3W', '4W'])
  vehicleType?: string;
}

export class LocationPointDto {
  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  @IsObject()
  coordinates?: {
    lat: number;
    lng: number;
  };

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  gmapLink?: string;
}

export class CreateCaseDto {
  @IsOptional()
  @IsString()
  caseId?: string;

  @IsOptional()
  @IsBoolean()
  caseTransfer?: boolean;

  @IsOptional()
  @IsMongoId()
  createdBy?: string;

  @IsOptional()
  @IsMongoId()
  policy?: string;

  @IsOptional()
  @IsString()
  policyNumber?: string;

  @IsString()
  primaryContactNumber: string;

  @IsOptional()
  @IsString()
  secondaryContactNumber?: string;

  @IsOptional()
  @IsString()
  rodaFileId?: string;

  @IsOptional()
  @IsMongoId()
  agentHandled?: string;

  @IsOptional()
  @IsBoolean()
  isReestimate?: boolean;

  @IsOptional()
  @IsBoolean()
  isAssigned?: boolean;

  @IsOptional()
  @ValidateNested()
  @Type(() => VehicleDetailsDto)
  vehicleDetails?: VehicleDetailsDto;

  @IsOptional()
  @IsMongoId()
  company?: string;

  @IsOptional()
  @IsEnum(['SHOWROOM', 'WORK SHOP', 'NA'])
  department?: string;

  @IsOptional()
  @IsString()
  incidentDescription?: string;

  @IsOptional()
  @IsEnum([
    'REG',
    'ROC',
    'ACTD',
    'INPROGRESS',
    'RESOLVED',
    'UNRESOLVED',
    'CLOSED',
    'VERIFIED',
    'COMPLETED',
    'CANCELLED',
  ])
  status?: string;

  @IsOptional()
  @IsMongoId()
  customer?: string;

  @IsOptional()
  @IsString()
  customerName?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  vehicleModel?: string;

  @IsOptional()
  @IsString()
  reference_no?: string;

  @IsOptional()
  @IsString()
  resolutionReason?: string;

  @IsOptional()
  @IsString()
  resolutionDescription?: string;

  @IsOptional()
  @IsString()
  state?: string;

  @IsOptional()
  @IsBoolean()
  copyContactNo?: boolean;

  @IsOptional()
  @IsString()
  district?: string;

  @IsOptional()
  @IsEnum(['ROAD', 'HOME'])
  locationType?: string;

  @IsOptional()
  @IsBoolean()
  feedback?: boolean;

  @IsOptional()
  @IsNumber()
  rating?: number;

  @IsOptional()
  @IsString()
  incidentLocation?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LocationPointDto)
  location?: LocationPointDto[];

  @IsOptional()
  @IsObject()
  policyDetails?: Record<string, any>;

  @IsOptional()
  @IsMongoId()
  issue?: string;

  @IsOptional()
  @IsBoolean()
  cancelled?: boolean;

  @IsOptional()
  @IsString()
  cancelReason?: string;

  @IsOptional()
  @IsBoolean()
  isResolved?: boolean;

  @IsOptional()
  @IsMongoId()
  resolvedBy?: string;

  @IsOptional()
  @IsString()
  resolvedDescription?: string;

  @IsOptional()
  @IsString()
  actualIssue?: string;

  @IsOptional()
  @IsString()
  actualIssueInfo?: string;

  @IsOptional()
  @IsBoolean()
  isClosed?: boolean;

  @IsOptional()
  @IsMongoId()
  closedBy?: string;

  @IsOptional()
  @IsString()
  closedRemarks?: string;

  @IsOptional()
  @IsNumber()
  manualContactCount?: number;
}
